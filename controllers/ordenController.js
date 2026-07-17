const OrdenModel = require('../models/ordenModel');

const OrdenController = {
  // CREAR CHECKOUT DE COMPRA (DELIVERY)
  crearOrden: async (req, res) => {
    try {
      const { usuario_id, total, direccion_entrega, libros_comprados } = req.body;

      // Validaciones básicas
      if (!usuario_id || !total || !direccion_entrega || !libros_comprados) {
        return res.status(400).json({ error: "Faltan datos obligatorios para procesar la compra." });
      }

      if (!Array.isArray(libros_comprados) || libros_comprados.length === 0) {
        return res.status(400).json({ error: "El carrito de compras no puede estar vacío." });
      }

      // Guardar orden en base de datos
      const nuevaOrden = await OrdenModel.crear(usuario_id, total, direccion_entrega, libros_comprados);

      res.status(201).json({
        mensaje: "¡Compra realizada con éxito! Un repartidor llevará tus libros a la dirección indicada.",
        orden: nuevaOrden
      });

    } catch (error) {
      console.error("Error al procesar la orden:", error);
      res.status(500).json({ error: "Error interno del servidor al procesar la compra." });
    }
  }
};

module.exports = OrdenController;