import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import cookieParser from "cookie-parser";
import authRoutes from "./routes/auth.routes.js";
import clubRoutes from "./routes/club.routes.js";
import userRoutes from "./routes/user.route.js";
import levelRoutes from "./routes/level.routes.js";
import chatRoutes from "./routes/clubChat.routes.js";
import learnRoutes from "./routes/learn.routes.js";
import "./config/db.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

const allowedOrigins = [
  process.env.FRONTEND_URL,
  "http://localhost:3000",
  "http://localhost:5000",
  "http://127.0.0.1:5000",
  "http://127.0.0.1:3000",
].filter(Boolean);

app.use(
  cors({
    origin: allowedOrigins,
    credentials: true,
  })
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.get("/", (req, res) => {
  res.status(200).send("server is running");
});

// Routes
app.use("/api/users", authRoutes);
app.use("/api/clubs", clubRoutes);
app.use("/api/users", userRoutes);
app.use("/api/levels", levelRoutes);
app.use("/api/chat", chatRoutes);
app.use("/api/learn", learnRoutes);


app.listen(PORT, "127.0.0.1", () => {
  console.log(`Server running on http://127.0.0.1:${PORT}`);
});
