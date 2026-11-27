// Modelos de datos (interfaces): describen la forma de los datos que
// viajan entre Angular y el servidor.

// Datos que el usuario escribe en el formulario (se envían al servidor)
export interface DatosViaje {
  destino: string;
  dias: number;
  viajeros: number;
  presupuesto: number;
  intereses: string[];
}

// Una actividad dentro de un día (mañana, tarde o noche)
export interface Actividad {
  momento: string;
  nombre: string;
  descripcion: string;
  coste: number; // coste aproximado en euros para todo el grupo
}

// Un día del viaje con sus actividades
export interface DiaViaje {
  numero: number;
  titulo: string;
  actividades: Actividad[];
}

// Reparto del presupuesto en euros
export interface Presupuesto {
  alojamiento: number;
  comida: number;
  transporte: number;
  actividades: number;
  total: number;
}

// Respuesta completa que devuelve el servidor (generada por Gemini)
export interface Itinerario {
  resumen: string;
  dias: DiaViaje[];
  presupuesto: Presupuesto;
  consejos: string[];
}
