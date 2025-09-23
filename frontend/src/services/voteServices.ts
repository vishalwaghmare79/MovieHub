import api from "../api/api";
import type { VoteResponse } from "../types/movie.types";

// UPVOTE MOVIE
export const upvoteMovie = async (movieId: string, voteType: string): Promise<VoteResponse> => {
    const response = await api.post<VoteResponse>("/votes", { movieId, voteType });
    return response.data;
};

// DOWNVOTE MOVIE
export const downvoteMovie = async (movieId: string, voteType: string): Promise<VoteResponse> => {
    const response = await api.post<VoteResponse>("/votes", { movieId, voteType });
    return response.data;
};
