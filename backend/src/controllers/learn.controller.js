import {
    getAllLanguages,
    getLanguageBySlug,
    getTopicsByLanguageId,
    getTopicContent
} from "../models/learn.model.js";

export const GetLanguages = async (req, res) => {
    const languages = await getAllLanguages();
    res.json({ languages });
};

export const GetTopics = async (req, res) => {
    const { langSlug } = req.params;
    const lang = await getLanguageBySlug(langSlug);

    if (!lang) {
        return res.status(404).json({ message: "Language not found" });
    }

    const topics = await getTopicsByLanguageId(lang.id);
    res.json({ language: lang, topics });
};

export const GetTopicContent = async (req, res) => {
    const { langSlug, topicSlug } = req.params;
    const lang = await getLanguageBySlug(langSlug); // Inefficient query repeat but clean separation

    if (!lang) {
        return res.status(404).json({ message: "Language not found" });
    }

    const topic = await getTopicContent(lang.id, topicSlug);
    if (!topic) {
        return res.status(404).json({ message: "Topic not found" });
    }

    res.json({ topic });
};
