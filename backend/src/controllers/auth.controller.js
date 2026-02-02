import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import {
  createUser,
  findUserByEmail,
  findUserByUsername,
} from "../models/user.model.js";
import { calculateAge } from "../utils/calculateAge.js";

dotenv.config();

/**
 * REGISTER
 */
export const Register = async (req, res) => {
  try {
    const { name, username, email, password, dob } = req.body;

    if (!name || !username || !email || !password || !dob) {
      return res.status(400).json({
        message: "All fields are required",
      });
    }

    const age = calculateAge(dob);

    if (age < 8 || age > 25) {
      return res.status(400).json({
        message: "Age must be between 8 and 25",
      });
    }

    if (await findUserByEmail(email)) {
      return res.status(400).json({ message: "Email already exists" });
    }

    if (await findUserByUsername(username)) {
      return res.status(400).json({ message: "Username already taken" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    await createUser({
      name,
      username,
      email,
      password: hashedPassword,
      dob,
      age,
    });

    res.status(201).json({
      message: "Account registered successfully",
    });
  } catch (error) {
    console.error("Register error:", error);
    res.status(500).json({
      message: "Error in registering user",
    });
  }
};

/**
 * LOGIN
 */
export const Login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: "Email and password required",
      });
    }

    const user = await findUserByEmail(email);
    if (!user) {
      return res.status(400).json({ message: "User does not exist" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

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
        message: "Login successful",
        user: {
          id: user.id,
          name: user.name,
          username: user.username,
          email: user.email,
          age: user.age,
        },
      });
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({
      message: "Error in logging in user",
    });
  }
};

/**
 * LOGOUT
 */
export const Logout = (req, res) => {
  res
    .cookie("token", "", {
      httpOnly: true,
      expires: new Date(0),
    })
    .status(200)
    .json({ message: "Logout successful" });
};
