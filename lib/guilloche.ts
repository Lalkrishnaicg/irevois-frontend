/** Geometry for the rosette. Coordinates are rounded so server and browser markup always match. */
const TAU = Math.PI * 2;
const point = (r: number, a: number) => `${(r * Math.sin(a)).toFixed(2)} ${(-r * Math.cos(a)).toFixed(2)}`;

type Ribbon = { outer: number; inner: number; folds: number; width: number; offset?: number };

/**
 * A ribbon zigzagging between two radii. Each leg is its own translucent shape,
 * so neighbouring legs darken where they overlap at the folds.
 */
export function ribbonLegs({ outer, inner, folds, width, offset = 0 }: Ribbon): string[] {
  const legs = folds * 2;
  const step = TAU / legs;
  const mid = (outer + inner) / 2;
  const half = width / 2 / mid;
  const SAMPLES = 10;

  return Array.from({ length: legs }, (_, i) => {
    const from = (i + offset * 2) * step;
    const left: string[] = [];
    const right: string[] = [];
    for (let s = 0; s <= SAMPLES; s++) {
      const t = s / SAMPLES;
      const swing = Math.cos((i + t) * Math.PI);
      const r = mid + ((outer - inner) / 2) * swing;
      const a = from + t * step;
      left.push(point(r, a - half));
      right.unshift(point(r, a + half));
    }
    return `M${left.join('L')}L${right.join('L')}Z`;
  });
}

export function waveRing({ outer, inner, waves }: { outer: number; inner: number; waves: number }): string {
  const samples = waves * 12;
  const points = Array.from({ length: samples }, (_, i) => {
    const a = (i / samples) * TAU;
    return point((outer + inner) / 2 + ((outer - inner) / 2) * Math.cos(a * waves), a);
  });
  return `M${points.join('L')}Z`;
}
