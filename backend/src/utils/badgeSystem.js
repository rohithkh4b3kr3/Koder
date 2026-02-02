export const checkBadges = (userStats) => {
  const badges = [];

  if (userStats.threeStarCount >= 10) {
    badges.push("Fast Thinker");
  }

  if (userStats.maxAttempts >= 10) {
    badges.push("Never Give Up");
  }

  if (userStats.completedChallenges >= 20) {
    badges.push("Debugger");
  }

  return badges;
};
