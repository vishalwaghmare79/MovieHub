import express from "express";
import {
    addComment,
    editComment,
    deleteComment,
} from "../controllers/commentsController.js";
import { isAuthenticated, isAdmin } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.post("/add-comment/:movieId", isAuthenticated, addComment);
router.put("/edit-comment/:id", isAuthenticated, editComment);
router.delete("/delete-comment/:id", isAuthenticated, deleteComment);

export const commentsRouter = router;
