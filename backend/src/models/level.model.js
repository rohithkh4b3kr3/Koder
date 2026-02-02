import pool from "../config/db.js";
import { calculateLevel } from "../utils/levelSystem.js";

export const grantXPToUser = async (userId, xp) => {
  const res = await pool.query(
    "SELECT total_xp, weekly_xp FROM users WHERE id=$1",
    [userId]
  );

  if (!res.rows.length) return null;

  const totalXP = res.rows[0].total_xp + xp;
  const weeklyXP = res.rows[0].weekly_xp + xp;
  const level = calculateLevel(totalXP);

  await pool.query(
    `
    UPDATE users
    SET total_xp=$1,
        weekly_xp=$2,
        level=$3
    WHERE id=$4
    `,
    [totalXP, weeklyXP, level, userId]
  );

  return { level, total_xp: totalXP };
};

export const getLevelLeaderboard = async () => {
  const res = await pool.query(`
    SELECT id, username, level, total_xp
    FROM users
    ORDER BY level DESC, total_xp DESC
    LIMIT 50
  `);

  return res.rows;
};
