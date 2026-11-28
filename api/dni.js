export default async function handler(req, res) {
  const { numero } = req.query;
  if (!numero || !/^\d{8}$/.test(numero)) {
    return res.status(400).json({ error: 'DNI inválido (debe tener 8 dígitos)' });
  }

  try {
    const response = await fetch(`https://api.apis.net.pe/v2/reniec/dni?numero=${numero}`, {
      headers: {
        Authorization: `Bearer ${process.env.DNI_API_TOKEN}`
      }
    });

    if (!response.ok) {
      return res.status(response.status).json({ error: 'No se encontró el DNI' });
    }

    const data = await response.json();
    return res.status(200).json({
      dni: numero,
      nombreCompleto: `${data.nombres} ${data.apellidoPaterno} ${data.apellidoMaterno}`.trim()
    });
  } catch (err) {
    return res.status(500).json({ error: 'Error consultando el servicio de DNI' });
  }
}
