import { users } from "../mock/db.js";
import crypto from 'crypto';

export const createGoogleUser = async ({
  name,
  email,
  username,
  dob,
  age,
  google_id,
}) => {
  const newUser = {
    id: crypto.randomUUID(),
    name,
    email,
    username,
    dob,
    age,
    google_id,
    auth_provider: 'google',
    password: null,
    level: 1,
    totalXP: 0,
    weeklyXP: 0,
    badges: [],
    clubs: [],
    stats: {
      completedChallenges: 0,
      threeStarCount: 0,
      maxAttempts: 0
    }
  };
  users.push(newUser);
  return newUser;
};

export const findUserByGoogleId = async (google_id) => {
  return users.find(u => u.google_id === google_id);
};

export const findUserByEmail = async (email) => {
  return users.find(u => u.email === email);
};

export const findUserByUsername = async (username) => {
  return users.find(u => u.username === username);
};

export const findUserById = async (id) => {
  return users.find(u => u.id === id);
};

export const createUser = async ({ name, username, email, password, dob, age }) => {
  const newUser = {
    id: crypto.randomUUID(),
    name,
    username,
    email,
    password,
    dob,
    age,
    auth_provider: 'local',
    level: 1,
    totalXP: 0,
    weeklyXP: 0,
    badges: [],
    clubs: [],
    stats: {
      completedChallenges: 0,
      threeStarCount: 0,
      maxAttempts: 0
    }
  };
  users.push(newUser);
  return newUser;
};

// Password reset mocks
export const setResetToken = async (email, token, expires) => {
  const user = users.find(u => u.email === email);
  if (user) {
    user.reset_token = token;
    user.reset_token_expires = expires;
  }
};

export const findUserByResetToken = async (token) => {
  return users.find(u => u.reset_token === token && new Date(u.reset_token_expires) > new Date());
};

export const updatePasswordById = async (id, hashedPassword) => {
  const user = users.find(u => u.id === id);
  if (user) {
    user.password = hashedPassword;
    user.reset_token = null;
    user.reset_token_expires = null;
  }
};