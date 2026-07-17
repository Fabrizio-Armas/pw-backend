const express = require('express');
const cors = require('cors');
require('dotenv').config();

// === IMPORTAR CONEXIÓN A BASE DE DATOS ===
const db = require('./config/db');

const app = express();

// === MIDDLEWARES ===
app.use(cors());
app.use(express.json()); // Permite leer el cuerpo JSON enviado en los POST

// === IMPORTAR RUTAS ===
const usuarioRoutes = require('./routes/usuarioRoutes');
const libroRoutes = require('./routes/libroRoutes');
const ordenRoutes = require('./routes/ordenRoutes');

// === CONFIGURAR ENDPOINTS ===
app.use('/api/auth', usuarioRoutes);
app.use('/api/libros', libroRoutes);
app.use('/api/ordenes', ordenRoutes);

// === RUTA DE BIENVENIDA (Prueba rápida) ===
app.get('/', (req, res) => {
  res.send('¡Hola! La API de BookPoint con PostgreSQL está funcionando y lista para React 🚀');
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});