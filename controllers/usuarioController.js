const UsuarioModel = require('../models/usuarioModel');

const UsuarioController = {
  // 1. REGISTRO DE NUEVO ALUMNO
  registrar: async (req, res) => {
    try {
      const { nombre, correo, password } = req.body;

      // Validación 1: Que no vengan campos vacíos
      if (!nombre || !correo || !password) {
        return res.status(400).json({ error: "Todos los campos son obligatorios." });
      }

      // Validación 2: Filtro estricto de correo Ulima (8 números + @aloe.ulima.edu.pe)
      const regexCorreoUlima = /^[0-9]{8}@aloe\.ulima\.edu\.pe$/;
      if (!regexCorreoUlima.test(correo)) {
        return res.status(400).json({ 
          error: "Acceso denegado. Debes usar tu correo institucional de la Universidad de Lima (ej. 20260001@aloe.ulima.edu.pe)." 
        });
      }

      // Validación 3: Verificar si el correo ya está registrado
      const usuarioExistente = await UsuarioModel.buscarPorCorreo(correo);
      if (usuarioExistente) {
        return res.status(400).json({ error: "Este correo ya está registrado en BookPoint." });
      }

      // Guardar en la base de datos
      const nuevoUsuario = await UsuarioModel.crear(nombre, correo, password);

      res.status(201).json({
        mensaje: "¡Registro exitoso en BookPoint! Bienvenido.",
        usuario: nuevoUsuario
      });

    } catch (error) {
      console.error("Error en registro:", error);
      res.status(500).json({ error: "Error interno del servidor al registrar usuario." });
    }
  },

  // 2. INICIO DE SESIÓN (LOGIN)
  login: async (req, res) => {
    try {
      const { correo, password } = req.body;

      if (!correo || !password) {
        return res.status(400).json({ error: "Correo y contraseña son requeridos." });
      }

      // Buscar usuario
      const usuario = await UsuarioModel.buscarPorCorreo(correo);
      if (!usuario) {
        return res.status(400).json({ error: "El correo no está registrado." });
      }

      // Verificar contraseña (en texto plano tal como guardamos los datos semilla)
      if (usuario.password !== password) {
        return res.status(400).json({ error: "Contraseña incorrecta." });
      }

      // Si todo coincide, devolvemos los datos del usuario (menos el password)
      res.status(200).json({
        mensaje: `¡Bienvenido de vuelta, ${usuario.nombre}!`,
        usuario: {
          id: usuario.id,
          nombre: usuario.nombre,
          correo: usuario.correo
        }
      });

    } catch (error) {
      console.error("Error en login:", error);
      res.status(500).json({ error: "Error interno del servidor al iniciar sesión." });
    }
  }
};

module.exports = UsuarioController;