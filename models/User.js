const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: String,
    required: true,
  },
  isVerified: {
    type: Boolean,
    default: false,
  },
  loginAttempts: {
    type: Number,
    default: 0,
  },
  timeOut: {
    type: Date,
    default: null,
  },
  role: {
    type: String,
    enum: ["cliente", "administrador"],
    default: "cliente",
  },
});

module.exports = mongoose.model("User", userSchema);
