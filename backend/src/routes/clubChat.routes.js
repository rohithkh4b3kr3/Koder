import express from "express";
import {
  SendMessage,
  GetChat,
  DeleteMessage,
} from "../controllers/clubChat.controller.js";
import { protect } from "../middleware/auth.middleware.js";

const router = express.Router();

router.post("/send", protect, SendMessage);
router.get("/:clubId", protect, GetChat);
router.post("/delete", protect, DeleteMessage);

export default router;
