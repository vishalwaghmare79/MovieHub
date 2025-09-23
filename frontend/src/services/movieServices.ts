import api from "../api/api";
import type { Movie, MovieDetailResponse, Comment, GetAllMoviesResponse, AddMovieResponse } from "../types/movie.types";

// GET ALL MOVIES
export const getAllMovies = async (): Promise<Movie[]> => {    
    const response = await api.get<GetAllMoviesResponse>("/movie/getMovies");
    return response.data.movies;
};

// GET LEADERBOARD MOVIES (ADMIN)
export const getLeaderboardMovies = async (): Promise<Movie[]> => {
    const response = await api.get<{ success: boolean; movies: Movie[] }>("/admin/leaderboard");
    return response.data.movies;
};

// GET MOVIE BY ID
export const getMovieById = async (id: string): Promise<MovieDetailResponse> => {
    const response = await api.get<MovieDetailResponse>(`/movie/${id}`);
    return response.data
};

// ADD NEW MOVIE (SUGGEST MOVIE)
export const addMovie = async (data: { title: string; description: string }): Promise<AddMovieResponse> => {
    const response = await api.post<AddMovieResponse>("/movie/addMovie", data);
    return response.data;
};

// UPDATE MOVIE (ADMIN)
export const updateMovie = async (id: string, data: { title?: string; description?: string }): Promise<Movie> => {
    const response = await api.put<Movie>(`/admin/movies/${id}`, data);
    return response.data;
};

// DELETE MOVIE (ADMIN)
export const deleteMovie = async (id: string): Promise<{ message: string }> => {
    const response = await api.delete<{ message: string }>(`/admin/movies/${id}`);
    return response.data;
};

// GET COMMENTS FOR A MOVIE (for pagination beyond initial movie detail)
export const getMovieComments = async (movieId: string, page: number = 1, limit: number = 10): Promise<Comment[]> => {
    const response = await api.get<Comment[]>(`/movies/${movieId}/comments?page=${page}&limit=${limit}`);
    return response.data;
};
