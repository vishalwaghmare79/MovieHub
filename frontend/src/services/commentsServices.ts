import api from "../api/api";
import type { AddCommentResponse, UpdateCommentResponse } from "../types/movie.types";

// ADD COMMENT TO A MOVIE
export const addComment = async (movieId: string, body: string): Promise<AddCommentResponse> => {
    const response = await api.post<AddCommentResponse>(`/comments/add-comment/${movieId}`, { body });
    return response.data;
};

// UPDATE COMMENT
export const updateComment = async (commentId: string, body: string): Promise<UpdateCommentResponse> => {
    const response = await api.put<UpdateCommentResponse>(`/comments/edit-comment/${commentId}`, { body });
    return response.data;
};

export const deleteComment = async (commentId: string): Promise<{ message: string }> => {
    const response = await api.delete<{ message: string }>(`/comments/delete-comment/${commentId}`);
    return response.data;
};
