import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import type { Movie } from '../types/movie.types';
import { getAllMovies } from '../services/movieServices';
import { upvoteMovie, downvoteMovie } from '../services/voteServices';
import type { VoteResponse } from '../types/movie.types';
import { toast } from 'react-toastify'; 
import { useSelector } from 'react-redux'; 
import type { RootState } from '../redux/store'; 
import { useNavigate } from 'react-router-dom';

const HomePage: React.FC = () => {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const { isAuthenticated } = useSelector((state: RootState) => state.auth); 
  const navigate = useNavigate(); 
  
  const fetchMovies = async () => {
    try {
      setLoading(true);
      const fetchedMovies = await getAllMovies();
      setMovies(fetchedMovies);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to fetch movies');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMovies();
  }, []);

  const handleVote = async (movieId: string, voteType: 'up' | 'down') => {
    if (!isAuthenticated) {
      toast.error('Please log in to vote.');
      navigate('/login');
      return;
    }

    try {
      let response: VoteResponse;
      if (voteType === 'up') {
        response = await upvoteMovie(movieId, voteType);
      } else {
        response = await downvoteMovie(movieId, voteType);
      }

      if (response.upvotes !== undefined && response.downvotes !== undefined && response.score !== undefined) {
        setMovies((prevMovies) =>
          prevMovies.map((movie) =>
            movie._id === movieId
              ? { ...movie, upvotes: response.upvotes, downvotes: response.downvotes, score: response.score }
              : movie
          )
        );
      }
      toast.success(response.message);
    } catch (err: any) {
      const errorMessage = err.response?.data?.message || 'Failed to record vote';
      setError(errorMessage);
      toast.error(errorMessage);
    }
  };

  useEffect(() => {
    if (error) {
      toast.error(error);
      setError(null);
    }
  }, [error]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 to-black flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <p className="text-white text-xl">Loading movies...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-black py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-white mb-4">Movie Recommendations</h1>
          <p className="text-gray-400 text-lg mb-8">Discover and vote on the best movie suggestions</p>

          <Link
            to="/suggest"
            className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold rounded-lg transition duration-200 transform hover:scale-105 shadow-lg"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
            Suggest a New Movie
          </Link>
        </div>

        {/* Movies Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {movies.map((movie) => (
            <div key={movie._id} className="bg-gray-800 rounded-xl shadow-2xl border border-gray-700 overflow-hidden hover:transform hover:scale-105 transition duration-300">
              {/* Movie Content */}
              <div className="p-6">
                <Link to={`/movie/${movie._id}`} className="block group">
                  <h2 className="text-xl font-bold text-white mb-3 group-hover:text-blue-400 transition duration-200 line-clamp-2">
                    {movie.title}
                  </h2>
                </Link>

                <p className="text-gray-300 text-sm mb-4 line-clamp-3">{movie.description}</p>

                <div className="flex items-center text-gray-400 text-xs mb-4">
                  <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                  Added by: {movie.added_by?.name || 'Unknown'}
                </div>

                {/* Score Display */}
                <div className="flex items-center justify-between mb-4 p-3 bg-gray-900 rounded-lg">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-white">{movie.score}</div>
                    <div className="text-xs text-gray-400">Score</div>
                  </div>
                  <div className="flex space-x-4">
                    <div className="text-center">
                      <div className="text-green-400 font-semibold">{movie.upvotes}</div>
                      <div className="text-xs text-gray-400">Upvotes</div>
                    </div>
                    <div className="text-center">
                      <div className="text-red-400 font-semibold">{movie.downvotes}</div>
                      <div className="text-xs text-gray-400">Downvotes</div>
                    </div>
                  </div>
                </div>

                {/* Vote Buttons */}
                <div className="flex space-x-3">
                  <button
                    onClick={() => handleVote(movie._id, 'up')}
                    className="flex-1 flex items-center justify-center py-2 px-4 bg-green-600 hover:bg-green-700 text-white font-medium rounded-lg transition duration-200 transform hover:scale-105"
                  >
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
                    </svg>
                    Upvote
                  </button>
                  <button
                    onClick={() => handleVote(movie._id, 'down')}
                    className="flex-1 flex items-center justify-center py-2 px-4 bg-red-600 hover:bg-red-700 text-white font-medium rounded-lg transition duration-200 transform hover:scale-105"
                  >
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                    Downvote
                  </button>
                </div>
              </div>

              {/* View Details Link */}
              <div className="px-6 py-4 bg-gray-900 border-t border-gray-700">
                <Link
                  to={`/movie/${movie._id}`}
                  className="flex items-center justify-center text-blue-400 hover:text-blue-300 transition duration-200 font-medium"
                >
                  View Details & Comments
                  <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {movies.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-400 text-6xl mb-4">🎬</div>
            <h3 className="text-2xl font-bold text-white mb-2">No movies yet</h3>
            <p className="text-gray-400 mb-6">Be the first to suggest a movie!</p>
            <Link
              to="/suggest"
              className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold rounded-lg transition duration-200"
            >
              Suggest First Movie
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default HomePage;
