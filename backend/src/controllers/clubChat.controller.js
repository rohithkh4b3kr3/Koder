import {
  addMessage,
  getMessages,
  deleteMessage,
} from "../models/clubChat.model.js";
import { findClubById } from "../models/club.model.js";

/**
 * SEND MESSAGE
 */
export const SendMessage = async (req, res) => {
  const { clubId, text } = req.body;
  const user = req.user;

  if (!text || text.trim().length === 0) {
    return res.status(400).json({ message: "Message cannot be empty" });
  }

  const club = await findClubById(clubId);
  if (!club || !club.members.includes(user.id)) {
    return res.status(403).json({ message: "Not a club member" });
  }

  const message = await addMessage({
    clubId,
    userId: user.id,
    username: user.username || "User",
    text,
  });

  res.status(201).json({ message });
};

/**
 * GET CHAT HISTORY
 */
export const GetChat = async (req, res) => {
  const { clubId } = req.params;
  const user = req.user;

  const club = await findClubById(clubId);
  if (!club || !club.members.includes(user.id)) {
    return res.status(403).json({ message: "Not authorized" });
  }

  const messages = await getMessages(clubId);
  res.json({ messages });
};

/**
 * DELETE MESSAGE (Leader / Co-leader)
 */
export const DeleteMessage = async (req, res) => {
  const { clubId, messageId } = req.body;
  const user = req.user;

  const club = await findClubById(clubId);
  if (
    club.leaderId !== user.id &&
    !club.coLeaders.includes(user.id)
  ) {
    return res.status(403).json({
      message: "Only leader or co-leader can delete messages",
    });
  }

  const success = await deleteMessage(clubId, messageId);
  if (!success) {
    return res.status(404).json({ message: "Message not found" });
  }

  res.json({ message: "Message deleted" });
};
