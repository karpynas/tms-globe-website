"use client";

import { useT } from "@/lib/i18n/client";
import { msg } from "@/lib/i18n/msg";
import type { SceneText } from "@/content/types";
import { type PaintArgs, ScenePlayer } from "./ScenePlayer";
import { Shape } from "./Shape";
import { progress, type SceneLayout, valuesAt } from "./timeline";
import styles from "./system.module.css";

/* Demonstraciniai duomenys. Tikrų klientų, vairuotojų ar vilkikų čia nėra. */
const columns = [590, 760, 930, 1100];
const rows = [136, 336, 536];
const days = ["2027-01-12", "2027-01-13", "2027-01-14", "2027-01-15"];
const menu = [msg("Užsakymai"), msg("Pervežimai"), msg("Finansai"), msg("Vairuotojų veikla"), msg("Remontai"), msg("Ataskaitos"), msg("Nustatymai")];
const trucks = [
  { number: "DEM103 / SEM103", driver: "Kazys Kazlauskas" },
  { number: "DEM102 / SEM102", driver: "Petras Petraitis" },
  { number: "DEM101 / SEM101", driver: "Jonas Jonaitis" },
];
const vilnius = ["Logistikos g. 1, LT-02241", msg("Vilnius, Lietuva")];
const kaunas = ["Pramonės g. 12, LT-52367", msg("Kaunas, Lietuva")];
const orders = [
  { place: vilnius, date: "2027-01-13", time: "FIX 08:00" },
  { place: kaunas, date: "2027-01-14", time: "08:00 - 12:00" },
  { place: ["Noliktavu iela 3, LV-1057", msg("Riga, Latvija")], date: "2027-01-15", time: "08:00 - 12:00" },
];
const statuses = [msg("Vykdomas"), msg("Atvyko"), msg("Baigtas")];
const statusKeys = ["", "progress", "arrived", "done"];
const taskTitles = [msg("Nauja užduotis"), msg("Vykdoma dabar"), msg("Vykdoma dabar"), msg("Atlikta")];

const at = (left: number, top: number): React.CSSProperties => ({ left, top });

type StopProps = { unload?: boolean; code: string; done?: boolean; place: string[]; time: string; part?: string };

function Stop({ unload, code, done, place, time, part }: StopProps) {
  const t = useT();
  return (
    <>
      <div className={styles.stopHead}>
        <Shape name={unload ? "down" : "up"} size={12} color="#285aff" />
        <span className={styles.code} data-part={part} data-status={done ? "done" : undefined}>{code}</span>
        <span className={styles.info}>i</span>
      </div>
      {place[0]}
      <br />
      {t(place[1])}
      <div className={styles.time}>
        <Shape name="clock" size={17} color={time.startsWith("FIX") ? "#f15642" : "#9ea2c2"} />
        {time}
      </div>
    </>
  );
}

function Day({ column, row, moving, part, children }: { column: number; row: number; moving?: boolean; part?: string; children?: React.ReactNode }) {
  return (
    <div className={styles.day} data-moving={moving || undefined} data-part={part} style={at(columns[column] + 5, rows[row])}>
      {children}
    </div>
  );
}

function Order({ order, part, style }: { order: (typeof orders)[number]; part?: string; style?: React.CSSProperties }) {
  const t = useT();
  return (
    <div className={styles.order} data-part={part} style={style}>
      <span>
        {order.place[0]}
        <br />
        {t(order.place[1])}
      </span>
      <span>
        {order.date}
        <br />
        {order.time}
      </span>
      <Shape name="grip" size={14} color="#9ea2c2" />
    </div>
  );
}

function Calendar() {
  const t = useT();
  return (
    <div className={styles.world} data-part="world">
      <div className={styles.menu}>
        <span>{t("Pagrindinis")}</span>
        {menu.map((item) => <span key={item}>{t(item)}</span>)}
      </div>
      <div className={styles.orders}>
        <div className={styles.ordersTitle}>{t("Nauji užsakymai")}</div>
        <div className={styles.ordersHead}>
          <span>{t("Pakrovimo vieta")}</span>
          <span>{t("Pakrovimo data")}</span>
        </div>
        {orders.map((order, i) => (
          <Order key={order.date} order={order} part={i ? undefined : "source"} style={{ top: 92 + i * 68 }} />
        ))}
      </div>
      <div className={styles.sheet} />
      <div className={styles.head} style={{ ...at(340, 88), width: 245 }}>{t("Transportas")}</div>
      {days.map((day, i) => (
        <div key={day} className={styles.head} style={at(columns[i] + 5, 88)}>
          {day}
          <span className={styles.info}>i</span>
        </div>
      ))}
      {trucks.map((truck, i) => (
        <div key={truck.number} className={styles.truck} style={at(340, rows[i])}>
          <div className={styles.truckHead}>
            <Shape name="truck" size={20} />
            <span className={styles.code}>{truck.number}</span>
            <Shape name="wheel" size={18} color="#e59c46" />
            <Shape name="gps" size={19} color="#29c581" />
          </div>
          <div className={styles.truckRows}>
            <div><span>{t("Vairuotojas:")}</span>{truck.driver}</div>
            <div><span>{t("Vežėjas:")}</span>{t("Demo vežėjas, UAB")}</div>
            <div><span>{t("Vadybininkas:")}</span>Rasa Demaitė</div>
          </div>
          {t("Tentinė")}
        </div>
      ))}

      <Day column={0} row={0}><Stop unload code="R27010010" done place={vilnius} time="10:00 - 14:00" /></Day>
      <Day column={1} row={0} />
      <Day column={2} row={0} />
      <Day column={3} row={0} />
      <Day column={0} row={1}><Stop code="R27010013" done place={kaunas} time="08:00 - 12:00" /></Day>
      <Day column={1} row={1} moving />
      <Day column={2} row={1}><Stop unload code="R27010013" place={["Skladová 3, 198 00", t("Praha, Čekija")]} time="10:00 - 14:00" /></Day>
      <Day column={3} row={1} />
      <Day column={0} row={2} />
      <Day column={1} row={2}><Stop code="R27010012" done place={vilnius} time="08:00 - 12:00" /></Day>
      <Day column={2} row={2} moving />
      <Day column={3} row={2}><Stop unload code="R27010012" place={["Lagerstraße 7, 85748", t("München, Vokietija")]} time="10:00 - 14:00" /></Day>

      <div className={styles.planned} data-part="planned">
        <Day column={1} row={0} part="cell">
          <Stop code="R27010020" place={vilnius} time="FIX 08:00" part="code" />
          <div className={styles.confirm} data-part="confirm">
            <span data-part="button">{t("Patvirtinti ir nusiųsti vairuotojui")}</span>
            {t("Atšaukti")}
          </div>
        </Day>
        <Day column={2} row={0} moving />
        <Day column={3} row={0}><Stop unload code="R27010020" place={["Hafenweg 10, 21129", t("Hamburg, Vokietija")]} time="FIX 08:00" /></Day>
      </div>

      <div className={styles.veil} data-part="veil" />
      <div className={styles.assign} data-part="assign">
        <span>{t("Priskirti vilkikui")}</span>
        <strong>{trucks[0].number}</strong>
        <span>
          <Shape name="wheel" size={17} color="#e59c46" />
          {trucks[0].driver}
        </span>
        <div>
          {t("Pakrovimas")}
          <br />
          {orders[0].date}
        </div>
      </div>
      <Order order={orders[0]} part="dragged" />
    </div>
  );
}

function Tablet() {
  const t = useT();
  return (
    <div className={styles.tablet} data-part="tablet">
      <div className={styles.screen}>
        <div className={styles.tabletHead}>
          <div><span>14:20</span><span>DEM103</span></div>
          <div><span>{t("Pranešimai")}</span><span>{t("Užduotys")}</span><span>{t("Skeneris")}</span><span>{t("Navigacija")}</span></div>
        </div>
        <div className={styles.tasks}>
          <div data-part="taskTitle">{t(taskTitles[0])}</div>
          <div data-part="task">
            <strong>Logistikos g. 1, LT-02241 Vilnius</strong>
            {t("Pakrovimas")}
            <br />
            <span>{t("Data ir laikas:")}</span> 2027-01-13, FIX 08:00
          </div>
          <div>{t("Kita užduotis")}</div>
          <div>
            <strong>Hafenweg 10, 21129 Hamburg</strong>
            {t("Iškrovimas")}
            <br />
            <span>{t("Data ir laikas:")}</span> 2027-01-15, FIX 08:00
          </div>
        </div>
        <div className={styles.keys}><i /><i /><i /></div>
      </div>
    </div>
  );
}

const timing = { duration: 19.8, stillTime: 11.3, stepStarts: [0, 3.6, 7.2, 11.6] };

type Layout = SceneLayout & {
  /** Kada pasirodo juosta „Priskirti vilkikui“. */
  assignFrom: number;
  /** Siunčiamos užduoties taško kelias ekrane: x, y, poslinkis x, poslinkis y. */
  signal: readonly [number, number, number, number];
};

const wide: Layout = {
  width: 680,
  height: 440,
  camera: [[1.4, 0.6, 0, 0], [2.6, 1, 0, 66], [3.9, 1, 0, 66], [5.2, 1, 332, 66], [7.3, 1, 332, 66], [8.4, 1.35, 753, 68], [16.4, 1.35, 753, 68], [17.6, 0.94, 332, 40]],
  cursor: [[1.7, 560, 430], [3.1, 268, 200], [3.7, 268, 200], [5.3, 912, 190], [7.1, 912, 190], [8.6, 896, 282], [9.4, 896, 282], [10.2, 930, 400]],
  assignFrom: 4.85,
  signal: [130, 225, 150, 0],
};

const compact: Layout = {
  width: 320,
  height: 320,
  camera: [[1, 0.8, 0, 30], [2.2, 1, 0, 70], [3.8, 1, 0, 70], [4.7, 1, 336, 70], [5.4, 1, 336, 70], [6.1, 1, 640, 70], [7.3, 1, 640, 70], [8.4, 1.25, 757, 132], [16.4, 1.25, 757, 132], [17.6, 0.8, 560, 70]],
  cursor: [[1.4, 300, 390], [2.9, 268, 200], [3.7, 268, 200], [4.7, 640, 322], [5.4, 640, 322], [6, 912, 190], [7.1, 912, 190], [8.6, 896, 282], [9.4, 896, 282], [10.2, 910, 370]],
  assignFrom: 4.5,
  signal: [105, 60, 0, 110],
};

function paint({ parts, time, layout, show, t }: PaintArgs<Layout>) {
  const [cursorX, cursorY] = valuesAt(layout.cursor, time);
  const dragging = time > 3.5 && time < 6.3;
  const pressed = time > 8.7 && time < 8.95;
  const sent = time > 9;
  const status = time > 15 ? 3 : time > 13.5 ? 2 : time > 12 ? 1 : 0;
  const driverView = time > 9.5 && time < 16.1;

  const shrink = 1 - 0.45 * progress(time, 5.9, 6.3);
  parts.dragged.style.transform = `translate(${cursorX - 256}px, ${cursorY - 34}px) rotate(${time < layout.assignFrom + 0.5 ? -2 : 0}deg) scale(${shrink})`;
  show("dragged", dragging);
  parts.source.style.opacity = time < 3.5 ? "1" : time < 6.3 ? "0.35" : "0";
  const assigning = time > layout.assignFrom && time < 6.3;
  show("assign", assigning);
  show("veil", assigning);
  show("planned", time > 6.3);

  show("cell", sent);
  show("confirm", !sent);
  show("button", pressed);
  parts.code.dataset.status = statusKeys[status];
  [...parts.statuses.children].forEach((item, i) => item.toggleAttribute("data-on", i === status - 1));
  show("statuses", time > 11.6 && time < 16.1);
  show("wash", driverView);
  show("tablet", driverView);
  parts.taskTitle.textContent = t(taskTitles[status]);
  parts.taskTitle.toggleAttribute("data-done", status === 3);
  parts.task.toggleAttribute("data-done", status === 3);

  const p = progress(time, 9.05, 9.8);
  const [fromX, fromY, byX, byY] = layout.signal;
  parts.signal.style.transform = `translate(${fromX + byX * p}px, ${fromY + byY * p - Math.sin(p * Math.PI) * 20}px)`;
  show("signal", p > 0 && p < 1);

  return { cursor: time > 1.6 && time < 9.9, pressed: pressed || dragging };
}

/** Pirmo ekrano vaizdas: užsakymas → vilkikas → vairuotojo planšetė → būsenos. */
export function SystemScene({ scene }: { scene: SceneText }) {
  const t = useT();
  return (
    <ScenePlayer scene={scene} timing={timing} wide={wide} compact={compact} paint={paint}>
      <Calendar />
      <div className={styles.wash} data-part="wash" />
      <div className={styles.statuses} data-part="statuses">
        {statuses.map((status) => <span key={status}>{t(status)}</span>)}
      </div>
      <div className={styles.signal} data-part="signal" />
      <Tablet />
    </ScenePlayer>
  );
}
