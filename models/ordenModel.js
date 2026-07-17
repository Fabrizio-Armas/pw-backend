const db = require('../config/db');

const OrdenModel = {
  // Guardar un checkout en la base de datos
  crear: async (usuario_id, total, direccion_entrega, libros_comprados) => {
    const query = `
      INSERT INTO ordenes (usuario_id, total, direccion_entrega, libros_comprados)
      VALUES ($1, $2, $3, $4)
      RETURNING *
    `;
    
    // Serializamos el arreglo de libros a JSON string para guardarlo en la columna JSONB de PostgreSQL
    const librosJSON = JSON.stringify(libros_comprados);
    
    const { rows } = await db.query(query, [usuario_id, total, direccion_entrega, librosJSON]);
    return rows[0];
  },

  // Opcional: Obtener historial de compras de un alumno
  obtenerPorUsuario: async (usuario_id) => {
    const query = 'SELECT * FROM ordenes WHERE usuario_id = $1 ORDER BY fecha DESC';
    const { rows } = await db.query(query, [usuario_id]);
    return rows;
  }
};

module.exports = OrdenModel;