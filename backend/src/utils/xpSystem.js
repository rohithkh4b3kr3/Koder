export const xpFromStars = (stars) => {
  switch (stars) {
    case 3:
      return { userXP: 120, clubXP: 60 };
    case 2:
      return { userXP: 80, clubXP: 40 };
    case 1:
      return { userXP: 40, clubXP: 20 };
    default:
      return { userXP: 0, clubXP: 0 };
  }
};
