import pool from "../config/db.js";
import crypto from "crypto";
// import { findUserById } from "./user.model.js"; // Not used directly in model functions currently

/* ---------- CLUB CORE ---------- */

export const createClub = async ({ name, leaderId }) => {
  const id = crypto.randomUUID();
  const inviteCode = crypto.randomBytes(4).toString("hex");

  await pool.query(
    `INSERT INTO clubs (id, name, leader_id, invite_code)
     VALUES ($1, $2, $3, $4)`,
    [id, name, leaderId, inviteCode]
  );

  await addMember(id, leaderId, 'leader');

  return await findClubById(id);
};

export const findClubById = async (id) => {
  const res = await pool.query(`SELECT * FROM clubs WHERE id=$1`, [id]);
  const club = res.rows[0];
  if (!club) return null;

  // Get members and roles
  const membersRes = await pool.query(
    `SELECT user_id, role FROM club_members WHERE club_id=$1`,
    [id]
  );

  // Transform to match existing controller expectations
  club.leaderId = club.leader_id;
  club.inviteCode = club.invite_code;
  club.createdAt = club.created_at;
  club.members = membersRes.rows.map(m => m.user_id);
  club.coLeaders = membersRes.rows
    .filter(m => m.role === 'co-leader')
    .map(m => m.user_id);

  return club;
};

/* ---------- INVITES ---------- */

export const generateInvite = async (clubId) => {
  const code = crypto.randomBytes(6).toString("hex");
  const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000); // 24h

  await pool.query(
    `INSERT INTO club_invites (code, club_id, expires_at) VALUES ($1, $2, $3)`,
    [code, clubId, expiresAt]
  );

  return code;
};

export const getInvite = async (code) => {
  // Check temporary invites
  const res = await pool.query(
    `SELECT * FROM club_invites WHERE code=$1 AND expires_at > NOW()`,
    [code]
  );
  if (res.rows[0]) return { clubId: res.rows[0].club_id, ...res.rows[0] };

  // Check permanent club invite code
  const clubRes = await pool.query(
    `SELECT id FROM clubs WHERE invite_code=$1`,
    [code]
  );
  if (clubRes.rows[0]) return { clubId: clubRes.rows[0].id };

  return null;
};

/* ---------- JOIN REQUESTS ---------- */

export const requestToJoinClub = async ({ clubId, userId }) => {
  const id = crypto.randomUUID();
  // Check if exists
  const check = await pool.query(
    `SELECT * FROM club_join_requests WHERE club_id=$1 AND user_id=$2 AND status='pending'`,
    [clubId, userId]
  );
  if (check.rows.length > 0) return check.rows[0];

  await pool.query(
    `INSERT INTO club_join_requests (id, club_id, user_id, status) VALUES ($1, $2, $3, 'pending')`,
    [id, clubId, userId]
  );
  return { id, clubId, userId, status: 'pending' };
};

export const getJoinRequests = async (clubId) => {
  const res = await pool.query(
    `SELECT * FROM club_join_requests WHERE club_id=$1 AND status='pending'`,
    [clubId]
  );
  // Normalize keys
  return res.rows.map(r => ({
    id: r.id,
    clubId: r.club_id,
    userId: r.user_id,
    status: r.status,
    createdAt: r.created_at
  }));
};

export const approveRequest = async (requestId) => {
  const res = await pool.query(
    `UPDATE club_join_requests SET status='approved' WHERE id=$1 RETURNING *`,
    [requestId]
  );
  const req = res.rows[0];
  if (!req) return null;

  return { id: req.id, clubId: req.club_id, userId: req.user_id, status: req.status };
};

/* ---------- MEMBERSHIP ---------- */

export const addMember = async (clubId, userId, role = 'member') => {
  // If club object passed, extract ID
  const cid = (typeof clubId === 'object' && clubId.id) ? clubId.id : clubId;

  // Check if member already exists
  const check = await pool.query(`SELECT * FROM club_members WHERE club_id=$1 AND user_id=$2`, [cid, userId]);
  if (check.rows.length === 0) {
    await pool.query(
      `INSERT INTO club_members (club_id, user_id, role) VALUES ($1, $2, $3)`,
      [cid, userId, role]
    );
  }
};

export const removeMember = async (clubId, userId) => {
  const cid = (typeof clubId === 'object' && clubId.id) ? clubId.id : clubId;

  await pool.query(`DELETE FROM club_members WHERE club_id=$1 AND user_id=$2`, [cid, userId]);
};

export const updateMemberRole = async (clubId, userId, newRole) => {
  const cid = (typeof clubId === 'object' && clubId.id) ? clubId.id : clubId;
  await pool.query(
    `UPDATE club_members SET role=$1 WHERE club_id=$2 AND user_id=$3`,
    [newRole, cid, userId]
  );
};

/* ---------- LEADERBOARD ---------- */

export const leaderboard = async (clubId) => {
  const cid = (typeof clubId === 'object' && clubId.id) ? clubId.id : clubId;

  const res = await pool.query(`
        SELECT u.id as "userId", u.username, u.level, u.total_xp as "totalXP"
        FROM club_members cm
        JOIN users u ON cm.user_id = u.id
        WHERE cm.club_id = $1
        ORDER BY u.total_xp DESC
    `, [cid]);

  return res.rows;
};