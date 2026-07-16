const express = require("express");
const router = express.Router();
const {
  crearCompra,
  obtenerCompras,
  actualizarCompra,
  eliminarCompra,
} = require("../controllers/purchaseController");
const { verifyToken, isAdmin } = require("../middleware/auth");
router.post("/", verifyToken, crearCompra);
router.get("/", verifyToken, isAdmin, obtenerCompras);
router.put("/:id", verifyToken, actualizarCompra);
router.delete("/:id", verifyToken, isAdmin, eliminarCompra);
module.exports = router;