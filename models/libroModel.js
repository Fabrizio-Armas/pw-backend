const db = require('../config/db');

const LibroModel = {
  // Obtener todos los libros (Combina tablas para traer el nombre del vendedor)
  obtenerTodos: async () => {
    const query = `
      SELECT 
        l.id, 
        l.titulo, 
        l.autor, 
        CONCAT('S/ ', l.precio) AS precio, -- El Front-End espera recibir "S/ 45.00"
        l.imagen, 
        l.descripcion, 
        u.nombre AS vendedor -- Convertimos el ID del usuario al nombre del alumno
      FROM libros l
      LEFT JOIN usuarios u ON l.usuario_id = u.id
      ORDER BY l.creado_en DESC
    `;
    const { rows } = await db.query(query);
    return rows;
  },

  // Obtener un solo libro por su ID (para la pantalla de detalles)
  obtenerPorId: async (id) => {
    const query = `
      SELECT 
        l.id, 
        l.titulo, 
        l.autor, 
        CONCAT('S/ ', l.precio) AS precio, 
        l.imagen, 
        l.descripcion, 
        u.nombre AS vendedor
      FROM libros l
      LEFT JOIN usuarios u ON l.usuario_id = u.id
      WHERE l.id = $1
    `;
    const { rows } = await db.query(query, [id]);
    return rows[0];
  },

  // Publicar un nuevo libro
  crear: async (titulo, autor, precio, imagen, descripcion, usuario_id) => {
    const query = `
      INSERT INTO libros (titulo, autor, precio, imagen, descripcion, usuario_id)
      VALUES ($1, $2, $3, $4, $5, $6)
      RETURNING *
    `;
    // Aseguramos que el precio sea guardado como número limpio (ej. 45.00)
    const precioNumerico = parseFloat(precio.replace(/[^0-9.]/g, ''));
    
    const { rows } = await db.query(query, [titulo, autor, precioNumerico, imagen, descripcion, usuario_id]);
    return rows[0];
  }
};

module.exports = LibroModel;