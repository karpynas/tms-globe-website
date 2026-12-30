"use client";

import { useT } from "@/lib/i18n/client";
import { msg } from "@/lib/i18n/msg";
import type { SceneText } from "@/content/types";
import styles from "./scan.module.css";
import { type PaintArgs, ScenePlayer } from "./ScenePlayer";
import { Shape } from "./Shape";
import { progress, type SceneLayout } from "./timeline";
import ui from "./ui.module.css";

/* Eiga ir pavadinimai – kaip sistemos skirtuke „DI užsakymai“, langas supaprastintas, duomenys demonstraciniai. */
const orders = [
  { time: "2027-01-08 09:12", subject: msg("Užsakymas KL-7315") },
  { time: "2027-01-08 08:40", subject: msg("Užsakymas 4402"), number: "U27010019" },
  { time: "2027-01-07 16:05", subject: msg("Užsakymas 1187"), number: "U27010018" },
];

/** Dokumento eilutė, jos vieta ir vieta formoje, į kurią ji perkeliama. */
const lines = [
  { label: msg("Numeris"), text: "KL-7315", y: 86, to: [296, 72] },
  { label: msg("Pakrovimas"), text: msg("Vilnius, 01.11, 8–10 val."), y: 136, to: [296, 146] },
  { label: msg("Iškrovimas"), text: msg("Hamburgas, 01.13, 7–12 val."), y: 186, to: [296, 220] },
  { label: msg("Krovinys"), text: msg("13 t, 13,6 krovimo metro"), y: 236, to: [296, 294] },
];
const fields = [
  { label: msg("Numeris"), value: "KL-7315", line: 0 },
  { label: msg("Klientas"), value: "Demo Handel GmbH" },
  { label: msg("Pakrovimas"), value: msg("Vilnius, Lietuva"), line: 1 },
  { label: msg("Data ir laikas"), value: "2027-01-11, 08:00–10:00", line: 1 },
  { label: msg("Iškrovimas"), value: msg("Hamburg, Vokietija"), line: 2 },
  { label: msg("Data ir laikas"), value: "2027-01-13, 07:00–12:00", line: 2 },
  { label: msg("Krovinio svoris, t"), value: "13.0", line: 3 },
  { label: msg("Krauti metrai (LDM)"), value: "13.6", line: 3 },
];
const clients = ["Demo Handel GmbH", "Demo Logistik BV"];

const timing = { duration: 16.2, stillTime: 11, stepStarts: [0, 3, 8, 11.3] };

const wide: SceneLayout = {
  width: 680,
  height: 440,
  camera: [[0, 1, 0, 0]],
  cursor: [[1.4, 420, 380], [2.4, 614, 196], [3, 614, 196], [8, 520, 330], [8.7, 600, 92], [9.2, 600, 92], [9.7, 622, 132], [10.2, 622, 132], [11.4, 560, 340], [12, 560, 414], [12.6, 560, 414]],
};

const compact: SceneLayout = {
  width: 320,
  height: 320,
  camera: [[2.9, 0.8, 0, 20], [3.5, 1.15, 3, 8], [5.4, 1.15, 3, 8], [6.1, 0.8, 274, 0], [10.9, 0.8, 274, 0], [11.6, 0.8, 274, 40], [12.4, 0.8, 274, 40], [12.9, 0.8, 0, 20]],
  cursor: [[1.4, 240, 380], [2.4, 352, 196], [3, 352, 196], ...wide.cursor.slice(3)],
};

const clicks = [2.6, 8.9, 10, 12.2];
const scanned = (line: number) => 3.75 + line * 0.38;
const moved = (line: number) => 5.6 + line * 0.35;

function paint({ parts, time, show, t }: PaintArgs<SceneLayout>) {
  const within = (from: number, to: number) => time > from && time < to;

  show("order", time > 0.7);
  show("orderHover", within(2.2, 3));
  const review = within(2.85, 12.45);
  show("review", review);
  show("sheet", within(3.3, 5.5));

  const scan = progress(time, 3.4, 5.3);
  parts.beam.style.transform = `translateY(${56 + scan * 230}px)`;
  show("beam", within(3.4, 5.3));

  lines.forEach((line, i) => {
    show(`line${i}`, time > scanned(i));
    const p = progress(time, moved(i), moved(i) + 0.6);
    const eased = 1 - (1 - p) ** 3;
    const [x, y] = [30 + (line.to[0] - 30) * eased, line.y + (line.to[1] - line.y) * eased];
    parts[`chip${i}`].style.transform = `translate(${x}px, ${y}px)`;
    show(`chip${i}`, p > 0 && p < 1);
  });
  fields.forEach((field, i) => {
    const filled = time > (field.line === undefined ? 10.1 : moved(field.line) + 0.5);
    parts[`value${i}`].textContent = filled ? t(field.value) : field.line === undefined ? t("Pasirinkti") : "";
    show(`field${i}`, filled);
    if (field.line === undefined) parts[`field${i}`].toggleAttribute("data-missing", !filled && time > 7.3);
  });

  show("clients", within(8.95, 10.1));
  show("client0", within(9.6, 10.1));
  show("missing", within(7.3, 10.1));
  show("approve", time > 10.1);
  show("footer", time > 10.9);
  show("approvePressed", within(12.1, 12.5));

  const done = time > 13;
  parts.status.textContent = done ? t("Patvirtintas") : t("Patikrinti");
  show("status", done);
  parts.created.textContent = done ? "U27010020" : "";

  return {
    cursor: within(1.5, 2.95) || within(8.1, 12.5),
    pressed: clicks.some((click) => within(click - 0.08, click + 0.12)),
  };
}

function Inbox() {
  const t = useT();
  return (
    <div className={styles.inbox}>
      <div className={styles.head}>
        <strong>{t("DI užsakymai")}</strong>
        <p><span>{t("Kliento užsakymai")}</span><span>{t("Pervežimai")}</span><span>{t("DI užsakymai")}</span></p>
      </div>
      <div className={styles.table}>
        <div className={styles.columns}><span>{t("Gauta")}</span><span>{t("Tema")}</span><span>{t("Būsena")}</span></div>
        {orders.map((order, i) => (
          <div key={order.subject} className={styles.order} data-part={i ? undefined : "order"} data-on={i ? "" : undefined}>
            <div data-part={i ? undefined : "orderHover"}>
              <span>{order.time}</span>
              <span>{t(order.subject)}</span>
              <span>
                <b data-part={i ? undefined : "status"} data-on={i ? "" : undefined}>{i ? t("Patvirtintas") : t("Patikrinti")}</b>
                <small data-part={i ? undefined : "created"}>{order.number}</small>
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Review() {
  const t = useT();
  return (
    <div className={styles.review} data-part="review">
      <div className={styles.sheet} data-part="sheet">
        <p><mark>PDF</mark>{t("Transporto užsakymas")}</p>
        {lines.map((line, i) => (
          <div key={line.label} style={{ top: line.y - 32 }}>
            {t(line.label)}
            <span data-part={`line${i}`}>{t(line.text)}</span>
          </div>
        ))}
        <i /><i />
        <div className={styles.beam} data-part="beam" />
      </div>

      <div className={styles.form}>
        <strong>{t("Užsakymas")}</strong>
        {fields.map((field, i) => (
          <div key={i} className={styles.field} data-part={`field${i}`}>
            {t(field.label)}
            <div><span data-part={`value${i}`} /><Shape name="check" size={13} color="#0f7a4c" /></div>
          </div>
        ))}
      </div>
      <div className={ui.list} data-part="clients" style={{ top: 112, left: 462, width: 188 }}>
        {clients.map((client, i) => <span key={client} data-part={i ? undefined : "client0"}>{client}</span>)}
      </div>

      <div className={styles.footer} data-part="footer">
        <p data-part="missing">{t("Norėdami patvirtinti, užpildykite 1 trūkstamą lauką")}</p>
        <div data-part="approve"><b data-part="approvePressed">{t("Patvirtinti kaip kliento užsakymą")}</b></div>
      </div>
      {lines.map((line, i) => <div key={line.label} className={styles.chip} data-part={`chip${i}`}>{t(line.text)}</div>)}
    </div>
  );
}

/** AI užsakymo nuskaitymas: gautas dokumentas → užpildyti laukai → patikra → kliento užsakymas. */
export function ScanScene({ scene }: { scene: SceneText }) {
  return (
    <ScenePlayer scene={scene} timing={timing} wide={wide} compact={compact} paint={paint}>
      <div className={styles.world} data-part="world">
        <Inbox />
        <Review />
      </div>
    </ScenePlayer>
  );
}
