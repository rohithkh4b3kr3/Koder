import express from "express";
import {
  CreateClub,
  CreateInvite,
  JoinViaInvite,
  RequestJoin,
  ApproveJoin,
  ClubLeaderboard,
  KickMember,
  LeaveClub,
  PromoteCoLeader,
} from "../controllers/club.controller.js";
import { protect } from "../middleware/auth.middleware.js";

const router = express.Router();

router.post("/create", protect, CreateClub);

router.post("/invite", protect, CreateInvite);
router.post("/join/invite", protect, JoinViaInvite);

router.post("/join/request", protect, RequestJoin);
router.post("/join/approve", protect, ApproveJoin);

router.get("/:clubId/leaderboard", protect, ClubLeaderboard);

router.post("/kick", protect, KickMember);
router.post("/leave", protect, LeaveClub);

router.post("/promote", protect, PromoteCoLeader);

export default router;
