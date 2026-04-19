import * as movieService from '../services/movieServices.js';

const getAllMovies = async (req, res, next) => {
  try {
    const result = await movieService.getAllMovies();
    res.json(result);
  } catch (error) {
    next(error);
  }
};

const getMovieById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const result = await movieService.getMovieById(id);
    res.json(result);
  } catch (error) {
    next(error);
  }
};


const createMovie = async (req, res, next) => {
    try {
        const movieData = req.body;
        if (!movieData.title || !movieData.genre || !movieData.releaseYear || !movieData.director || !movieData.description) {
            return res.status(400).json({ message: 'Title, genre, release year, director and description are required' });
        }
        const createdMovie = await movieService.createMovie(movieData);
        res.status(201).json(createdMovie);
    } catch (error) {
        next(error);
    }
};

const updateMovie = async (req, res, next) => {
  try {
    const { id } = req.params;
    const data = req.body;
    const result = await movieService.updateMovie(id, data);
    res.json(result);
  } catch (error) {
    next(error);
  }
};


const deleteMovie = async (req, res, next) => {
  try {
    const { id } = req.params;
    const result = await movieService.deleteMovie(id);
    res.json(result);
  } catch (error) {
    next(error);
  }
};

const searchMovie = async (req, res, next) => {
  try {
    const { title, genre } = req.query; // 👈 query params pas body
    const result = await movieService.searchMovies({ title, genre });
    res.json(result);
  } catch (error) {
    next(error);
  }
};


export {
    getAllMovies,
    getMovieById,
    createMovie,
    updateMovie,
    deleteMovie,
    searchMovie
};