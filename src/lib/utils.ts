export function cn(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(" ");
}

export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

export function lerp(start: number, end: number, factor: number): number {
  return start + (end - start) * factor;
}

export function mapRange(
  value: number,
  inMin: number,
  inMax: number,
  outMin: number,
  outMax: number
): number {
  return outMin + ((value - inMin) / (inMax - inMin)) * (outMax - outMin);
}

export const GOLD = "#C9A84C";
export const GOLD_LIGHT = "#E8C97A";
export const GOLD_DARK = "#9A7A1A";
export const OBSIDIAN = "#0A0A0A";
export const GRAPHITE = "#1A1A1A";
