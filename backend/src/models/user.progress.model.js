import pool from "../config/db.js";
import { calculateLevel } from "../utils/levelSystem.js";
import { checkBadges } from "../utils/badgeSystem.js";

export const updateUserProgression = async (
  userId,
  gainedXP,
  stars,
  attempts
) => {
  const userRes = await pool.query(
    "SELECT * FROM users WHERE id=$1",
    [userId]
  );

  const user = userRes.rows[0];
  if (!user) return null;

  const totalXP = user.total_xp + gainedXP;
  const weeklyXP = user.weekly_xp + gainedXP;
  const level = calculateLevel(totalXP);

  const stats = {
    completedChallenges: user.completed_challenges + 1,
    threeStarCount:
      stars === 3 ? user.three_star_count + 1 : user.three_star_count,
    maxAttempts: Math.max(user.max_attempts, attempts),
  };

  const newBadges = checkBadges(stats);
  const badges = Array.from(new Set([...(user.badges || []), ...newBadges]));

  await pool.query(
    `
    UPDATE users
    SET
      total_xp=$1,
      weekly_xp=$2,
      level=$3,
      completed_challenges=$4,
      three_star_count=$5,
      max_attempts=$6,
      badges=$7
    WHERE id=$8
    `,
    [
      totalXP,
      weeklyXP,
      level,
      stats.completedChallenges,
      stats.threeStarCount,
      stats.maxAttempts,
      badges,
      userId,
    ]
  );

  return {
    level,
    total_xp: totalXP,
    badges,
  };
};
