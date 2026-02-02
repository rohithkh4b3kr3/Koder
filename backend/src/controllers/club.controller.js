import {
  createClub,
  findClubById,
  generateInvite,
  getInvite,
  requestToJoinClub,
  getJoinRequests,
  approveRequest,
  addMember,
  removeMember,
  leaderboard,
  updateMemberRole,
} from "../models/club.model.js";
import { findUserById } from "../models/user.model.js";

/* ---------- CREATE CLUB ---------- */

export const CreateClub = async (req, res) => {
  const { name } = req.body;
  const user = req.user;

  if (user.level < 10) {
    return res.status(403).json({
      message: "Minimum level 10 required to create a club",
    });
  }

  const club = await createClub({ name, leaderId: user.id });
  res.status(201).json({ club });
};

/* ---------- INVITE ---------- */

export const CreateInvite = async (req, res) => {
  const { clubId } = req.body;
  const user = req.user;

  const club = await findClubById(clubId);
  if (!club) return res.status(404).json({ message: "Club not found" });

  if (
    club.leaderId !== user.id &&
    !club.coLeaders.includes(user.id)
  ) {
    return res.status(403).json({ message: "Not authorized" });
  }

  const code = await generateInvite(clubId);
  res.json({ inviteCode: code });
};

export const JoinViaInvite = async (req, res) => {
  const { code } = req.body;
  const user = req.user;

  const invite = await getInvite(code);
  if (!invite) {
    return res.status(400).json({ message: "Invalid or expired invite" });
  }

  const club = await findClubById(invite.clubId);
  if (club.members.includes(user.id)) {
    return res.status(400).json({ message: "Already a member" });
  }

  await addMember(club, user.id);
  res.json({ message: "Joined club successfully" });
};

/* ---------- JOIN REQUEST ---------- */

export const RequestJoin = async (req, res) => {
  await requestToJoinClub({
    clubId: req.body.clubId,
    userId: req.user.id,
  });
  res.json({ message: "Join request sent" });
};

export const ApproveJoin = async (req, res) => {
  const { requestId } = req.body;
  const user = req.user;

  const reqObj = await approveRequest(requestId);
  if (!reqObj) return res.status(404).json({ message: "Not found" });

  const club = await findClubById(reqObj.clubId);
  if (club.leaderId !== user.id) {
    return res.status(403).json({ message: "Leader only" });
  }

  await addMember(club, reqObj.userId);
  res.json({ message: "User added" });
};

/* ---------- LEADERBOARD ---------- */

export const ClubLeaderboard = async (req, res) => {
  const clubId = req.params.clubId;
  const club = await findClubById(clubId);
  if (!club) return res.status(404).json({ message: "Club not found" });

  const lb = await leaderboard(clubId);
  res.json({ leaderboard: lb });
};

/* ---------- KICK / LEAVE ---------- */

export const KickMember = async (req, res) => {
  const { clubId, userId } = req.body;
  const user = req.user;

  const club = await findClubById(clubId);
  if (
    club.leaderId !== user.id &&
    !club.coLeaders.includes(user.id)
  ) {
    return res.status(403).json({ message: "Not authorized" });
  }

  await removeMember(club, userId);
  res.json({ message: "Member removed" });
};

export const LeaveClub = async (req, res) => {
  const { clubId } = req.body;
  const club = await findClubById(clubId);

  if (club.leaderId === req.user.id) {
    return res.status(400).json({
      message: "Leader cannot leave club",
    });
  }

  await removeMember(club, req.user.id);
  res.json({ message: "Left club" });
};

/* ---------- ROLES ---------- */

export const PromoteCoLeader = async (req, res) => {
  const { clubId, userId } = req.body;
  const club = await findClubById(clubId);

  if (club.leaderId !== req.user.id) {
    return res.status(403).json({ message: "Leader only" });
  }

  // Note: findClubById populates members as array of strings (user IDs)
  if (!club.members.includes(userId)) {
    return res.status(404).json({ message: "User not in club" });
  }

  await updateMemberRole(clubId, userId, 'co-leader');
  res.json({ message: "User promoted to co-leader" });
};
