import { findUserById } from "../models/user.model.js";
import {
  getLevelLeaderboard,
  grantXPToUser,
} from "../models/level.model.js";

/**
 * GET MY LEVEL STATUS
 */
export const GetMyLevel = async (req, res) => {
  const user = await findUserById(req.user.id);

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  res.json({
    level: user.level,
    totalXP: user.total_xp,
    xpToNextLevel: user.level * 100,
  });
};

/**
 * GET LEVEL RULES
 * (Static – frontend helper)
 */
export const GetLevelRules = (req, res) => {
  const rules = [];

  for (let lvl = 1; lvl <= 20; lvl++) {
    rules.push({
      level: lvl,
      xpRequired: lvl * 100,
    });
  }

  res.json({ rules });
};

/**
 * GLOBAL LEVEL LEADERBOARD
 */
export const LevelLeaderboard = async (req, res) => {
  const leaderboard = await getLevelLeaderboard();
  res.json({ leaderboard });
};

/**
 * DEV / ADMIN ONLY
 * Grant XP manually
 */
export const GrantXP = async (req, res) => {
  const { userId, xp } = req.body;

  if (!userId || !xp) {
    return res
      .status(400)
      .json({ message: "userId and xp are required" });
  }

  const result = await grantXPToUser(userId, xp);

  if (!result) {
    return res.status(404).json({ message: "User not found" });
  }

  res.json({
    message: "XP granted",
    level: result.level,
    totalXP: result.total_xp,
  });
};
