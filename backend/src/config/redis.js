import Redis from "ioredis";
import env from "./env.js";

let redis = null;

if (env.REDIS_URL) {
  redis = new Redis(env.REDIS_URL);

  redis.on("connect", () => {
    console.log(" Redis connected");
  });

  redis.on("error", (err) => {
    console.error(" Redis error:", err);
  });
} else {
  console.warn(" Redis not configured (REDIS_URL missing)");
}

export default redis;
