const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const MAX_INTENTOS = 5;
const TIEMPO_BLOQUEO = 15 * 60 * 1000;
const register = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ mensaje: "Todos los campos son obligatorios" });
    }
    const existeUsuario = await User.findOne({ email });
    if (existeUsuario) {
      return res.status(400).json({ mensaje: "El correo ya esta registrado" });
    }
    const salt = await bcrypt.genSalt(10);
    const passwordHasheado = await bcrypt.hash(password, salt);

    const nuevoUsuario = new User({
      name,
      email,
      password: passwordHasheado,
      role: role === "administrador" ? "administrador" : "cliente",
    });
    await nuevoUsuario.save();

    res.status(201).json({
      mensaje: "Usuario registrado correctamente",
      usuario: {
        id: nuevoUsuario._id,
        name: nuevoUsuario.name,
        email: nuevoUsuario.email,
        role: nuevoUsuario.role,
      },
    });
  } catch (error) {
    res.status(500).json({ mensaje: "Error al registrar usuario", error: error.message });
  }
};
const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ mensaje: "Correo y contrasena son obligatorios" });
    }
    const usuario = await User.findOne({ email });
    if (!usuario) {
      return res.status(400).json({ mensaje: "Credenciales incorrectas" });
    }
    if (usuario.timeOut && usuario.timeOut > Date.now()) {
      const minutosRestantes = Math.ceil((usuario.timeOut - Date.now()) / 60000);
      return res.status(403).json({
        mensaje: `Cuenta bloqueada temporalmente. Intenta de nuevo en ${minutosRestantes} minuto(s)`,
      });
    }
    const passwordCorrecto = await bcrypt.compare(password, usuario.password);
    if (!passwordCorrecto) {
      usuario.loginAttempts += 1;
      if (usuario.loginAttempts >= MAX_INTENTOS) {
        usuario.timeOut = new Date(Date.now() + TIEMPO_BLOQUEO);
      }
      await usuario.save();
      return res.status(400).json({ mensaje: "Credenciales incorrectas" });
    }
    usuario.loginAttempts = 0;
    usuario.timeOut = null;
    await usuario.save();
    const token = jwt.sign(
      { id: usuario._id, role: usuario.role, email: usuario.email },
      process.env.JWT_SECRET,
      { expiresIn: "2h" }
    );
    res.status(200).json({
      mensaje: "Inicio de sesion exitoso",
      token,
      usuario: {
        id: usuario._id,
        name: usuario.name,
        email: usuario.email,
        role: usuario.role,
      },
    });
  } catch (error) {
    res.status(500).json({ mensaje: "Error al iniciar sesion", error: error.message });
  }
};
module.exports = { register, login };