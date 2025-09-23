import { Vote } from "../models/Vote.js";
import { Movie } from "../models/Movie.js";
import { ErrorHandler } from "../utils/errorHandler.js";

const getVoteCountsAndScore = async (movieId) => {
    const upvotes = await Vote.countDocuments({ movie_id: movieId, vote_type: "up" });
    const downvotes = await Vote.countDocuments({ movie_id: movieId, vote_type: "down" });
    const score = upvotes - downvotes;
    return { upvotes, downvotes, score };
};

export const vote = async (req, res, next) => {
    try {
        const { movieId, voteType } = req.body;
        const userId = req.user._id; 

        if (!movieId || !["up", "down"].includes(voteType)) {
            return next(new ErrorHandler("Invalid payload", 400));
        }

        const movie = await Movie.findById(movieId);
        if (!movie) return next(new ErrorHandler("Movie not found", 404));

        let existing = await Vote.findOne({ user_id: userId, movie_id: movieId });

        if (existing) {
            if (existing.vote_type === voteType) {
                return res.status(200).json({ success: true, message: "Vote already recorded", vote: existing });
            }
            existing.vote_type = voteType;
            await existing.save();
            const { upvotes, downvotes, score } = await getVoteCountsAndScore(movieId);
            return res.status(200).json({ success: true, message: "Vote updated", vote: existing, upvotes, downvotes, score });
        }

        const newVote = await Vote.create({
            user_id: userId,
            movie_id: movieId,
            vote_type: voteType,
        });

        const { upvotes, downvotes, score } = await getVoteCountsAndScore(movieId);
        res.status(201).json({ success: true, message: "Vote recorded", vote: newVote, upvotes, downvotes, score });
    } catch (err) {
        // handle unique index violation gracefully (race conditions)
        if (err.code === 11000) {
            // Duplicate key — fallback to update
            try {
                const existing = await Vote.findOneAndUpdate(
                    { user_id: req.user._id, movie_id: req.body.movieId },
                    { vote_type: req.body.voteType },
                    { new: true }
                );
                const { upvotes, downvotes, score } = await getVoteCountsAndScore(req.body.movieId);
                return res.status(200).json({ success: true, message: "Vote updated (race fallback)", vote: existing, upvotes, downvotes, score });
            } catch (e) {
                return next(e);
            }
        }
        next(err);
    }
};
