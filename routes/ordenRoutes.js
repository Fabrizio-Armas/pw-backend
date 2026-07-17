const express = require('express');
const router = express.Router();
const OrdenController = require('../controllers/ordenController');

// Ruta para procesar la compra (checkout con delivery)
// La URL final será: /api/ordenes
router.post('/', OrdenController.crearOrden);

module.exports = router;