import pool from "../config/db.js";

/* ---------- LEARNING SYSTEM ---------- */

export const getAllLanguages = async () => {
    const res = await pool.query(
        "SELECT * FROM languages ORDER BY name ASC"
    );
    return res.rows;
};

export const getLanguageBySlug = async (slug) => {
    const res = await pool.query(
        "SELECT * FROM languages WHERE slug=$1",
        [slug]
    );
    return res.rows[0];
};

export const getTopicsByLanguageId = async (languageId) => {
    const res = await pool.query(
        "SELECT id, title, slug, order_index FROM topics WHERE language_id=$1 ORDER BY order_index ASC",
        [languageId]
    );
    return res.rows;
};

export const getTopicContent = async (languageId, topicSlug) => {
    const res = await pool.query(
        "SELECT * FROM topics WHERE language_id=$1 AND slug=$2",
        [languageId, topicSlug]
    );
    return res.rows[0];
};
