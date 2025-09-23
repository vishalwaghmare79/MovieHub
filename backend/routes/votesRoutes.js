import express from "express";
import { vote } from "../controllers/votesController.js";
import { isAuthenticated } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.post("/", isAuthenticated, vote);

export const votesRouter = router;
