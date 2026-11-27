// Conexión con Gemini usando el SDK oficial @google/genai.
import { GoogleGenAI } from '@google/genai';

// El SDK lee la API key de la variable de entorno GEMINI_API_KEY (archivo .env)
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const MODELO = 'gemini-3.5-flash';

// PROMPT v1 (primera versión, muy simple)
function crearPrompt({ destino, dias, viajeros, presupuesto, intereses }) {
  return `Eres un guía de viajes. Crea un itinerario para viajar a ${destino} durante ${dias} días con ${viajeros} personas y un presupuesto de ${presupuesto} euros. Les interesa: ${intereses.join(', ')}.`;
}

export async function generarItinerario(datos) {
  const respuesta = await ai.models.generateContent({
    model: MODELO,
    contents: crearPrompt(datos),
  });
  // De momento devolvemos el texto tal cual
  return respuesta.text;
}
