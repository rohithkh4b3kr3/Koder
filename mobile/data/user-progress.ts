export type UserProgress = {
  username: string;
  level: number;
  totalXP: number;
  stars: number;
  badges: number;
  streakDays: number;
  weeklyXP: number;
  completedChallengeIds: string[];
};

export const mockProgress: UserProgress = {
  username: 'Reweb',
  level: 2,
  totalXP: 180,
  stars: 6,
  badges: 1,
  streakDays: 3,
  weeklyXP: 120,
  completedChallengeIds: ['1'],
};

export const getLevelProgress = (totalXP: number) => {
  const level = Math.floor(totalXP / 100) + 1;
  const levelXP = totalXP % 100;
  return { level, levelXP, toNext: 100 - levelXP, percent: levelXP };
};
