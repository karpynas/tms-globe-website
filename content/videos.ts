/** Vaizdo įrašų parametrai. Paveikslėliai laikomi public/images/video-<id>.webp */
type VideoSettings = {
  /** Paleidimo mygtuko centras paveikslėlyje, %. */
  play?: [x: number, y: number];
  /** Grojama iki nurodytos sekundės. */
  end?: number;
};

const settings: Record<string, VideoSettings> = {
  DmivoFwXxbo: { play: [50, 50] },
  "1l_Ub_p5-mU": { play: [76, 76] },
  // Nuo ~2:59 įraše matoma tikra pašto dėžutė, todėl svetainėje rodoma tik iki tos vietos.
  ZN6ys9s9R_g: { end: 175 },
};

export const videoSettings = (id: string): VideoSettings => settings[id] ?? {};
export const videoPoster = (id: string) => `/images/video-${id}.webp`;
