// Límites compartidos de la Pirámide SENATI en los modos de edición, simulación y recorrido.
export const PYRAMID_MIN_FLOORS = 3;
export const PYRAMID_DEFAULT_FLOORS = 8;
export const PYRAMID_MAX_FLOORS = 8;

export function clampPyramidFloorCount(value, fallback = PYRAMID_DEFAULT_FLOORS) {
  const parsed = Number(value);
  const fallbackCount = Number(fallback);
  const selected = Number.isFinite(parsed) && parsed !== 0
    ? parsed
    : Number.isFinite(fallbackCount) && fallbackCount !== 0
      ? fallbackCount
      : PYRAMID_DEFAULT_FLOORS;
  return Math.round(Math.max(PYRAMID_MIN_FLOORS, Math.min(PYRAMID_MAX_FLOORS, selected)));
}
