import crypto from "crypto";
import { clubChats } from "../mock/club.store.js";

/**
 * Initialize chat if not exists
 */
const ensureChat = (clubId) => {
  if (!clubChats[clubId]) {
    clubChats[clubId] = [];
  }
};

/**
 * Add message to club chat
 */
export const addMessage = ({ clubId, userId, username, text }) => {
  ensureChat(clubId);

  const message = {
    id: crypto.randomUUID(),
    clubId,
    userId,
    username,
    text,
    createdAt: new Date(),
  };

  clubChats[clubId].push(message);
  return message;
};

/**
 * Get messages for a club
 */
export const getMessages = (clubId, limit = 50) => {
  ensureChat(clubId);
  return clubChats[clubId].slice(-limit);
};

/**
 * Delete a message
 */
export const deleteMessage = (clubId, messageId) => {
  ensureChat(clubId);
  const index = clubChats[clubId].findIndex(
    (m) => m.id === messageId
  );
  if (index !== -1) {
    clubChats[clubId].splice(index, 1);
    return true;
  }
  return false;
};
