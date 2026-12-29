"use client";

import type { SceneText } from "@/content/types";
import styles from "./order.module.css";
import { type PaintArgs, ScenePlayer } from "./ScenePlayer";
import { Shape } from "./Shape";
import { progress, type SceneLayout } from "./timeline";
import ui from "./ui.module.css";

/* Laukai ir eiga – kaip sistemos užsakymo formoje, klientas ir adresai demonstraciniai.
   Maršrutas, atstumas ir kelių mokesčiai – iš to paties sistemos ekrano kaip užsakymų valdymo puslapyje. */
const clients = ["Demo Handel GmbH", "Demo Logistik BV"];
const trailers = ["Tentinė", "Šaldytuvas"];
const stops = [
  { title: "Pasikrovimas", search: "Utrecht", address: "Industrieweg 12, 3542 Utrecht, Nyderlandai", date: "2027-01-14" },
  { title: "Išsikrovimas", search: "Hannover", address: "Hafenstraße 8, 30419 Hannover, Vokietija", date: "2027-01-15" },
];
const route =
  "M215 163L228 168L236 166L268 166L275 168L300 172L313 178L319 180L350 176L362 179L379 194L388 198L398 205L412 220L424 223L454 235L464 244L481 255L486 264L496 271L500 275L517 307L522 312L531 312L542 308L557 308L603 296L634 303L645 302L663 297L670 297L701 288L709 282L718 269L722 258L722 251L724 248L746 239L760 231L768 230L810 212L816 202L828 192L833 182L838 166L848 156L853 146L863 141L868 128L871 125L897 122L935 121L944 117L955 107L973 81L988 67L1004 63L1015 65";

const timing = { duration: 24.6, stillTime: 22, stepStarts: [0, 7.2, 13, 17.8] };

const wide: SceneLayout = {
  width: 860,
  height: 420,
  camera: [[0.9, 0.812, 0, 0], [2, 1.2, 0, 46], [7.2, 1.2, 0, 46], [8, 1.25, 0, 308], [13, 1.25, 0, 308], [13.8, 1.25, 372, 308]],
  cursor: [[1.3, 420, 330], [2.2, 230, 119], [3.2, 230, 119], [3.6, 240, 160], [3.8, 240, 160], [4.2, 300, 202], [4.5, 300, 202], [5, 230, 267], [5.2, 230, 267], [5.5, 260, 309], [5.8, 260, 309], [6.2, 590, 267], [7.2, 590, 267], [8.2, 240, 394], [9.3, 240, 394], [9.6, 368, 476], [9.8, 368, 476], [10.2, 460, 394], [10.5, 460, 394], [10.9, 240, 498], [12, 240, 498], [12.3, 368, 580], [12.5, 368, 580], [12.8, 460, 498], [13.1, 460, 498], [14, 860, 345], [14.4, 860, 345], [15.2, 990, 610]],
};

const compact: SceneLayout = {
  width: 320,
  height: 320,
  camera: [[0.9, 0.5, 0, 0], [2, 0.8, 0, 50], [5.6, 0.8, 0, 50], [6.2, 0.8, 310, 50], [7.2, 0.8, 310, 50], [8, 0.7, 54, 312], [13, 0.7, 54, 312], [13.8, 0.94, 696, 316]],
  cursor: wide.cursor,
};

const clicks = [2.3, 3.7, 4.4, 5.1, 5.75, 6.3, 8.3, 9.75, 10.35, 11, 12.45, 12.95, 14.3];
const typed = (text: string, time: number, from: number, to: number) =>
  text.slice(0, Math.max(0, Math.round(((time - from) / (to - from)) * text.length)));

function paint({ parts, time, show }: PaintArgs<SceneLayout>) {
  const within = (from: number, to: number) => time > from && time < to;
  const fill = (part: string, value: string, from: number, empty = "Pasirinkti") => {
    parts[part].textContent = time > from ? value : empty;
    parts[part].toggleAttribute("data-value", time > from);
  };

  parts.number.textContent = typed("KL-7301", time, 2.4, 3.1);
  show("numberField", within(2.3, 3.4));
  show("clients", within(3.7, 4.5));
  show("client0", within(4.1, 4.5));
  fill("client", clients[0], 4.45);
  show("trailers", within(5.1, 5.85));
  show("trailer0", within(5.45, 5.85));
  fill("trailer", trailers[0], 5.8);
  parts.weight.textContent = typed("24.0", time, 6.4, 6.8);
  show("weightField", within(6.3, 7.4));

  stops.forEach((stop, i) => {
    const start = i ? 11 : 8.3;
    const chosen = i ? 12.5 : 9.8;
    show(`menu${i}`, within(start, chosen));
    parts[`search${i}`].textContent = typed(stop.search, time, start + 0.25, start + 0.8);
    show(`found${i}`, time > start + 0.9);
    show(`option${i}`, within(chosen - 0.25, chosen));
    fill(`address${i}`, stop.address, chosen);
    fill(`date${i}`, stop.date, i ? 13 : 10.4, "");
  });

  show("map", time > 14.35);
  parts.mapLink.textContent = time > 14.35 ? "Slėpti žemėlapį" : "Rodyti žemėlapį";
  const drawn = progress(time, 14.8, 16.2);
  parts.path.style.strokeDashoffset = `${1 - drawn}`;
  parts.path.style.opacity = drawn > 0 ? "1" : "0";
  show("distance", time > 16.2);

  const trip = time > 17.8;
  show("wash", trip);
  show("trip", trip);
  show("total", time > 18.7);
  show("country0", time > 19.2);
  show("country1", time > 19.5);
  show("tolls", time > 20);

  return {
    cursor: within(1.4, 15.3),
    pressed: clicks.some((click) => within(click - 0.08, click + 0.12)),
  };
}

function RouteMap({ part }: { part?: string }) {
  return (
    <div className={styles.route}>
      {/* eslint-disable-next-line @next/next/no-img-element -- vaizdas keičia mastelį kartu su kamera */}
      <img src="/images/marsruto-zemelapis.webp" alt="" width={1226} height={377} loading="lazy" />
      <svg viewBox="0 0 1226 377">
        <path d={route} pathLength={1} data-part={part} />
      </svg>
    </div>
  );
}

function Field({ label, left, top, width, children, ...rest }: { label: string; left: number; top: number; width: number; children?: React.ReactNode } & Record<`data-${string}`, string | undefined>) {
  return (
    <>
      <span className={styles.label} style={{ right: 1060 - left + 12, top }}>{label}</span>
      <div className={styles.field} style={{ left, top, width }} {...rest}>{children}</div>
    </>
  );
}

function Stop({ index }: { index: 0 | 1 }) {
  const stop = stops[index];
  return (
    <div className={styles.stop} style={{ top: 328 + index * 104 }}>
      <strong>{stop.title}</strong>
      <i><Shape name={index ? "pinDown" : "pin"} size={26} color="#285aff" /></i>
      <span style={{ left: 60 }}>Adresas</span>
      <div className={styles.field} style={{ left: 60, top: 48, width: 330 }} data-select="">
        <span data-part={`address${index}`} data-placeholder="">Pasirinkti</span>
      </div>
      <span style={{ left: 402 }}>Data</span>
      <div className={styles.field} style={{ left: 402, top: 48, width: 118 }}>
        <span data-part={`date${index}`} />
        <Shape name="date" size={15} />
      </div>
      <span style={{ left: 532 }}>Nuo</span>
      <div className={styles.field} style={{ left: 532, top: 48, width: 64 }}>08:00</div>
      <span style={{ left: 608 }}>Iki</span>
      <div className={styles.field} style={{ left: 608, top: 48, width: 64 }}>08:00</div>
    </div>
  );
}

function OrderForm() {
  return (
    <div className={styles.world} data-part="world">
      <div className={styles.menu}>
        {["Pagrindinis", "Užsakymai", "Pervežimai", "Finansai", "Vairuotojų veikla", "Remontai", "Ataskaitos", "Nustatymai"].map((item) => (
          <span key={item}>{item}</span>
        ))}
        <strong>Užsakymas</strong>
      </div>

      <div className={styles.card} style={{ top: 86, height: 108 }} />
      <Field label="Numeris:" left={110} top={102} width={260} data-part="numberField"><span data-part="number" /></Field>
      <Field label="Klientas:" left={110} top={143} width={260} data-select=""><span data-part="client" data-placeholder="">Pasirinkti</span></Field>
      <Field label="Data:" left={480} top={102} width={210}>2027-01-12<Shape name="date" size={15} /></Field>
      <Field label="Tipas:" left={480} top={143} width={210} data-select=""><span data-placeholder="">Pasirinkti</span></Field>
      <Field label="Būsena:" left={816} top={102} width={214} data-select=""><b />Naujas</Field>
      <Field label="Vadybininkas:" left={816} top={143} width={214} data-select="">Rasa Demaitė</Field>

      <div className={styles.card} style={{ top: 206, height: 98 }} />
      <strong className={styles.title} style={{ top: 218 }}>Krovinys</strong>
      <Field label="Puspriekabės tipas:" left={150} top={250} width={220} data-select=""><span data-part="trailer" data-placeholder="">Pasirinkti</span></Field>
      <Field label="Krovinio svoris:" left={510} top={250} width={180} data-part="weightField"><span data-part="weight" /></Field>
      <Field label="Krauti metrai (LDM):" left={866} top={250} width={164}>13.6</Field>

      <div className={styles.card} style={{ top: 316, height: 332 }} />
      <Stop index={0} />
      <Stop index={1} />

      <strong className={styles.title} style={{ top: 328, left: 700 }}>
        Maršrutas<em data-part="mapLink">Rodyti žemėlapį</em>
      </strong>
      <div className={styles.map} data-part="map"><RouteMap part="path" /></div>
      <div className={styles.distance} data-part="distance">
        <span>Atstumas</span>
        <span>Kelionės laikas</span>
        <strong>399 km</strong>
        <strong>5h 31min</strong>
      </div>

      <div className={ui.list} data-part="clients" style={{ top: 182, left: 110, width: 260 }}>
        {clients.map((item, i) => <span key={item} data-part={i ? undefined : "client0"}>{item}</span>)}
      </div>
      <div className={ui.list} data-part="trailers" style={{ top: 289, left: 150, width: 220 }}>
        {trailers.map((item, i) => <span key={item} data-part={i ? undefined : "trailer0"}>{item}</span>)}
      </div>
      {stops.map((stop, i) => (
        <div key={stop.title} className={`${ui.list} ${styles.search}`} data-part={`menu${i}`} style={{ top: 417 + i * 104, left: 60 }}>
          <div data-part={`search${i}`} />
          <div data-part={`found${i}`}><span data-part={`option${i}`}>{stop.address}</span></div>
        </div>
      ))}
    </div>
  );
}

function Flag({ code }: { code: "DE" | "NL" }) {
  const [top, middle, bottom] = code === "DE" ? ["#000", "#d00", "#ffce00"] : ["#ae1c28", "#fff", "#21468b"];
  return (
    <span>
      <svg width="21" height="15" viewBox="0 0 4 3" aria-hidden="true">
        <path fill={top} d="M0 0h4v1H0z" />
        <path fill={middle} d="M0 1h4v1H0z" />
        <path fill={bottom} d="M0 2h4v1H0z" />
      </svg>
      {code}
    </span>
  );
}

function TripCard() {
  return (
    <div className={styles.trip} data-part="trip">
      <p>Pervežimo užsakymas <span>DEM103 / SEM103</span></p>
      <div className={styles.map} data-on=""><RouteMap /></div>
      <div className={styles.row}><span>Atstumas</span><span>Kelių mokesčiai</span><span>Kelionės laikas</span></div>
      <div className={styles.row} data-part="total"><strong>399 km</strong><strong><mark data-part="tolls">108.69 EUR</mark></strong><strong>5h 31min</strong></div>
      <div className={styles.row} data-part="country0"><span>308 km</span><span>108.69 EUR</span><Flag code="DE" /></div>
      <div className={styles.row} data-part="country1"><span>-</span><span>-</span><Flag code="NL" /></div>
    </div>
  );
}

/** Užsakymo įvedimas: klientas ir krovinys → adresai → maršrutas → kelių mokesčiai pervežimo užsakyme. */
export function OrderScene({ scene }: { scene: SceneText }) {
  return (
    <ScenePlayer scene={scene} timing={timing} wide={wide} compact={compact} paint={paint}>
      <OrderForm />
      <div className={ui.wash} data-part="wash" />
      <TripCard />
    </ScenePlayer>
  );
}
