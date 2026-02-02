import express from "express";
import {
  GetMyLevel,
  GetLevelRules,
  LevelLeaderboard,
  GrantXP,
} from "../controllers/level.controller.js";
import { protect } from "../middleware/auth.middleware.js";

const router = express.Router();

/**
 * User endpoints
 */
router.get("/me", protect, GetMyLevel);
router.get("/rules", GetLevelRules);
router.get("/leaderboard", LevelLeaderboard);

/**
 * Dev / Admin endpoint (remove later)
 */
router.post("/grant-xp", protect, GrantXP);

export default router;
