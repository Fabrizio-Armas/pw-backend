const express = require('express');
const router = express.Router();
const LibroController = require('../controllers/libroController');

// Rutas para gestionar libros
// La URL final será: /api/libros
router.get('/', LibroController.obtenerTodos);       // Obtener todos los libros
router.get('/:id', LibroController.obtenerPorId);   // Obtener detalle de un libro
router.post('/', LibroController.publicar);         // Publicar un libro nuevo

module.exports = router;