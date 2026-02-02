
import pool from "../config/db.js";

const createTables = async () => {
    try {
        const client = await pool.connect();
        console.log("Connected to database...");

        // 1. Users Table
        await client.query(`
      CREATE TABLE IF NOT EXISTS users (
        id UUID PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        username VARCHAR(255) UNIQUE NOT NULL,
        email VARCHAR(255) UNIQUE NOT NULL,
        password VARCHAR(255),
        auth_provider VARCHAR(50) NOT NULL, -- local | google
        google_id VARCHAR(255),
        dob DATE,
        age INTEGER,
        level INTEGER DEFAULT 1,
        total_xp INTEGER DEFAULT 0,
        weekly_xp INTEGER DEFAULT 0,
        badges TEXT[] DEFAULT '{}',
        completed_challenges INTEGER DEFAULT 0,
        three_star_count INTEGER DEFAULT 0,
        max_attempts INTEGER DEFAULT 0,
        reset_token VARCHAR(255),
        reset_token_expires TIMESTAMP,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);
        console.log("Verified 'users' table.");

        // 2. Clubs Table
        await client.query(`
      CREATE TABLE IF NOT EXISTS clubs (
        id UUID PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        description TEXT,
        leader_id UUID REFERENCES users(id),
        invite_code VARCHAR(50) UNIQUE,
        level INTEGER DEFAULT 1,
        total_xp INTEGER DEFAULT 0,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);
        console.log("Verified 'clubs' table.");

        // 3. User-Club Members (Club Members)
        // role: leader | co-leader | member
        await client.query(`
      CREATE TABLE IF NOT EXISTS club_members (
        club_id UUID REFERENCES clubs(id) ON DELETE CASCADE,
        user_id UUID REFERENCES users(id) ON DELETE CASCADE,
        role VARCHAR(50) DEFAULT 'member', 
        joined_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        PRIMARY KEY (club_id, user_id)
      );
    `);
        console.log("Verified 'club_members' table.");

        // 4. Club Join Requests
        await client.query(`
      CREATE TABLE IF NOT EXISTS club_join_requests (
        id UUID PRIMARY KEY,
        club_id UUID REFERENCES clubs(id) ON DELETE CASCADE,
        user_id UUID REFERENCES users(id) ON DELETE CASCADE,
        status VARCHAR(50) DEFAULT 'pending', -- pending | approved | rejected
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);
        console.log("Verified 'club_join_requests' table.");

        // 5. Club Messages
        await client.query(`
      CREATE TABLE IF NOT EXISTS club_messages (
        id UUID PRIMARY KEY,
        club_id UUID REFERENCES clubs(id) ON DELETE CASCADE,
        user_id UUID REFERENCES users(id) ON DELETE SET NULL,
        username VARCHAR(255), -- Snapshot in case user deleted? or just join. Storing for simplicity as requested.
        message TEXT NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);
        console.log("Verified 'club_messages' table.");

        // 6. Club Invites (Explicit table or just column?)
        // The prompt says "invite_code (unique)" in Clubs table.
        // However, the mock model had an 'invites' store with expiration.
        // Let's create a separate table for generated invites if we want expiration logic as per mock.
        // Master prompt says: "Join via invite code or link". "Clubs: invite_code (unique)" on the table.
        // Since the master prompt puts invite_code ON the club table, we might stick to that for simplicity (permanent invite code).
        // BUT the mock had expiration. "Expires in 24h".
        // I'll stick to the master prompt's schema for `clubs` which lists `invite_code` there.
        // I will ADD a `club_invites` table for temporary generated links if needed, but for now I'll ensure the `invite_code` on `clubs` is the main one.
        // Wait, `club.model.js` had `generateInvite`.
        // I'll add a `club_invites` table to support the "generate temporary invite" feature effectively.
        await client.query(`
      CREATE TABLE IF NOT EXISTS club_invites (
        code VARCHAR(50) PRIMARY KEY,
        club_id UUID REFERENCES clubs(id) ON DELETE CASCADE,
        expires_at TIMESTAMP NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);
        console.log("Verified 'club_invites' table.");

        console.log("All tables verified/created successfully.");
        client.release();
        process.exit(0);

    } catch (error) {
        console.error("Database initialization failed:", error);
        process.exit(1);
    }
};

createTables();
