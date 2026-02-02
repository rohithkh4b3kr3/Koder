import express from "express";
import { Register , Login , Logout } from "../controllers/auth.controller.js";
import { GoogleSignIn } from "../controllers/googleAuth.controller.js";
import { forgotPassword , resetPassword} from "../controllers/password.controller.js";

const router = express.Router();

router.post("/register", Register);
router.post("/login", Login);
router.post("/logout", Logout);
router.post("/google-signin", GoogleSignIn); 
router.post("/forgot-password", forgotPassword);
router.post("/reset-password", resetPassword);   

export default router;