import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import { OAuth2Client } from "google-auth-library";
import {
  findUserByGoogleId,
  findUserByEmail,
  createGoogleUser,
} from "../models/user.model.js";
import { calculateAge } from "../utils/calculateAge.js";

dotenv.config();

const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

/**
 * GOOGLE SIGN-IN
 */
export const GoogleSignIn = async (req, res) => {
  try {
    const { credential, dob } = req.body;

    if (!credential || !dob) {
      return res.status(400).json({
        message: "Google token and DOB are required",
      });
    }

    // 1️⃣ Verify Google token
    const ticket = await client.verifyIdToken({
      idToken: credential,
      audience: process.env.GOOGLE_CLIENT_ID,
    });

    const payload = ticket.getPayload();
    const {
      sub: google_id,
      email,
      name,
    } = payload;

    // 2️⃣ Calculate age
    const age = calculateAge(dob);
    if (age < 8 || age > 25) {
      return res.status(400).json({
        message: "Age must be between 8 and 25",
      });
    }

    // 3️⃣ Check if user exists
    let user = await findUserByGoogleId(google_id);

    if (!user) {
      // Prevent collision with email-password account
      const emailExists = await findUserByEmail(email);
      if (emailExists && emailExists.auth_provider === "local") {
        return res.status(400).json({
          message: "Email already registered with password login",
        });
      }

      // Auto-generate username
      const username = email.split("@")[0] + Math.floor(Math.random() * 1000);

      user = await createGoogleUser({
        name,
        email,
        username,
        dob,
        age,
        google_id,
      });
    }

    // 4️⃣ Issue JWT
    const token = jwt.sign(
      { id: user.id },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res
      .cookie("token", token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
        maxAge: 24 * 60 * 60 * 1000,
      })
      .status(200)
      .json({
        message: "Google sign-in successful",
        user,
        token,
      });

  } catch (error) {
    console.error("Google auth error:", error);
    res.status(500).json({
      message: "Google authentication failed",
    });
  }
};


