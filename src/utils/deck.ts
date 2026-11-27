export const MIN_FONT_LEVEL = -1;
export const MAX_FONT_LEVEL = 2;

const FONT_SCALES = [0.92, 1, 1.05, 1.12] as const;

/** Maps the projector text level (-1..2) to the CSS custom property scale. */
export function fontScaleFor(level: number): number {
  const clamped = Math.min(Math.max(level, MIN_FONT_LEVEL), MAX_FONT_LEVEL);
  return FONT_SCALES[clamped - MIN_FONT_LEVEL] ?? 1;
}

/** Human readable percentage shown next to the projector text controls. */
export function fontPercentFor(level: number): number {
  return Math.round(fontScaleFor(level) * 100);
}
