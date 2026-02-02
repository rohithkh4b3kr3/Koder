import express from "express";
import {
  GetMyProfile,
  GetPublicProfile,
  GetProgression,
  UpdateAfterChallenge,
  GetUserClubs,
} from "../controllers/user.controller.js";
import { protect } from "../middleware/auth.middleware.js";

const router = express.Router();

router.get("/me", protect, GetMyProfile);
router.get("/progress", protect, GetProgression);
router.get("/clubs", protect, GetUserClubs);

router.get("/:userId", GetPublicProfile);

// Internal / game-engine route
router.post("/challenge/update", protect, UpdateAfterChallenge);

export default router;
