"use client";

import { useT } from "@/lib/i18n/client";
import { msg } from "@/lib/i18n/msg";
import type { SceneText } from "@/content/types";
import { Icon } from "@/components/ui/Icon";
import type { IconName } from "@/components/ui/icons";
import { type PaintArgs, ScenePlayer } from "./ScenePlayer";
import { Shape } from "./Shape";
import { progress, type SceneLayout } from "./timeline";
import styles from "./systems.module.css";

const systems: { name: string; icon?: IconName }[] = [
  { name: msg("El. paštas"), icon: "mail" },
  { name: "Excel", icon: "orders" },
  { name: "TMS", icon: "planning" },
  { name: "GPS", icon: "pin" },
  { name: msg("Dokumentai") },
  { name: msg("Kuro kortelės"), icon: "purchases" },
  { name: msg("Krovinių biržos"), icon: "globe" },
  { name: msg("Apskaita"), icon: "invoices" },
];
/** Netvarkingi ryšiai tarp programų: iš kur, į kur, kiek išlenkta linija. */
const tangles = [
  [0, 1, 60], [0, 7, -70], [1, 2, 50], [1, 7, 90], [2, 3, -50], [3, 4, 70], [4, 0, 80], [4, 7, -40], [5, 1, -80], [6, 0, 50], [6, 2, -60], [5, 7, 60],
];
const problems = [msg("Skirtingi duomenys"), msg("Atskiri ritmai"), msg("Dalinis vaizdas")];
const methods = [msg("Bendra eiga"), msg("Susietos sistemos"), msg("Automatika ir AI")];
const bars = [0.42, 0.6, 0.5, 0.74, 0.66, 0.92];

type Point = readonly [x: number, y: number];
type SystemsLayout = SceneLayout & {
  /** Programų centrai: iš pradžių ir sutvarkius. */
  scattered: readonly Point[];
  ordered: readonly Point[];
  /** Kur nuo programos centro prasideda sutvarkyta linija. */
  exit: Point;
  hub: Point;
  hubRadius: number;
  /** Kur linijos pasiekia rezultatų korteles. */
  outputs: readonly Point[];
  vertical: boolean;
};
const still = { camera: [[0, 1, 0, 0]], cursor: [[0, 0, 0]] } as const;
const wide: SystemsLayout = {
  ...still,
  width: 680,
  height: 440,
  scattered: [[110, 70], [330, 120], [560, 62], [590, 210], [120, 215], [90, 370], [340, 385], [560, 350]],
  ordered: systems.map((_, i) => [88, 38 + i * 52] as const),
  exit: [70, 0],
  hub: [304, 172],
  hubRadius: 54,
  outputs: [[432, 88], [432, 220], [432, 352]],
  vertical: false,
};
const compact: SystemsLayout = {
  ...still,
  width: 320,
  height: 320,
  scattered: [[50, 42], [160, 62], [268, 38], [276, 142], [52, 150], [56, 262], [166, 280], [270, 250]],
  ordered: systems.map((_, i) => [43 + (i % 4) * 78, 28 + Math.floor(i / 4) * 48] as const),
  exit: [0, 20],
  hub: [160, 152],
  hubRadius: 28,
  outputs: [[57, 214], [160, 214], [263, 214]],
  vertical: true,
};

const timing = { duration: 19, stillTime: 17, stepStarts: [0, 4.6, 8.6, 12.6] };

const smooth = (p: number) => p * p * (3 - 2 * p);
const mix = (a: number, b: number, p: number) => a + (b - a) * p;

/** Lygi linija tarp dviejų taškų ir vieta joje, kai p – nuo 0 iki 1. */
function curve([x1, y1]: Point, [x2, y2]: Point, vertical: boolean) {
  const a: Point = vertical ? [x1, mix(y1, y2, 0.5)] : [mix(x1, x2, 0.5), y1];
  const b: Point = vertical ? [x2, mix(y1, y2, 0.5)] : [mix(x1, x2, 0.5), y2];
  return {
    d: `M${x1} ${y1}C${a[0]} ${a[1]} ${b[0]} ${b[1]} ${x2} ${y2}`,
    at: (p: number) =>
      [0, 1].map((i) => {
        const [from, to] = [[x1, y1], [x2, y2]];
        return (1 - p) ** 3 * from[i] + 3 * (1 - p) ** 2 * p * a[i] + 3 * (1 - p) * p * p * b[i] + p ** 3 * to[i];
      }),
  };
}

function paint({ parts, time, layout, show }: PaintArgs<SystemsLayout>) {
  const places = systems.map((_, i) => {
    const p = smooth(progress(time, 4.6 + i * 0.12, 6 + i * 0.12));
    const drift = 1 - p;
    const x = mix(layout.scattered[i][0], layout.ordered[i][0], p) + Math.sin(time * 0.9 + i * 1.7) * 5 * drift;
    const y = mix(layout.scattered[i][1], layout.ordered[i][1], p) + Math.cos(time * 0.8 + i * 2.3) * 5 * drift;
    const tilt = (i % 2 ? 4 : -4) * drift;
    parts[`system${i}`].style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%) rotate(${tilt}deg)`;
    show(`system${i}`, time > 0.1 + i * 0.12);
    return [x, y] as const;
  });

  // Netvarka: susipynę ryšiai ir jais klaidžiojantys duomenys.
  tangles.forEach(([from, to, bend], i) => {
    const [x1, y1] = places[from];
    const [x2, y2] = places[to];
    const middle = [(x1 + x2) / 2 + bend * 0.5, (y1 + y2) / 2 - bend * 0.5];
    parts[`tangle${i}`].setAttribute("d", `M${x1} ${y1}Q${middle[0]} ${middle[1]} ${x2} ${y2}`);
    parts[`tangle${i}`].style.strokeDashoffset = String(-time * 14);
  });
  show("tangles", time > 0.9 && time < 4.7);
  problems.forEach((_, i) => show(`problem${i}`, time > 1.6 + i * 0.6 && time < 4.6));

  // Tvarka: kiekviena programa turi vieną ryšį su bendra darbo eiga.
  show("hub", time > 5.6);
  systems.forEach((_, i) => {
    const start: Point = [layout.ordered[i][0] + layout.exit[0], layout.ordered[i][1] + layout.exit[1]];
    const end: Point = layout.vertical ? [layout.hub[0], layout.hub[1] - layout.hubRadius] : [layout.hub[0] - layout.hubRadius, layout.hub[1]];
    const line = curve(start, end, layout.vertical);
    parts[`line${i}`].setAttribute("d", line.d);
    parts[`line${i}`].style.strokeDashoffset = String(1 - smooth(progress(time, 6.4 + i * 0.1, 7.4 + i * 0.1)));
    const [x, y] = line.at((time * 0.45 + i * 0.37) % 1);
    parts[`dot${i}`].setAttribute("transform", `translate(${x} ${y})`);
    show(`dot${i}`, time > 8.4);
  });
  methods.forEach((_, i) => show(`method${i}`, time > 7 + i * 1.4));

  // Rezultatas: aiškūs duomenys ir sprendimai.
  layout.outputs.forEach((point, i) => {
    const start: Point = layout.vertical ? [layout.hub[0], layout.hub[1] + layout.hubRadius] : [layout.hub[0] + layout.hubRadius, layout.hub[1]];
    const line = curve(start, point, layout.vertical);
    const from = 12.4 + i * 0.9;
    parts[`out${i}`].setAttribute("d", line.d);
    parts[`out${i}`].style.strokeDashoffset = String(1 - smooth(progress(time, from, from + 0.6)));
    const [x, y] = line.at((time * 0.5 + i * 0.3) % 1);
    parts[`outDot${i}`].setAttribute("transform", `translate(${x} ${y})`);
    show(`outDot${i}`, time > from + 0.7);
    show(`card${i}`, time > from + 0.4);
  });
  bars.forEach((height, i) => {
    parts[`bar${i}`].style.transform = `scaleY(${height * smooth(progress(time, 13 + i * 0.1, 13.8 + i * 0.1))})`;
  });
  show("done0", time > 15.2);
  show("done1", time > 15.8);
  return { cursor: false, pressed: false };
}

/** Padrikos programos → bendra darbo eiga → aiškūs duomenys ir sprendimai. */
export function SystemsScene({ scene }: { scene: SceneText }) {
  const t = useT();
  return (
    <ScenePlayer scene={scene} timing={timing} wide={wide} compact={compact} paint={paint}>
      <div className={styles.world} data-part="world">
        <svg className={styles.lines} aria-hidden="true">
          <g className={styles.tangles} data-part="tangles">
            {tangles.map((_, i) => <path key={i} data-part={`tangle${i}`} />)}
          </g>
          {systems.map((system, i) => <path key={system.name} pathLength="1" data-part={`line${i}`} />)}
          {[0, 1, 2].map((i) => <path key={i} className={styles.out} pathLength="1" data-part={`out${i}`} />)}
          {systems.map((system, i) => <circle key={system.name} r="3" data-part={`dot${i}`} />)}
          {[0, 1, 2].map((i) => <circle key={i} className={styles.outDot} r="3.500" data-part={`outDot${i}`} />)}
        </svg>
        {systems.map((system, i) => (
          <div key={system.name} className={styles.system} data-part={`system${i}`}>
            {system.icon ? <Icon name={system.icon} size={18} /> : <Shape name="file" size={17} />}
            {t(system.name)}
          </div>
        ))}
        {problems.map((problem, i) => <p key={problem} className={styles.problem} data-index={i} data-part={`problem${i}`}>{t(problem)}</p>)}
        <div className={styles.hub} data-part="hub">
          <Icon name="integrations" size={34} />
        </div>
        <div className={styles.methods}>
          {methods.map((method, i) => <p key={method} data-part={`method${i}`}><Shape name="check" size={11} />{t(method)}</p>)}
        </div>
        <div className={styles.cards}>
          <div data-part="card0">
            <strong>{t("Aiškūs duomenys")}</strong>
            <div className={styles.bars}>{bars.map((_, i) => <i key={i} data-part={`bar${i}`} />)}</div>
          </div>
          <div data-part="card1">
            <strong>{t("Laiku pastebėta")}</strong>
            <p data-level="late">{t("Vėluoja reisas")}</p>
            <p data-level="missing">{t("Trūksta CMR")}</p>
          </div>
          <div data-part="card2">
            <strong>{t("Pagrįsti sprendimai")}</strong>
            <p data-part="done0"><Shape name="check" size={12} />{t("Reisas perplanuotas")}</p>
            <p data-part="done1"><Shape name="check" size={12} />{t("Klientas informuotas")}</p>
          </div>
        </div>
      </div>
    </ScenePlayer>
  );
}
