const express = require('express');
const { connect } = require('./utils/db');
const movieRoutes = require('./routes/movie.routes');

connect();

const PORT = 3000;
const server = express();

// Middlewares para procesar el body en formato JSON y urlencoded (necesario para POST y PUT)
server.use(express.json());
server.use(express.urlencoded({ extended: true }));

// Uso de las rutas con el prefijo /movies
server.use('/movies', movieRoutes);

// Manejo de rutas no encontradas (404)
server.use('*', (req, res, next) => {
	const error = new Error('Ruta no encontrada');
	error.status = 404;
	return res.status(404).json(error.message);
});

// Middleware de gestión de errores general
server.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(err.status || 500).json({
    message: err.message || 'Error interno del servidor'
  });
});

server.listen(PORT, () => {
	console.log(`Server running in http://localhost:${PORT}`);
});