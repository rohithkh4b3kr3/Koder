import pool from "../config/db.js";
import crypto from "crypto";

/**
 * Add message to club chat
 */
export const addMessage = async ({ clubId, userId, username, text }) => {
  const id = crypto.randomUUID();

  const res = await pool.query(
    `INSERT INTO club_messages (id, club_id, user_id, username, message)
     VALUES ($1, $2, $3, $4, $5)
     RETURNING *`,
    [id, clubId, userId, username, text]
  );

  const m = res.rows[0];
  return {
    id: m.id,
    clubId: m.club_id,
    userId: m.user_id,
    username: m.username,
    text: m.message,
    createdAt: m.created_at
  };
};

/**
 * Get messages for a club
 */
export const getMessages = async (clubId, limit = 50) => {
  const res = await pool.query(
    `SELECT * FROM club_messages 
     WHERE club_id = $1 
     ORDER BY created_at ASC 
     LIMIT $2`,
    [clubId, limit]
  );

  return res.rows.map(m => ({
    id: m.id,
    clubId: m.club_id,
    userId: m.user_id,
    username: m.username,
    text: m.message,
    createdAt: m.created_at
  }));
};

/**
 * Delete a message
 */
export const deleteMessage = async (clubId, messageId) => {
  const res = await pool.query(
    `DELETE FROM club_messages WHERE id=$1 AND club_id=$2`,
    [messageId, clubId]
  );
  return res.rowCount > 0;
};
