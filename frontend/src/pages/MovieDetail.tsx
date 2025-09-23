import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import type { Movie, Comment, AddCommentResponse, UpdateCommentResponse } from '../types/movie.types';
import { getMovieById } from '../services/movieServices';
import { addComment, updateComment, deleteComment } from '../services/commentsServices';
import { useSelector } from 'react-redux';
import type { RootState } from '../redux/store';
import { toast } from 'react-toastify';

const MovieDetail: React.FC = () => {
  const { movieId } = useParams<{ movieId: string }>();
  const navigate = useNavigate(); 
  const { user, isAuthenticated } = useSelector((state: RootState) => state.auth); 

  const [movie, setMovie] = useState<Movie | null>(null);
  const [comments, setComments] = useState<Comment[]>([]);
  const [newCommentBody, setNewCommentBody] = useState<string>('');
  const [editingCommentId, setEditingCommentId] = useState<string | null>(null);
  const [editingCommentBody, setEditingCommentBody] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchMovieDetails = async () => { 
    try {
      setLoading(true);
      const response = await getMovieById(movieId!);
      setMovie(response.movie);
      setComments(response.movie.comments); 
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to fetch movie details');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (movieId) {
      fetchMovieDetails();
    }
  }, [movieId]);

  useEffect(() => {
    if (error) {
      toast.error(error);
      setError(null);
    }
  }, [error]);

  const handleAddComment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isAuthenticated) {
      toast.error('Please log in to add a comment.');
      navigate('/login');
      return;
    }
    if (!newCommentBody.trim()) {
      toast.error('Comment cannot be empty.');
      return;
    }

    try {
      const response: AddCommentResponse = await addComment(movieId!, newCommentBody);
      setNewCommentBody('');
      fetchMovieDetails();
      toast.success(response.message);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to add comment');
    }
  };

  const handleEditComment = async (commentId: string) => {
    if (!isAuthenticated) {
      toast.error('Please log in to edit a comment.');
      navigate('/login');
      return;
    }
    if (!editingCommentBody.trim()) {
      toast.error('Comment cannot be empty.');
      return;
    }

    try {
      const response: UpdateCommentResponse = await updateComment(commentId, editingCommentBody);
      setEditingCommentId(null);
      setEditingCommentBody('');
      fetchMovieDetails();
      toast.success(response.message);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to edit comment');
    }
  };

  const handleDeleteComment = async (commentId: string) => {
    if (!isAuthenticated) {
      toast.error('Please log in to delete a comment.');
      navigate('/login');
      return;
    }
    if (!window.confirm('Are you sure you want to delete this comment?')) return;

    try {
      const response = await deleteComment(commentId);
      fetchMovieDetails();
      toast.success(response.message);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to delete comment');
    }
  };

  if (loading && !movie) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 to-black flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <p className="text-white text-xl">Loading movie details...</p>
        </div>
      </div>
    );
  }

  if (!movie) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 to-black flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">🎬</div>
          <h1 className="text-2xl font-bold text-white mb-2">Movie Not Found</h1>
          <p className="text-gray-400">The movie you're looking for doesn't exist.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-black py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Movie Header */}
        <div className="bg-gray-800 rounded-2xl shadow-2xl border border-gray-700 p-8 mb-8">
          <div className="text-center mb-6">
            <h1 className="text-4xl font-bold text-white mb-4">{movie.title}</h1>
            <p className="text-gray-300 text-lg leading-relaxed">{movie.description}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
            <div className="text-center p-4 bg-gray-900 rounded-lg">
              <div className="text-2xl font-bold text-blue-400 mb-1">{movie.score}</div>
              <div className="text-sm text-gray-400">Overall Score</div>
            </div>
            <div className="text-center p-4 bg-gray-900 rounded-lg">
              <div className="text-2xl font-bold text-green-400 mb-1">{movie.upvotes}</div>
              <div className="text-sm text-gray-400">Upvotes</div>
            </div>
            <div className="text-center p-4 bg-gray-900 rounded-lg">
              <div className="text-2xl font-bold text-red-400 mb-1">{movie.downvotes}</div>
              <div className="text-sm text-gray-400">Downvotes</div>
            </div>
          </div>

          <div className="mt-6 text-center">
            <div className="inline-flex items-center text-gray-400 bg-gray-900 px-4 py-2 rounded-full">
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
              Added by: {movie.added_by?.name || 'Unknown'}
            </div>
          </div>
        </div>

        {/* Comments Section */}
        <div className="bg-gray-800 rounded-2xl shadow-2xl border border-gray-700 p-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-white flex items-center">
              <svg className="w-6 h-6 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
              Comments ({comments.length})
            </h2>
          </div>

          {/* Add Comment Form */}
          <form onSubmit={handleAddComment} className="mb-8">
            <div className="mb-4">
              <label htmlFor="comment" className="block text-sm font-medium text-gray-300 mb-2">
                Add your comment
              </label>
              <textarea
                id="comment"
                placeholder="Share your thoughts about this movie..."
                value={newCommentBody}
                onChange={(e) => setNewCommentBody(e.target.value)}
                rows={4}
                className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200 resize-none"
              ></textarea>
            </div>
            <button
              type="submit"
              className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-medium py-3 px-6 rounded-lg transition duration-200 transform hover:scale-105"
            >
              Post Comment
            </button>
          </form>

          {/* Comments List */}
          <div className="space-y-6">
            {comments.length === 0 ? (
              <div className="text-center py-12">
                <div className="text-6xl mb-4">💬</div>
                <h3 className="text-xl font-bold text-white mb-2">No comments yet</h3>
                <p className="text-gray-400">Be the first to share your thoughts!</p>
              </div>
            ) : (
              comments.map((comment) => (
                <div key={comment._id} className="bg-gray-900 rounded-lg p-6 border border-gray-700 hover:border-gray-600 transition duration-200">
                  {/* Comment Header */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                        <span className="text-white font-medium text-sm">
                          {comment.user_id?.name?.charAt(0).toUpperCase() || 'U'}
                        </span>
                      </div>
                      <div>
                        <div className="text-white font-medium">{comment.user_id?.name || 'Unknown User'}</div>
                        <div className="text-gray-400 text-sm">
                          {new Date(comment.createdAt).toLocaleDateString('en-US', {
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit'
                          })}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Comment Body */}
                  {editingCommentId === comment._id ? (
                    <div className="space-y-4">
                      <textarea
                        value={editingCommentBody}
                        onChange={(e) => setEditingCommentBody(e.target.value)}
                        rows={3}
                        className="w-full px-4 py-3 bg-gray-800 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                      ></textarea>
                      <div className="flex space-x-3">
                        <button
                          onClick={() => handleEditComment(comment._id)}
                          className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition duration-200"
                        >
                          Save Changes
                        </button>
                        <button
                          onClick={() => setEditingCommentId(null)}
                          className="bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded-lg transition duration-200"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div>
                      <p className="text-gray-300 leading-relaxed">{comment.body}</p>

                      {/* Edit/Delete Buttons */}
                      {(user?._id === comment?.user_id?._id || user?.role === 1) && (
                        <div className="flex space-x-3 mt-4">
                          <button
                            onClick={() => { setEditingCommentId(comment._id); setEditingCommentBody(comment.body); }}
                            className="flex items-center text-yellow-400 hover:text-yellow-300 transition duration-200 text-sm"
                          >
                            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                            </svg>
                            Edit
                          </button>
                          <button
                            onClick={() => handleDeleteComment(comment._id)}
                            className="flex items-center text-red-400 hover:text-red-300 transition duration-200 text-sm"
                          >
                            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                            Delete
                          </button>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              ))
            )}
          </div>

        </div>
      </div>
    </div>
  );
};

export default MovieDetail;
