import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import { errorMiddleware } from './utils/errorHandler.js';
import { connectDB } from './config/db.js';
import { authRouter } from './routes/authRoutes.js';
import { movieRouter } from './routes/movieRoutes.js';
import { votesRouter } from './routes/votesRoutes.js';
import { commentsRouter } from './routes/commentsRoutes.js';
import { adminRouter } from './routes/adminRoutes.js';

dotenv.config();

const app = express();

connectDB();

app.use(cors({
  origin: process.env.FRONTEND_URL,
  credentials: true,
}));               
app.use(express.json());       

app.use("/api/v1/auth", authRouter);
app.use("/api/v1/movie", movieRouter);
app.use("/api/v1/votes", votesRouter);
app.use("/api/v1/comments", commentsRouter);
app.use("/api/v1/admin", adminRouter);

app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.use(errorMiddleware);

const port = process.env.PORT || 5000;
app.listen(port, () => {
  console.log(`🚀 Server running on port ${port}`);
});
