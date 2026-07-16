const jwt = require("jsonwebtoken");
const verifyToken = (req, res, next) => {
  const authHeader = req.headers["authorization"];

  if (!authHeader) {
    return res.status(401).json({ mensaje: "no se envio ningun token" });
  }
  const token = authHeader.split(" ")[1];

  if (!token) {
    return res.status(401).json({ mensaje: "token no valido" });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded; 
    next();
  } catch (error) {
    return res.status(401).json({ mensaje: "Token invalido o expirado" });
  }
};
const isAdmin = (req, res, next) => {
  if (req.user.role !== "administrador") {
    return res
      .status(403)
      .json({ mensaje: "Acceso no permitido wey" });
  }
  next();
};

module.exports = { verifyToken, isAdmin };
