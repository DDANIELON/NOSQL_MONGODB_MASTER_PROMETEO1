const express = require('express');
const router = express.Router();
const Movie = require('../models/Movie');

// 1. Obtener todas las películas
router.get('/', async (req, res, next) => {
  try {
    const movies = await Movie.find();
    res.json(movies);
  } catch (error) {
    next(error);
  }
});

// 2. Crear una nueva película
router.post('/', async (req, res, next) => {
  try {
    const newMovie = new Movie(req.body);
    const savedMovie = await newMovie.save();
    res.status(201).json(savedMovie);
  } catch (error) {
    next(error);
  }
});

// 3. Buscar por TÍTULO
router.get('/title/:title', async (req, res, next) => {
  try {
    const movies = await Movie.find({ title: new RegExp(req.params.title, 'i') });
    res.json(movies);
  } catch (error) {
    next(error);
  }
});

// 4. Buscar por GÉNERO
router.get('/genre/:genre', async (req, res, next) => {
  try {
    const movies = await Movie.find({ genre: new RegExp(req.params.genre, 'i') });
    res.json(movies);
  } catch (error) {
    next(error);
  }
});

// 5. Buscar por AÑO
router.get('/year/:year', async (req, res, next) => {
  try {
    const movies = await Movie.find({ year: req.params.year });
    res.json(movies);
  } catch (error) {
    next(error);
  }
});


// 6. Obtener una película por ID
router.get('/:id', async (req, res, next) => {
  try {
    const movie = await Movie.findById(req.params.id);
    if (!movie) return res.status(404).json({ message: 'Película no encontrada' });
    res.json(movie);
  } catch (error) {
    next(error);
  }
});

// 7. Modificar una película
router.put('/:id', async (req, res, next) => {
  try {
    const updatedMovie = await Movie.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updatedMovie) return res.status(404).json({ message: 'Película no encontrada' });
    res.json(updatedMovie);
  } catch (error) {
    next(error);
  }
});

// 8. Eliminar una película
router.delete('/:id', async (req, res, next) => {
  try {
    const deletedMovie = await Movie.findByIdAndDelete(req.params.id);
    if (!deletedMovie) return res.status(404).json({ message: 'Película no encontrada' });
    res.json({ message: 'Película eliminada correctamente' });
  } catch (error) {
    next(error);
  }
});

module.exports = router;