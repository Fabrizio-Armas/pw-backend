const db = require('../config/db');

const UsuarioModel = {
  // Buscar un usuario por su correo electrónico (U. de Lima)
  buscarPorCorreo: async (correo) => {
    const query = 'SELECT * FROM usuarios WHERE correo = $1';
    const { rows } = await db.query(query, [correo]);
    return rows[0]; // Retorna el usuario encontrado o undefined
  },

  // Registrar un nuevo alumno en la base de datos
  crear: async (nombre, correo, password) => {
    const query = `
      INSERT INTO usuarios (nombre, correo, password) 
      VALUES ($1, $2, $3) 
      RETURNING id, nombre, correo
    `;
    const { rows } = await db.query(query, [nombre, correo, password]);
    return rows[0]; // Retorna los datos del usuario creado (sin la contraseña por seguridad)
  }
};

module.exports = UsuarioModel;