export interface Movie {
    _id: string;
    title: string;
    description: string;
    added_by: {
        _id: string;
        name: string;
    };
    createdAt: string;
    upvotes: number;
    downvotes: number;
    score: number;
}

export interface Comment {
    _id: string;
    user_id: {
        _id: string;
        name: string;
    };
    movie_id: string | { _id: string; title: string }; 
    body: string;
    createdAt: string;
}

export interface MovieDetailResponse {
    movie: Movie & {
        commentsCount: number;
        comments: Comment[];
        hasMore: boolean;
    };
}

export interface GetAllMoviesResponse {
    success: boolean;
    movies: Movie[];
}

export interface AddMovieResponse {
    success: boolean;
    message: string;
    movie: Movie;
}

export interface AddCommentResponse {
    success: boolean;
    message: string;
    comment: Comment;
}

export interface UpdateCommentResponse {
    success: boolean;
    message: string;
    comment: Comment;
}

export interface VoteResponse {
    success: boolean;
    message: string;
    vote: {
        _id: string;
        user_id: string;
        movie_id: string;
        vote_type: "up" | "down";
    };
    upvotes: number;
    downvotes: number;
    score: number;
}
