const axios = require("axios");
const WOMPI_BASE_URL = "https://sandbox.wompi.co/v1";
const generarToken = async (req, res) => {
  try {
    const publicKey = process.env.WOMPI_PUBLIC_KEY;

    const respuesta = await axios.get(`${WOMPI_BASE_URL}/merchants/${publicKey}`);

    const acceptanceToken = respuesta.data.data.presigned_acceptance.acceptance_token;

    res.status(200).json({
      mensaje: "token generado",
      acceptancToken,
    });
  } catch (error) {
    res.status(500).json({
      mensaje: "error generando el token ",
      error: error.message,
    });
  }
};
const transaccionPrueba = async (req, res) => {
  try {
    const { acceptanceToken, cardToken, customerEmail } = req.body;

    if (!acceptanceToken || !cardToken || !customerEmail) {
      return res.status(400).json({
        mensaje: "Se requiere aceptanceToken, cardtoken y customermail",
      });
    }
    const montoEnCentavos = 750;
    const respuesta = await axios.post(
      `${WOMPI_BASE_URL}/transactions`,
      {
        amount_in_cents: montoEnCentavos,
        currency: "COP",
        customer_email: customerEmail,
        payment_method: {
          type: "CARD",
          token: cardToken,
          installments: 1,
        },
        reference: "prueba-" + Date.now(),
        acceptance_token: acceptanceToken,
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.WOMPI_PRIVATE_KEY}`,
        },
      }
    );
    res.status(200).json({
      mensaje: "transaccion realizada",
      transaccion: respuesta.data.data,
    });
  } catch (error) {
    res.status(500).json({
      mensaje: "error ",
      error: error.response ? error.response.data : error.message,
    });
  }
};

module.exports = { generarToken, transaccionPrueba };
