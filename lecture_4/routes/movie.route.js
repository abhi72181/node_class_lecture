const express = require('express');
const fs = require('fs');
const movieRouter = express.Router();

const { getAllMovies,createMovies,getMoviesByYear,updateMovie } = require('../controllers/movie.controller.js');

movieRouter.get('/', getAllMovies);

movieRouter.post('/create', createMovies)

movieRouter.get('/:year', getMoviesByYear)

movieRouter.put('/:id', updateMovie)

module.exports=movieRouter;