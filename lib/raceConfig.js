/**
 * Fechas del evento (abril 2026).
 * Kit: sábado 18 · Carrera: domingo 19.
 */

/** Inicio simbólico de la carrera (hora local del navegador) — 7:00 del domingo 19 abr 2026 */
export function getRaceStartDate() {
  return new Date(2026, 3, 19, 7, 0, 0);
}

export const KIT_PICKUP = {
  weekday: "Sábado",
  day: 18,
  month: "abril",
  year: 2026,
  timeRange: "10:00 – 18:00 hrs",
  place: "Explanada del Parque Central (módulo de acreditación)",
};

export const RACE_DAY = {
  weekday: "Domingo",
  day: 19,
  month: "abril",
  year: 2026,
  startTime: "7:00 hrs",
  label: "Salida 10K / 5K",
};

export function formatKitPickupLine() {
  const k = KIT_PICKUP;
  return `${k.weekday} ${k.day} de ${k.month} de ${k.year}`;
}

export function formatRaceLine() {
  const r = RACE_DAY;
  return `${r.weekday} ${r.day} de ${r.month} de ${r.year}`;
}
