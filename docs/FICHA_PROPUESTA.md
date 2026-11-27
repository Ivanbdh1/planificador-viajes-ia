# Ficha de propuesta — Práctica 5

**Integrantes:** Iván Bosch y Antonio Cantón

## Nombre de la App
**Planificador de Viajes IA** (nombre corto: *ViajaFácil*)

## Problema que resuelve
Organizar un viaje lleva horas: hay que buscar qué ver, repartirlo por días y
calcular si el dinero llega. La App genera en segundos un itinerario día a día
con un presupuesto aproximado, a partir de unos pocos datos.

## Usuario al que va dirigida
Jóvenes y estudiantes que quieren hacer una escapada de pocos días con un
presupuesto ajustado y que no saben por dónde empezar a planificarla.

## Campos del formulario
| Campo | Tipo | Validación |
|---|---|---|
| Destino | Texto | Obligatorio, entre 2 y 60 caracteres |
| Número de días | Número | Obligatorio, entre 1 y 10 |
| Número de viajeros | Número | Obligatorio, entre 1 y 10 |
| Presupuesto total (€) | Número | Obligatorio, entre 50 y 20.000 |
| Intereses | Casillas (cultura, gastronomía, naturaleza…) | Al menos uno |

## Ejemplo de entrada
- Destino: **Lisboa**
- Días: **3**
- Viajeros: **2**
- Presupuesto: **600 €**
- Intereses: **Cultura, Gastronomía**

## Ejemplo de salida esperada
- Un resumen del viaje en dos frases.
- Una tarjeta por día con título y actividades de **mañana, tarde y noche**
  (nombre, descripción y coste aproximado).
- Una tabla de presupuesto (alojamiento, comida, transporte, actividades y total).
- Unos cuantos consejos prácticos.

Ejemplo (resumido):
> **Día 1 — Alfama y el centro histórico**
> Mañana: Castillo de San Jorge (≈ 20 €) · Tarde: paseo en tranvía 28 (≈ 6 €) ·
> Noche: cena con fados en Alfama (≈ 50 €)

## Primera versión del prompt (v1)
```
Eres un guía de viajes. Crea un itinerario para viajar a {destino} durante
{dias} días con {viajeros} personas y un presupuesto de {presupuesto} euros.
Les interesa: {intereses}.
```
*(Es solo el punto de partida: luego lo mejoraremos con rol, restricciones y
formato de salida. La versión final está en el `README.md`.)*

## Arquitectura prevista
`Angular (formulario)` → `Express (POST /api/itinerario)` → `Gemini (SDK @google/genai)`
