export const calculateLevel = (totalXP) => {
  let level = 1;
  let xpNeeded = 100;
  let xp = totalXP;

  while (xp >= xpNeeded) {
    xp -= xpNeeded;
    level++;
    xpNeeded = level * 100;
  }

  return level;
};
export const xpForNextLevel = (level) => {
  return level * 100;
}