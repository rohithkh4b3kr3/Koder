import crypto from "crypto";
import { clubs, clubJoinRequests, clubInvites } from "../mock/club.store.js";

/* ---------- CLUB CORE ---------- */

export const createClub = ({ name, leaderId }) => {
  const club = {
    id: crypto.randomUUID(),
    name,
    leaderId,
    coLeaders: [],
    members: [leaderId],
    scores: {}, // userId -> score
    createdAt: new Date(),
  };

  clubs.push(club);
  return club;
};

export const findClubById = (id) =>
  clubs.find((c) => c.id === id);

/* ---------- INVITES ---------- */

export const generateInvite = (clubId) => {
  const code = crypto.randomBytes(6).toString("hex");

  clubInvites.push({
    code,
    clubId,
    expiresAt: Date.now() + 24 * 60 * 60 * 1000, // 24h
  });

  return code;
};

export const getInvite = (code) =>
  clubInvites.find(
    (i) => i.code === code && i.expiresAt > Date.now()
  );

/* ---------- JOIN REQUESTS ---------- */

export const requestToJoinClub = ({ clubId, userId }) => {
  const req = {
    id: crypto.randomUUID(),
    clubId,
    userId,
    status: "pending",
  };

  clubJoinRequests.push(req);
  return req;
};

export const getJoinRequests = (clubId) =>
  clubJoinRequests.filter(
    (r) => r.clubId === clubId && r.status === "pending"
  );

export const approveRequest = (requestId) => {
  const req = clubJoinRequests.find((r) => r.id === requestId);
  if (!req) return null;
  req.status = "approved";
  return req;
};

/* ---------- MEMBERSHIP ---------- */

export const addMember = (club, userId) => {
  club.members.push(userId);
  club.scores[userId] = 0;
};

export const removeMember = (club, userId) => {
  club.members = club.members.filter((id) => id !== userId);
  delete club.scores[userId];
  club.coLeaders = club.coLeaders.filter((id) => id !== userId);
};
// export const leaderboard = Object.entries(club.levels)
export const leaderboard = (club) =>
  Object.entries(club.levels)
    .map(([userId, level]) => ({ userId, level }))
    .sort((a, b) => b.level - a.level);