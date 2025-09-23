import express from "express";
import {
    getLeaderboard,
    deleteMovie,
} from "../controllers/adminController.js";
import { isAuthenticated, isAdmin } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.get("/leaderboard", isAuthenticated, isAdmin, getLeaderboard);
router.delete("/movies/:id", isAuthenticated, isAdmin, deleteMovie);

export const adminRouter = router;
