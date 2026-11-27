// Servidor Express: recibe los datos de Angular y (más adelante) llama a Gemini.
import 'dotenv/config'; // carga las variables del archivo .env
import express from 'express';
import cors from 'cors';
import { validarDatos } from './validar.js';

const app = express();
const PUERTO = process.env.PORT || 3000;

// Permite que Angular (otro puerto) pueda llamar a este servidor
app.use(cors());
// Permite leer el cuerpo de las peticiones en formato JSON
app.use(express.json());

// Endpoint principal: Angular envía aquí los datos del formulario
app.post('/api/itinerario', (req, res) => {
  // 1. Validar los datos recibidos
  const error = validarDatos(req.body);
  if (error) {
    return res.status(400).json({ error });
  }

  // 2. (Pendiente) Llamar a Gemini. De momento devolvemos los datos recibidos.
  res.json({ recibido: req.body });
});

app.listen(PUERTO, () => {
  console.log(`Servidor escuchando en http://localhost:${PUERTO}`);
});
