/** Judančių sistemos vaizdų eiga: laikas sekundėmis, padėtys – vaizdo taškais. */
export type Frame = readonly [time: number, ...values: number[]];

export type SceneLayout = {
  width: number;
  height: number;
  /** [laikas, mastelis, x, y] */
  camera: readonly Frame[];
  /** [laikas, x, y] */
  cursor: readonly Frame[];
};

const ease = (p: number) => (p < 0.5 ? 4 * p ** 3 : 1 - (-2 * p + 2) ** 3 / 2);

export function valuesAt(frames: readonly Frame[], time: number): number[] {
  const next = frames.findIndex((frame) => time < frame[0]);
  if (next === 0) return frames[0].slice(1);
  if (next < 0) return frames[frames.length - 1].slice(1);
  const from = frames[next - 1];
  const to = frames[next];
  const p = ease((time - from[0]) / (to[0] - from[0]));
  return from.slice(1).map((value, i) => value + (to[i + 1] - value) * p);
}

export const progress = (time: number, from: number, to: number) => Math.min(1, Math.max(0, (time - from) / (to - from)));
