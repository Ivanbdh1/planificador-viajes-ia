// Validación de los datos que llegan desde Angular.
// Devuelve un texto con el error, o null si todo está correcto.

// Intereses permitidos (los mismos que las casillas del formulario)
export const INTERESES_VALIDOS = [
  'Cultura',
  'Gastronomía',
  'Naturaleza',
  'Playa',
  'Ocio nocturno',
  'Deporte',
  'Compras',
];

export function validarDatos(datos) {
  // Si no llega ningún cuerpo en la petición
  if (!datos || typeof datos !== 'object') {
    return 'No se han recibido datos.';
  }

  const { destino, dias, viajeros, presupuesto, intereses } = datos;

  // Destino: texto de entre 2 y 60 caracteres
  if (typeof destino !== 'string' || destino.trim().length < 2 || destino.trim().length > 60) {
    return 'El destino debe tener entre 2 y 60 caracteres.';
  }

  // Días: número entero entre 1 y 10
  if (!Number.isInteger(dias) || dias < 1 || dias > 10) {
    return 'El número de días debe ser un entero entre 1 y 10.';
  }

  // Viajeros: número entero entre 1 y 10
  if (!Number.isInteger(viajeros) || viajeros < 1 || viajeros > 10) {
    return 'El número de viajeros debe ser un entero entre 1 y 10.';
  }

  // Presupuesto: número entre 50 y 20000
  if (typeof presupuesto !== 'number' || presupuesto < 50 || presupuesto > 20000) {
    return 'El presupuesto debe estar entre 50 y 20.000 euros.';
  }

  // Intereses: lista con al menos uno, y todos de la lista permitida
  if (!Array.isArray(intereses) || intereses.length === 0) {
    return 'Elige al menos un interés.';
  }
  for (const interes of intereses) {
    if (!INTERESES_VALIDOS.includes(interes)) {
      return `El interés "${interes}" no es válido.`;
    }
  }

  return null;
}
