const LibroModel = require('../models/libroModel');

const LibroController = {
  // 1. OBTENER TODOS LOS LIBROS
  obtenerTodos: async (req, res) => {
    try {
      const libros = await LibroModel.obtenerTodos();
      res.status(200).json(libros);
    } catch (error) {
      console.error("Error al obtener libros:", error);
      res.status(500).json({ error: "Error al cargar la lista de libros." });
    }
  },

  // 2. OBTENER LIBRO POR ID
  obtenerPorId: async (req, res) => {
    try {
      const { id } = req.params;
      const libro = await LibroModel.obtenerPorId(id);

      if (!libro) {
        return res.status(404).json({ error: "Libro no encontrado." });
      }

      res.status(200).json(libro);
    } catch (error) {
      console.error("Error al obtener detalle del libro:", error);
      res.status(500).json({ error: "Error al cargar los detalles del libro." });
    }
  },

  // 3. PUBLICAR UN NUEVO LIBRO
  publicar: async (req, res) => {
    try {
      const { titulo, autor, precio, imagen, descripcion, usuario_id } = req.body;

      if (!titulo || !autor || !precio || !usuario_id) {
        return res.status(400).json({ error: "Título, autor, precio y vendedor son obligatorios." });
      }

      const nuevoLibro = await LibroModel.crear(titulo, autor, precio, imagen, descripcion, usuario_id);
      
      res.status(201).json({
        mensaje: "¡Libro publicado con éxito!",
        libro: nuevoLibro
      });

    } catch (error) {
      console.error("Error al publicar libro:", error);
      res.status(500).json({ error: "Error interno del servidor al publicar el libro." });
    }
  }
};

module.exports = LibroController;