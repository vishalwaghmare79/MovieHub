import { Comment } from "../models/Comment.js";
import { Movie } from "../models/Movie.js";
import { User } from "../models/User.js";
import { ErrorHandler } from "../utils/errorHandler.js";

export const addComment = async (req, res, next) => {
    try {
        const { body } = req.body;
        const { movieId } = req.params;
        const userId = req.user._id;

        const movie = await Movie.findById(movieId);
        if (!movie) {
            return next(new ErrorHandler("Movie not found", 404));
        }

        const comment = await Comment.create({
            body: body,
            user_id: userId,
            movie_id: movieId,
        });

        res.status(201).json({
            success: true,
            message: "Comment added successfully", 
            comment,
        });
    } catch (error) {
        next(error);
    }
};

export const editComment = async (req, res, next) => {
    try {
        const { id } = req.params;
        const { body } = req.body;
        const userId = req.user._id;

        const user = await User.findById(userId);
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
        const userRole = user.role;

        let comment = await Comment.findById(id);
        if (!comment) {
            return next(new ErrorHandler("Comment not found", 404));
        }

        if (comment.user_id.toString() !== userId && userRole !== 1) {
            return next(new ErrorHandler("You are not authorized to edit this comment", 403));
        }

        comment.body = body;
        await comment.save();

        res.status(200).json({
            success: true,
            message: "Comment updated successfully",
            comment,
        });
    } catch (error) {
        next(error);
    }
};

export const deleteComment = async (req, res, next) => {
    try {
        const { id } = req.params;
        const userId = req.user._id;

        const user = await User.findById(userId);
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
        const userRole = user.role;

        let comment = await Comment.findById(id);
        if (!comment) {
            return next(new ErrorHandler("Comment not found", 404));
        }

        if (comment.user_id.toString() !== userId && userRole !== 1) {
            return next(new ErrorHandler("You are not authorized to delete this comment", 403));
        }

        await comment.deleteOne();

        res.status(200).json({
            success: true,
            message: "Comment deleted successfully",
        });
    } catch (error) {
        next(error);
    }
};
