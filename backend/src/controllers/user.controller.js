import { users } from "../mock/db.js";
import { calculateLevel } from "../utils/levelSystem.js";
import { checkBadges } from "../utils/badgeSystem.js";

/**
 * GET MY PROFILE (PRIVATE)
 */
export const GetMyProfile = (req, res) => {
  const user = users.find((u) => u.id === req.user.id);

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  res.json({
    id: user.id,
    name: user.name,
    username: user.username,
    email: user.email,
    level: user.level,
    totalXP: user.totalXP,
    badges: user.badges,
  });
};

/**
 * GET PUBLIC PROFILE (SAFE)
 */
export const GetPublicProfile = (req, res) => {
  const user = users.find((u) => u.id === req.params.userId);

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  res.json({
    id: user.id,
    username: user.username,
    level: user.level,
    badges: user.badges,
  });
};

/**
 * GET USER PROGRESSION
 */
export const GetProgression = (req, res) => {
  const user = users.find((u) => u.id === req.user.id);

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  res.json({
    level: user.level,
    totalXP: user.totalXP,
    weeklyXP: user.weeklyXP,
    nextLevelXP: user.level * 100,
  });
};

/**
 * UPDATE USER AFTER CHALLENGE COMPLETION
 * (Called internally after coding challenge)
 */
export const UpdateAfterChallenge = (req, res) => {
  const {
    stars,
    attempts,
  } = req.body;

  const user = users.find((u) => u.id === req.user.id);
  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  // XP mapping
  const xpMap = {
    3: 120,
    2: 80,
    1: 40,
  };

  const gainedXP = xpMap[stars] || 0;

  user.totalXP += gainedXP;
  user.weeklyXP += gainedXP;

  // Update stats
  user.stats.completedChallenges += 1;
  if (stars === 3) user.stats.threeStarCount += 1;
  if (attempts > user.stats.maxAttempts) {
    user.stats.maxAttempts = attempts;
  }

  // Update level
  user.level = calculateLevel(user.totalXP);

  // Check badges
  const newBadges = checkBadges(user.stats);
  user.badges = Array.from(new Set([...user.badges, ...newBadges]));

  res.json({
    message: "User updated after challenge",
    level: user.level,
    totalXP: user.totalXP,
    badges: user.badges,
  });
};

/**
 * GET USER CLUBS
 */
export const GetUserClubs = (req, res) => {
  const user = users.find((u) => u.id === req.user.id);

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  res.json({
    clubs: user.clubs || [],
  });
};
