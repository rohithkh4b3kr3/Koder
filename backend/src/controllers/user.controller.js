import { findUserById as findUserByIdModel } from "../models/user.model.js";
import {
  updateUserProgression,
  // updateUserStatsAndBadges, // Not used or not exported?
} from "../models/user.progress.model.js";
import pool from "../config/db.js";

/**
 * GET MY PROFILE (PRIVATE)
 */
export const GetMyProfile = async (req, res) => {
  const user = await findUserByIdModel(req.user.id);

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  res.json({
    id: user.id,
    name: user.name,
    username: user.username,
    email: user.email,
    level: user.level,
    totalXP: user.total_xp,
    badges: user.badges,
  });
};

/**
 * GET PUBLIC PROFILE (SAFE)
 */
export const GetPublicProfile = async (req, res) => {
  const user = await findUserByIdModel(req.params.userId);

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
export const GetProgression = async (req, res) => {
  const user = await findUserByIdModel(req.user.id);

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  res.json({
    level: user.level,
    totalXP: user.total_xp,
    weeklyXP: user.weekly_xp,
    nextLevelXP: user.level * 100,
  });
};

/**
 * UPDATE USER AFTER CHALLENGE COMPLETION
 */
export const UpdateAfterChallenge = async (req, res) => {
  const { stars, attempts } = req.body;

  const xpMap = { 3: 120, 2: 80, 1: 40 };
  const gainedXP = xpMap[stars] || 0;

  const result = await updateUserProgression(
    req.user.id,
    gainedXP,
    stars,
    attempts
  );

  res.json({
    message: "User updated after challenge",
    level: result.level,
    totalXP: result.total_xp,
    badges: result.badges,
  });
};

/**
 * GET USER CLUBS
 */
export const GetUserClubs = async (req, res) => {
  const user = await findUserByIdModel(req.user.id);

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  const resClubs = await pool.query(`
    SELECT c.*, cm.role
    FROM clubs c
    JOIN club_members cm ON c.id = cm.club_id
    WHERE cm.user_id = $1
  `, [req.user.id]);

  // Transform if needed? The frontend likely expects an array of club objects.
  // c.* gives the club fields. Role is extra.
  // Previous mock implementation: user.clubs || []. 
  // It probably returned objects.

  const clubs = resClubs.rows.map(row => ({
    ...row,
    id: row.id,
    name: row.name,
    role: row.role,
    // Normalize casing if frontend expects camelCase but DB is snake_case
    leaderId: row.leader_id,
    inviteCode: row.invite_code,
    totalXP: row.total_xp,
    createdAt: row.created_at
  }));

  res.json({
    clubs: clubs,
  });
};
