const Purchase = require("../models/Purchase");
const crearCompra = async (req, res) => {
  try {
    const { quantity, total, paymentStatus, transactionId } = req.body;
    if (!quantity || !total) {
      return res.status(400).json({ mensaje: "cty obligatoria" });
    }
    const nuevaCompra = new Purchase({
      customerId: req.user.id,
      quantity,
      total,
      paymentStatus: paymentStatus || "pendiente",
      transactionId: transactionId || "",
    });
    await nuevaCompra.save();
    res.status(201).json({
      mensaje: "compra registrada",
      compra: nuevaCompra,
    });
  } catch (error) {
    res.status(500).json({ mensaje: "error al registrar la compra", error: error.message });
  }
};
const obtenerCompras = async (req, res) => {
  try {
    const compras = await Purchase.find().populate("customerId", "name email");
    res.status(200).json(compras);
  } catch (error) {
    res.status(500).json({ mensaje: "error obteniendo compra", error: error.message });
  }
};
const actualizarCompra = async (req, res) => {
  try {
    const compra = await Purchase.findById(req.params.id);
    if (!compra) {
      return res.status(404).json({ mensaje: "compra no encontrada" });
    }
    if (req.user.role !== "administrador" && compra.customerId.toString() !== req.user.id) {
      return res.status(403).json({ mensaje: "No tienes permiso para editar la compra" });
    }
    const { quantity, total, paymentStatus, transactionId } = req.body;
    if (quantity !== undefined) compra.quantity = quantity;
    if (total !== undefined) compra.total = total;
    if (paymentStatus !== undefined) compra.paymentStatus = paymentStatus;
    if (transactionId !== undefined) compra.transactionId = transactionId;
    await compra.save();
    res.status(200).json({ mensaje: "compra actualizada", compra });
  } catch (error) {
    res.status(500).json({ mensaje: "Error al actualizar compra", error: error.message });
  }
};
const eliminarCompra = async (req, res) => {
  try {
    const compra = await Purchase.findByIdAndDelete(req.params.id);

    if (!compra) {
      return res.status(404).json({ mensaje: "sin resultados" });
    }

    res.status(200).json({ mensaje: "eliminado" });
  } catch (error) {
    res.status(500).json({ mensaje: "Error al elmminiar la compra", error: error.message });
  }
};
module.exports = { crearCompra, obtenerCompras, actualizarCompra, eliminarCompra };