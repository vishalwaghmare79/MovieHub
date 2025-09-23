import { Movie } from "../models/Movie.js";
import { Comment } from "../models/Comment.js";
import { ErrorHandler } from "../utils/errorHandler.js";

export const getLeaderboard = async (req, res, next) => {
    try {
        const movies = await Movie.aggregate([
            // Lookup votes
            {
                $lookup: {
                    from: "votes",
                    localField: "_id",
                    foreignField: "movie_id",
                    as: "votes",
                },
            },
            // Compute upvotes & downvotes
            {
                $addFields: {
                    upvotes: {
                        $size: {
                            $filter: {
                                input: "$votes",
                                as: "v",
                                cond: { $eq: ["$$v.vote_type", "up"] },
                            },
                        },
                    },
                    downvotes: {
                        $size: {
                            $filter: {
                                input: "$votes",
                                as: "v",
                                cond: { $eq: ["$$v.vote_type", "down"] },
                            },
                        },
                    },
                },
            },
            // Score = upvotes - downvotes
            {
                $addFields: {
                    score: { $subtract: ["$upvotes", "$downvotes"] },
                },
            },
            { $sort: { score: -1 } },

            { $limit: 10 },

            {
                $project: {
                    title: 1,
                    description: 1,
                    createdAt: 1,
                    upvotes: 1,
                    downvotes: 1,
                    score: 1,
                },
            },
        ]);
        res.status(200).json({
            success: true,
            movies,
        });
    } catch (error) {
        next(error);
    }
};

export const deleteMovie = async (req, res, next) => {
    try {
        const { id } = req.params;
        const movie = await Movie.findById(id);
        if (!movie) {
            return next(new ErrorHandler("Movie not found", 404));
        }
        await movie.deleteOne();
        res.status(200).json({
            success: true,
            message: "Movie deleted successfully",
        });
    } catch (error) {
        next(error);
    }
};


