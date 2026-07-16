const mongoose = require("mongoose");
const purchaseSchema = new mongoose.Schema({
  customerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  quantity: {
    type: Number,
    required: true,
  },
  purchaseDate: {
    type: Date,
    default: Date.now,
  },
  total: {
    type: Number,
    required: true,
  },
  paymentStatus: {
    type: String,
    default: "pendiente",
  },
  transactionId: {
    type: String,
    default: "",
  },
});

module.exports = mongoose.model("Purchase", purchaseSchema);
