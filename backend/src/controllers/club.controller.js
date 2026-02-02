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
} from "../models/club.model.js";
import { findUserById } from "../models/user.model.js";

/* ---------- CREATE CLUB ---------- */

export const CreateClub = (req, res) => {
  const { name } = req.body;
  const user = req.user;

  if (user.level < 10) {
    return res.status(403).json({
      message: "Minimum level 10 required to create a club",
    });
  }


  const club = createClub({ name, leaderId: user.id });
  res.status(201).json({ club });
};

/* ---------- INVITE ---------- */

export const CreateInvite = (req, res) => {
  const { clubId } = req.body;
  const user = req.user;

  const club = findClubById(clubId);
  if (!club) return res.status(404).json({ message: "Club not found" });

  if (
    club.leaderId !== user.id &&
    !club.coLeaders.includes(user.id)
  ) {
    return res.status(403).json({ message: "Not authorized" });
  }

  const code = generateInvite(clubId);
  res.json({ inviteCode: code });
};

export const JoinViaInvite = (req, res) => {
  const { code } = req.body;
  const user = req.user;

  const invite = getInvite(code);
  if (!invite) {
    return res.status(400).json({ message: "Invalid or expired invite" });
  }

  const club = findClubById(invite.clubId);
  if (club.members.includes(user.id)) {
    return res.status(400).json({ message: "Already a member" });
  }

  addMember(club, user.id);
  res.json({ message: "Joined club successfully" });
};

/* ---------- JOIN REQUEST ---------- */

export const RequestJoin = (req, res) => {
  requestToJoinClub({
    clubId: req.body.clubId,
    userId: req.user.id,
  });
  res.json({ message: "Join request sent" });
};

export const ApproveJoin = (req, res) => {
  const { requestId } = req.body;
  const user = req.user;

  const reqObj = approveRequest(requestId);
  if (!reqObj) return res.status(404).json({ message: "Not found" });

  const club = findClubById(reqObj.clubId);
  if (club.leaderId !== user.id) {
    return res.status(403).json({ message: "Leader only" });
  }

  addMember(club, reqObj.userId);
  res.json({ message: "User added" });
};

/* ---------- LEADERBOARD ---------- */

export const ClubLeaderboard = async (req, res) => {
  const club = findClubById(req.params.clubId);
  if (!club) return res.status(404).json({ message: "Club not found" });

  // Get member details
  const leaderboard = [];
  for (const memberId of club.members) {
    const user = await findUserById(memberId);
    if (user) {
      leaderboard.push({
        userId: user.username, // Returning username as userId for display or id? Frontend expects 'userId' and shows it as string.
        username: user.username,
        level: user.level,
        totalXP: user.totalXP
      });
    }
  }

  leaderboard.sort((a, b) => b.totalXP - a.totalXP);

  res.json({ leaderboard });
};

/* ---------- KICK / LEAVE ---------- */

export const KickMember = (req, res) => {
  const { clubId, userId } = req.body;
  const user = req.user;

  const club = findClubById(clubId);
  if (
    club.leaderId !== user.id &&
    !club.coLeaders.includes(user.id)
  ) {
    return res.status(403).json({ message: "Not authorized" });
  }

  removeMember(club, userId);
  res.json({ message: "Member removed" });
};

export const LeaveClub = (req, res) => {
  const { clubId } = req.body;
  const club = findClubById(clubId);

  if (club.leaderId === req.user.id) {
    return res.status(400).json({
      message: "Leader cannot leave club",
    });
  }

  removeMember(club, req.user.id);
  res.json({ message: "Left club" });
};

/* ---------- ROLES ---------- */

export const PromoteCoLeader = (req, res) => {
  const { clubId, userId } = req.body;
  const club = findClubById(clubId);

  if (club.leaderId !== req.user.id) {
    return res.status(403).json({ message: "Leader only" });
  }

  club.coLeaders.push(userId);
  res.json({ message: "User promoted to co-leader" });
};
