import mongoose from "mongoose";

const voteSchema = new mongoose.Schema(
    {
        user_id: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },
        movie_id: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Movie",
            required: true,
        },
        vote_type: {
            type: String,
            enum: ["up", "down"], 
            required: true,
        },
    },
    { timestamps: { createdAt: true, updatedAt: false } }
);

voteSchema.index({ user_id: 1, movie_id: 1 }, { unique: true });

export const Vote = mongoose.model("Vote", voteSchema);
