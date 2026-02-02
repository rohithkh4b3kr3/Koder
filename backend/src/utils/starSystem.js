export const calculateStars = ({
  timeTaken,      // seconds
  maxTime,        // seconds
  accuracy,       // 0–100
  attempts,
}) => {
  if (accuracy < 100) return 0;

  if (timeTaken <= maxTime * 0.5 && attempts <= 2) {
    return 3;
  }

  if (timeTaken <= maxTime && attempts <= 5) {
    return 2;
  }

  return 1;
};
