// Servidor Express: recibe los datos de Angular y llama a Gemini.
import 'dotenv/config'; // carga las variables del archivo .env
import express from 'express';
import cors from 'cors';
import { validarDatos } from './validar.js';
import { generarItinerario, ErrorDestino } from './gemini.js';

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
    res.json(itinerario);
  } catch (err) {
    // Destino que no existe: es un error del usuario (400)
    if (err instanceof ErrorDestino) {
      return res.status(400).json({ error: err.message });
    }
    console.error('Error al llamar a Gemini:', err.message);
    // Se ha superado el límite de la capa gratuita
    if (err.status === 429) {
      return res.status(429).json({ error: 'Se ha superado el límite de uso de Gemini. Espera un minuto e inténtalo de nuevo.' });
    }
    // Cualquier otro fallo del servidor o de Gemini (500)
    res.status(500).json({ error: 'No se pudo generar el itinerario. Inténtalo de nuevo.' });
  }
});

// Si llega un JSON mal formado (u otro error), respondemos también en formato JSON
app.use((err, req, res, next) => {
  if (err.status === 400) {
    return res.status(400).json({ error: 'El cuerpo de la petición no es un JSON válido.' });
  }
  res.status(500).json({ error: 'Error interno del servidor.' });
});

app.listen(PUERTO, () => {
  console.log(`Servidor escuchando en http://localhost:${PUERTO}`);
});
