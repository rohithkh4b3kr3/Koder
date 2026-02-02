import { users } from "../mock/db.js";
import { calculateLevel } from "../utils/levelSystem.js";

/**
 * GET MY LEVEL STATUS
 */
export const GetMyLevel = (req, res) => {
  const user = users.find((u) => u.id === req.user.id);

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  res.json({
    level: user.level,
    totalXP: user.totalXP,
    xpToNextLevel: user.level * 100,
  });
};

/**
 * GET LEVEL RULES
 * (Frontend helper – purely informational)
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
export const LevelLeaderboard = (req, res) => {
  const leaderboard = users
    .map((u) => ({
      userId: u.id,
      username: u.username,
      level: u.level,
      totalXP: u.totalXP,
    }))
    .sort((a, b) => {
      if (b.level === a.level) {
        return b.totalXP - a.totalXP;
      }
      return b.level - a.level;
    });

  res.json({ leaderboard });
};

/**
 * DEV / TEST ONLY
 * Grant XP manually
 */
export const GrantXP = (req, res) => {
  const { userId, xp } = req.body;

  if (!userId || !xp) {
    return res.status(400).json({
      message: "userId and xp are required",
    });
  }

  const user = users.find((u) => u.id === userId);
  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  user.totalXP += xp;
  user.level = calculateLevel(user.totalXP);

  res.json({
    message: "XP granted",
    level: user.level,
    totalXP: user.totalXP,
  });
};
