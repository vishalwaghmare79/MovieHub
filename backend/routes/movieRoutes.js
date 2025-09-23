import express from 'express';
import { addMovieController, getMoviesController, getMovieByIdController } from '../controllers/movieController.js';
import { isAuthenticated } from '../middlewares/authMiddleware.js';

const router = express.Router();

router.get('/getMovies', getMoviesController);
router.get('/:movieId', getMovieByIdController); 
router.post('/addMovie', isAuthenticated, addMovieController);

export const movieRouter = router;
