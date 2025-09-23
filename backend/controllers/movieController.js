import { Comment } from "../models/Comment.js";
import { Movie } from "../models/Movie.js";
import { Vote } from "../models/Vote.js";
import { ErrorHandler } from "../utils/errorHandler.js";


export const addMovieController = async (req, res, next) => {
    try {
        const { title, description } = req.body;
        const userId = req.user._id;

        if (!title) {
            return next(new ErrorHandler("Title and Description are required", 400));
        }

        if (!description) {
            return next(new ErrorHandler("Description is required", 400));
        }

        const newMovie = await Movie.create({
            title,
            description,
            added_by: userId,
        });

        res.status(201).json({
            success: true,
            message: "Movie added successfully",
            movie: newMovie,
        });
    } catch (error) {
        next(error);
    }
}

export const getMoviesController = async (req, res, next) => {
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
            // Lookup user who added the movie
            {
                $lookup: {
                    from: "users",
                    localField: "added_by",
                    foreignField: "_id",
                    as: "added_by",
                },
            },
            { $unwind: { path: "$added_by", preserveNullAndEmptyArrays: true } },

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

            // Fields to return
            {
                $project: {
                    title: 1,
                    description: 1,
                    createdAt: 1,
                    upvotes: 1,
                    downvotes: 1,
                    score: 1,
                    "added_by._id": 1,
                    "added_by.name": 1,
                },
            },

            { $sort: { score: -1, createdAt: -1 } },
        ]);

        res.status(200).json({ success: true, movies });
    } catch (error) {
        next(error);
    }
};

export const getMovieByIdController = async (req, res, next) => {
    try {
        const { movieId } = req.params;

        const movie = await Movie.findById(movieId)
            .populate("added_by", "name email");

        if (!movie) {
            return next(new ErrorHandler("Movie not found", 404));
        }

        const upvotes = await Vote.countDocuments({ movie_id: movieId, vote_type: "up" });
        const downvotes = await Vote.countDocuments({ movie_id: movieId, vote_type: "down" });
        const score = upvotes - downvotes;

        const comments = await Comment.find({ movie_id: movieId })
            .populate("user_id", "name email")
            .sort({ createdAt: -1 }); 

        res.status(200).json({
            success: true,
            movie: {
                ...movie.toObject(),
                upvotes,
                downvotes,
                score,
                comments: comments,
            },
        });
    } catch (error) {
        console.log("error", error);
        
        next(error);
    }
};
