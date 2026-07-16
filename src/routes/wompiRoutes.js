const express = require("express");
const router = express.Router();
const { generarToken, transaccionPrueba } = require("../controllers/wompiController");
const { verifyToken } = require("../middleware/auth");
router.get("/token", verifyToken, generarToken);
router.post("/test-transaction", verifyToken, transaccionPrueba);
module.exports = router;
