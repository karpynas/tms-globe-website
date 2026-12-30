"use client";

import { useT } from "@/lib/i18n/client";
import { msg } from "@/lib/i18n/msg";
import type { SceneText } from "@/content/types";
import styles from "./plan.module.css";
import { type PaintArgs, ScenePlayer } from "./ScenePlayer";
import { Shape } from "./Shape";
import { type Frame, type SceneLayout, progress, valuesAt } from "./timeline";
import ui from "./ui.module.css";

/* Demonstraciniai duomenys: tas pats užsakymas ir vilkikas kaip „Užsakymo“ skirtuke.
   Filtras, remonto žyma ir užsakymo nutempimas ant vilkiko eilutės – kaip sistemos kalendoriuje. */
const columns = [522, 680, 838, 996];
const days = ["2027-01-12", "2027-01-13", "2027-01-14", "2027-01-15"];
const trailers = [msg("Tentinė"), msg("Šaldytuvas")];
const filters = [msg("Vadybininkas"), msg("Parametrai"), msg("Puspriekabės tipas"), msg("Pakrovimo šalis"), msg("Iškrovimo šalis")];
const newOrders = [
  { place: ["Industrieweg 12, 3542", msg("Utrecht, Nyderlandai")], date: "2027-01-14", time: "FIX 08:00" },
  { place: ["Pramonės g. 12, 52367", msg("Kaunas, Lietuva")], date: "2027-01-15", time: "08:00 - 12:00" },
  { place: ["Noliktavu iela 3, LV-1057", msg("Riga, Latvija")], date: "2027-01-15", time: "10:00 - 14:00" },
];
const target = "DEM103 / SEM103";

const comment = msg("Iškrovus derinti grįžtamą krovinį");

const timing = { duration: 26, stillTime: 25, stepStarts: [0, 5, 9.4, 13.8, 17.4] };

type Layout = SceneLayout & {
  /** Kada tempiamas užsakymas pasiekia vilkiko eilutę. */
  over: number;
};

const planning: Frame[] = [[4.6, 900, 420], [5.8, 1100, 74], [6, 1100, 74], [6.5, 1010, 188], [6.7, 1010, 188], [7.3, 856, 208], [7.7, 856, 208], [9.8, 262, 222], [10.6, 262, 222], [12.3, 640, 424], [13.4, 640, 424], [14.2, 560, 470], [17.3, 900, 560], [18.3, 1071, 546], [18.7, 1071, 546]];

const wide: Layout = {
  width: 860,
  height: 420,
  camera: [[1, 0.744, 0, 0], [2.1, 1, 296, 106], [5, 1, 296, 106], [5.8, 1, 296, 44], [8.8, 1, 296, 44], [9.8, 0.86, 0, 92], [13.6, 0.86, 0, 92], [14.7, 1, 296, 146]],
  cursor: [...planning, [19.4, 940, 270], [21.6, 940, 270], [22.2, 944, 336], [22.6, 944, 336], [23.4, 900, 420]],
  over: 12,
};

const compact: Layout = {
  width: 320,
  height: 320,
  camera: [[0.8, 0.5, 290, 40], [1.8, 0.72, 296, 106], [2.6, 0.72, 296, 106], [3.4, 0.72, 712, 106], [5, 0.72, 712, 106], [5.8, 0.82, 766, 44], [7.7, 0.82, 766, 44], [8.3, 0.72, 296, 106], [9, 0.72, 296, 106], [9.8, 0.86, 0, 106], [10.9, 0.86, 0, 106], [12, 0.86, 290, 200], [13.6, 0.86, 290, 200], [14.7, 0.96, 822, 292]],
  cursor: [...planning, [19.4, 1000, 420], [21.6, 1000, 420], [22.2, 962, 490], [22.6, 962, 490], [23.4, 960, 540]],
  over: 11.8,
};

const clicks = [5.95, 6.65, 7.55, 18.5, 19.5, 22.4];

function paint({ parts, time, layout, show, t }: PaintArgs<Layout>) {
  const within = (from: number, to: number) => time > from && time < to;
  const [cursorX, cursorY] = valuesAt(layout.cursor, time);

  // Užimtas vilkikas ir suplanuotas remontas.
  show("busy", within(2.2, 3.5));
  show("repair", within(3.5, 5));

  show("filters", within(6, 7.9));
  show("filterType", within(6.6, 7.9));
  show("types", within(6.75, 7.9));
  show("type0", within(7.4, 7.9));
  const filtered = time > 7.7;
  show("filterCount", filtered);
  show("row1", !filtered);
  parts.row2.style.transform = parts.row3.style.transform = `translateY(${filtered ? -116 : 0}px)`;

  const dropped = time > 13.3;
  const dragging = within(10.4, 13.3);
  const shrink = 1 - 0.45 * progress(time, 12.9, 13.3);
  parts.dragged.style.transform = `translate(${cursorX - 246}px, ${cursorY - 32}px) rotate(${time < layout.over ? -2 : 0}deg) scale(${shrink})`;
  show("dragged", dragging);
  parts.source.style.opacity = dropped ? "0" : dragging ? "0.35" : "1";
  show("assign", within(layout.over, 13.3));
  show("planned", dropped);
  parts.row3.toggleAttribute("data-tall", dropped);

  // Komentaras prie dienos: nuoroda langelyje atidaro langą šone.
  const saved = time > 22.5;
  show("write", within(17.8, 22.5));
  show("comments", within(18.6, 22.5));
  const text = Math.round(progress(time, 19.7, 21.4) * t(comment).length);
  parts.text.textContent = t(comment).slice(0, text);
  show("field", within(19.5, 22.5));
  show("comment", saved);

  return {
    cursor: within(4.8, 8) || within(9.2, 14.1) || within(17.5, 23.2),
    pressed: dragging || clicks.some((click) => within(click - 0.08, click + 0.12)),
  };
}

type StopProps = { unload?: boolean; code: string; done?: boolean; place: string[]; time: string };

function Stop({ unload, code, done, place, time }: StopProps) {
  const t = useT();
  return (
    <>
      <div className={styles.stop}>
        <Shape name={unload ? "down" : "up"} size={11} color="#285aff" />
        <b data-status={done ? "done" : undefined}>{code}</b>
      </div>
      {place[0]}
      <br />
      {t(place[1])}
      <div className={styles.time}>
        <Shape name="clock" size={15} color={time.startsWith("FIX") ? "#f15642" : "#9ea2c2"} />
        {time}
      </div>
    </>
  );
}

function Day({ column, moving, part, children }: { column: number; moving?: boolean; part?: string; children?: React.ReactNode }) {
  return (
    <div className={styles.day} data-moving={moving || undefined} data-part={part} style={{ left: columns[column] }}>
      {children}
    </div>
  );
}

function Row({ index, truck, driver, trailer, children }: { index: number; truck: string; driver: string; trailer: string; children: React.ReactNode }) {
  const t = useT();
  return (
    <div className={styles.row} data-part={`row${index}`} data-on="" style={{ top: 152 + index * 116 }}>
      <div className={styles.truck}>
        <div>
          <Shape name="truck" size={18} />
          <b>{truck}</b>
          <Shape name="gps" size={17} color="#29c581" />
        </div>
        <span>{t("Vairuotojas:")}</span>
        {driver}
        <p>{t(trailer)}</p>
      </div>
      {children}
    </div>
  );
}

function Order({ order, part, top }: { order: (typeof newOrders)[number]; part?: string; top?: number }) {
  const t = useT();
  return (
    <div className={styles.order} data-part={part} style={{ top }}>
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
      <Shape name="grip" size={13} color="#9ea2c2" />
    </div>
  );
}

function Calendar() {
  const t = useT();
  return (
    <div className={styles.world} data-part="world">
      <div className={styles.menu}>
        {[t("Pagrindinis"), t("Užsakymai"), t("Pervežimai"), t("Finansai"), t("Vairuotojų veikla"), t("Remontai"), t("Ataskaitos"), t("Nustatymai")].map((item) => (
          <span key={item}>{item}</span>
        ))}
      </div>

      <div className={styles.orders}>
        <strong>{t("Nauji užsakymai")}</strong>
        <p>
          <span>{t("Pakrovimo vieta")}</span>
          <span>{t("Pakrovimo data")}</span>
        </p>
        {newOrders.map((order, i) => <Order key={order.place[0]} order={order} part={i ? undefined : "source"} top={134 + i * 72} />)}
      </div>

      <div className={styles.sheet} />
      <div className={styles.dates}>2027-01-12 – 2027-01-15</div>
      <div className={styles.filter}>
        {t("Filtras")}<i data-part="filterCount">1</i>
      </div>
      <div className={styles.head} style={{ left: 304, width: 210 }}>{t("Transportas")}</div>
      {days.map((day, i) => <div key={day} className={styles.head} style={{ left: columns[i] }}>{day}</div>)}

      <Row index={0} truck="DEM101 / SEM101" driver="Jonas Jonaitis" trailer={trailers[0]}>
        <Day column={0} />
        <Day column={1}><Stop code="R27010012" place={["Pramonės g. 12, 52367", t("Kaunas, Lietuva")]} time="08:00 - 12:00" /></Day>
        <Day column={2} moving />
        <Day column={3}><Stop unload code="R27010012" place={["Lagerstraße 7, 85748", t("München, Vokietija")]} time="10:00 - 14:00" /></Day>
        <div className={styles.ring} data-part="busy" style={{ left: columns[1] - 4, width: 474 }} />
      </Row>
      <Row index={1} truck="DEM104 / SEM104" driver="Antanas Antanaitis" trailer={trailers[1]}>
        <Day column={0}><Stop code="R27010011" done place={["Logistikos g. 1, LT-02241", t("Vilnius, Lietuva")]} time="10:00 - 14:00" /></Day>
        <Day column={1} moving />
        <Day column={2}><Stop unload code="R27010011" place={["Skladová 3, 198 00", t("Praha, Čekija")]} time="10:00 - 14:00" /></Day>
        <Day column={3} />
      </Row>
      <Row index={2} truck="DEM102 / SEM102" driver="Petras Petraitis" trailer={trailers[0]}>
        <Day column={0}><Stop unload code="R27010009" done place={["Logistikos g. 1, LT-02241", t("Vilnius, Lietuva")]} time="08:00 - 12:00" /></Day>
        <Day column={1} />
        <Day column={2}>
          <div className={styles.repair}>
            <em><Shape name="wrench" size={11} />09:00</em>
            {t("Techninis aptarnavimas")}
          </div>
        </Day>
        <Day column={3} />
        <div className={styles.ring} data-part="repair" style={{ left: columns[2] - 4, width: 158 }} />
      </Row>
      <Row index={3} truck={target} driver="Kazys Kazlauskas" trailer={trailers[0]}>
        <Day column={0} moving />
        <Day column={1}><Stop unload code="R27010010" place={["Havenstraat 5, 3011", t("Rotterdam, Nyderlandai")]} time="10:00 - 14:00" /></Day>
        <Day column={2} />
        <Day column={3} />
        <div className={styles.planned} data-part="planned">
          <Day column={2}>
            <Stop code="R27010020" place={newOrders[0].place} time="FIX 08:00" />
            <div className={styles.confirm}><span>{t("Patvirtinti ir nusiųsti vairuotojui")}</span>{t("Atšaukti")}</div>
          </Day>
          <Day column={3}><Stop unload code="R27010020" place={["Hafenstraße 8, 30419", t("Hannover, Vokietija")]} time="FIX 08:00" />
            <div className={styles.write} data-part="write"><Shape name="chat" size={11} />{t("Rašyti komentarą")}</div>
            <div className={styles.comment} data-part="comment">
              Rasa Demaitė
              <p>{t(comment)}</p>
              <span>{t("Visi komentarai (1)")}</span>
            </div>
          </Day>
        </div>
        <div className={styles.assign} data-part="assign">{t("Priskirti vilkikui")}{" "}<b>{target}</b></div>
      </Row>

      <div className={`${ui.list} ${styles.filters}`} data-part="filters">
        {filters.map((item, i) => <span key={item} data-part={i === 2 ? "filterType" : undefined}>{t(item)}</span>)}
      </div>
      <div className={`${ui.list} ${styles.types}`} data-part="types">
        <strong>{t("Puspriekabės tipas")}</strong>
        {trailers.map((item, i) => <span key={item} data-part={i ? undefined : "type0"}>{t(item)}</span>)}
      </div>
      <Order order={newOrders[0]} part="dragged" />
    </div>
  );
}

function Comments() {
  const t = useT();
  return (
    <div className={`${ui.side} ${styles.comments}`} data-part="comments">
      <strong>{t("Komentarai")}</strong>
      <p><Shape name="truck" size={17} />{target}<Shape name="date" size={14} />{days[3]}</p>
      <div data-part="field"><span data-part="text" /></div>
      <b>{t("Išsaugoti komentarą")}</b>
    </div>
  );
}

/** Planavimas: užimtumas ir remontai → tinkamos puspriekabės filtras → laisvas vilkikas → reisas kalendoriuje → komentaras. */
export function PlanScene({ scene }: { scene: SceneText }) {
  return (
    <ScenePlayer scene={scene} timing={timing} wide={wide} compact={compact} paint={paint}>
      <Calendar />
      <Comments />
    </ScenePlayer>
  );
}
