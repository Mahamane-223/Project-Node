import prisma from '../models/prisma.js';

const getAllMovies = async () => {
    const moviesList = await prisma.movie.findMany();
    const moviesCount = await prisma.movie.count();
    return {
        data: moviesList,
        total: moviesCount,
    };
};

const getMovieById = async (id) => {
  const movie = await prisma.movie.findUnique({ where: { id } });
  if (!movie) {
    const error = new Error("Movie not found");
    error.status = 404;
    throw error;
  }
  return movie;
};


const createMovie = async (movieData) => {
    const createdMovie = await prisma.movie.create({
        data: movieData
    });
    return {
        data: createdMovie
    };
};

const updateMovie = async (id, data) => {
  const movie = await prisma.movie.findUnique({ where: { id } });
  if (!movie) {
    const error = new Error("Movie not found");
    error.status = 404;
    throw error;
  }
  const updatedMovie = await prisma.movie.update({
    where: { id },
    data
  });
  return updatedMovie;
};


const deleteMovie = async (id) => {
  const movie = await prisma.movie.findUnique({ where: { id } });
  if (!movie) {
    const error = new Error("Movie not found");
    error.status = 404;
    throw error;
  }
  await prisma.movie.delete({ where: { id } });
  return { message: "Movie deleted successfully" };
};

const searchMovie = async ({ title, genre }) => {
  const movies = await prisma.movie.findMany({
    where: {
      AND: [
        title ? { title: { contains: title, mode: 'insensitive' } } : {},
        genre ? { genre: { contains: genre, mode: 'insensitive' } } : {},
      ]
    }
  });
  return movies;
};


export {
    getAllMovies,
    getMovieById,
    createMovie,
    updateMovie,
    deleteMovie,
    searchMovie
}
