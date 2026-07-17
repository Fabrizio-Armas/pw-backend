const express = require('express');
const router = express.Router();
const UsuarioController = require('../controllers/usuarioController');

// Rutas de autenticación de BookPoint
// La URL final será: /api/auth/register y /api/auth/login
router.post('/register', UsuarioController.registrar);
router.post('/login', UsuarioController.login);

module.exports = router;