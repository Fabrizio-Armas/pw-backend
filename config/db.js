const { Pool } = require('pg');
require('dotenv').config();

// Creamos un "Pool" de conexiones (un canal abierto y eficiente)
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: {
    rejectUnauthorized: false // Requerido para conexiones seguras a servidores en la nube
  }
});

// Hacemos una consulta rápida de prueba para verificar que conecte
pool.query('SELECT NOW()', (err, res) => {
  if (err) {
    console.error('❌ Error de conexión a PostgreSQL:', err.stack);
  } else {
    console.log('🐘 Conexión exitosa a PostgreSQL en la nube.');
  }
});

module.exports = pool;