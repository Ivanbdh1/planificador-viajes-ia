// Servidor Express: recibe los datos de Angular y llama a Gemini.
import 'dotenv/config'; // carga las variables del archivo .env
import express from 'express';
import cors from 'cors';
import { validarDatos } from './validar.js';
import { generarItinerario } from './gemini.js';

const app = express();
const PUERTO = process.env.PORT || 3000;

// Permite que Angular (otro puerto) pueda llamar a este servidor
app.use(cors());
// Permite leer el cuerpo de las peticiones en formato JSON
app.use(express.json());

// Endpoint principal: Angular envía aquí los datos del formulario
app.post('/api/itinerario', async (req, res) => {
  // 1. Validar los datos recibidos
  const error = validarDatos(req.body);
  if (error) {
    return res.status(400).json({ error });
  }

  // 2. Llamar a Gemini y devolver el resultado
  try {
    const itinerario = await generarItinerario(req.body);
    res.json({ itinerario });
  } catch (err) {
    console.error('Error al llamar a Gemini:', err.message);
    res.status(500).json({ error: 'No se pudo generar el itinerario. Inténtalo de nuevo.' });
  }
});

app.listen(PUERTO, () => {
  console.log(`Servidor escuchando en http://localhost:${PUERTO}`);
});
