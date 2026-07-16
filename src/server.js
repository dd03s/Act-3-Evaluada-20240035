require("dotenv").config();
const express = require("express");
const conectarDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const wompiRoutes = require("./routes/wompiRoutes");
const purchaseRoutes = require("./routes/purchaseRoutes");
const app = express();
conectarDB();
app.use(express.json());
app.get("/", (req, res) => {n
  res.send("API corriendo");
});
app.use("/api/auth", authRoutes);
app.use("/api/wompi", wompiRoutes);
app.use("/api/purchases", purchaseRoutes);
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`servidor en el puerto ${PORT}`);
});
