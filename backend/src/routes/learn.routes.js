import express from "express";
import {
    GetLanguages,
    GetTopics,
    GetTopicContent
} from "../controllers/learn.controller.js";

const router = express.Router();

router.get("/languages", GetLanguages);
router.get("/:langSlug/topics", GetTopics);
router.get("/:langSlug/:topicSlug", GetTopicContent);

export default router;
