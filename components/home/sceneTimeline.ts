/** Judančio sistemos vaizdo eiga: laikas sekundėmis, padėtys – kalendoriaus taškais. */
type Frame = readonly [time: number, ...values: number[]];

export type SceneLayout = {
  width: number;
  height: number;
  /** [laikas, mastelis, x, y] */
  camera: readonly Frame[];
  /** [laikas, x, y] */
  cursor: readonly Frame[];
  /** Kada pasirodo juosta „Priskirti vilkikui“. */
  assignFrom: number;
  /** Siunčiamos užduoties taško kelias ekrane: x, y, poslinkis x, poslinkis y. */
  signal: readonly [number, number, number, number];
};

export const duration = 19.8;
/** Kadras, rodomas, kai įrenginyje išjungtos animacijos. */
export const stillTime = 11.3;
export const stepStarts = [0, 3.6, 7.2, 11.6];

export const wideLayout: SceneLayout = {
  width: 680,
  height: 440,
  camera: [[1.4, 0.6, 0, 0], [2.6, 1, 0, 66], [3.9, 1, 0, 66], [5.2, 1, 332, 66], [7.3, 1, 332, 66], [8.4, 1.35, 753, 68], [16.4, 1.35, 753, 68], [17.6, 0.94, 332, 40]],
  cursor: [[1.7, 560, 430], [3.1, 268, 200], [3.7, 268, 200], [5.3, 912, 190], [7.1, 912, 190], [8.6, 896, 282], [9.4, 896, 282], [10.2, 930, 400]],
  assignFrom: 4.85,
  signal: [130, 225, 150, 0],
};

export const compactLayout: SceneLayout = {
  width: 320,
  height: 320,
  camera: [[1, 0.8, 0, 30], [2.2, 1, 0, 70], [3.8, 1, 0, 70], [4.7, 1, 336, 70], [5.4, 1, 336, 70], [6.1, 1, 640, 70], [7.3, 1, 640, 70], [8.4, 1.25, 757, 132], [16.4, 1.25, 757, 132], [17.6, 0.8, 560, 70]],
  cursor: [[1.4, 300, 390], [2.9, 268, 200], [3.7, 268, 200], [4.7, 640, 322], [5.4, 640, 322], [6, 912, 190], [7.1, 912, 190], [8.6, 896, 282], [9.4, 896, 282], [10.2, 910, 370]],
  assignFrom: 4.5,
  signal: [105, 60, 0, 110],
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
