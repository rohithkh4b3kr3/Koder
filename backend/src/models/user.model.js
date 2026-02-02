import pool from "../config/db.js";
import crypto from "crypto";

/* ---------- CREATE LOCAL USER ---------- */
export const createUser = async ({
  name,
  username,
  email,
  password,
  dob,
  age,
}) => {
  const id = crypto.randomUUID();

  await pool.query(
    `
    INSERT INTO users
    (id, name, username, email, password, auth_provider, dob, age)
    VALUES ($1,$2,$3,$4,$5,'local',$6,$7)
    `,
    [id, name, username, email, password, dob, age]
  );

  return { id };
};

/* ---------- CREATE GOOGLE USER ---------- */
export const createGoogleUser = async ({
  name,
  email,
  username,
  dob,
  age,
  google_id,
}) => {
  const id = crypto.randomUUID();

  await pool.query(
    `
    INSERT INTO users
    (id, name, username, email, auth_provider, google_id, dob, age)
    VALUES ($1,$2,$3,$4,'google',$5,$6,$7)
    `,
    [id, name, username, email, google_id, dob, age]
  );

  return { id };
};

/* ---------- FINDERS ---------- */
export const findUserByEmail = async (email) => {
  const res = await pool.query(
    "SELECT * FROM users WHERE email=$1",
    [email]
  );
  return res.rows[0];
};

export const findUserByUsername = async (username) => {
  const res = await pool.query(
    "SELECT * FROM users WHERE username=$1",
    [username]
  );
  return res.rows[0];
};

export const findUserByGoogleId = async (google_id) => {
  const res = await pool.query(
    "SELECT * FROM users WHERE google_id=$1",
    [google_id]
  );
  return res.rows[0];
};

export const findUserById = async (id) => {
  const res = await pool.query(
    "SELECT * FROM users WHERE id=$1",
    [id]
  );
  return res.rows[0];
};

/* ---------- PASSWORD RESET ---------- */
export const setResetToken = async (email, token, expires) => {
  await pool.query(
    `
    UPDATE users
    SET reset_token=$1, reset_token_expires=$2
    WHERE email=$3
    `,
    [token, expires, email]
  );
};

export const findUserByResetToken = async (token) => {
  const res = await pool.query(
    `
    SELECT * FROM users
    WHERE reset_token=$1
      AND reset_token_expires > NOW()
    `,
    [token]
  );
  return res.rows[0];
};

export const updatePasswordById = async (id, hashedPassword) => {
  await pool.query(
    `
    UPDATE users
    SET password=$1,
        reset_token=NULL,
        reset_token_expires=NULL
    WHERE id=$2
    `,
    [hashedPassword, id]
  );
};
