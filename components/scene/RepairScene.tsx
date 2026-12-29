"use client";

import type { SceneText } from "@/content/types";
import { type PaintArgs, ScenePlayer } from "./ScenePlayer";
import { Shape } from "./Shape";
import type { SceneLayout } from "./timeline";
import styles from "./repair.module.css";
import ui from "./ui.module.css";

/* Demonstraciniai duomenys. Laukai, būsenos ir eiga – kaip sistemos remontų lange. */
const work = "Padangų keitimas";
const priorities = ["Žema", "Vidutinė", "Aukšta"];
const services = ["Servisas 1", "Servisas 2"];
const statuses = ["Suplanuotas", "Vykdomas", "Baigtas", "Atšauktas"];
const bill = "SRV-1042";

const timing = { duration: 26.6, stillTime: 24.8, stepStarts: [0, 6.6, 10.2, 14.2, 18.6] };

const wide: SceneLayout = {
  width: 680,
  height: 440,
  camera: [[1, 0.69, 0, 0], [2.1, 1, 0, 96], [6.6, 1, 0, 96], [7.4, 1, 296, 96], [16.1, 1, 296, 96], [17.1, 1, 296, 130], [23.4, 1, 296, 130], [24.4, 0.69, 0, 0]],
  cursor: [[1.4, 420, 420], [2.3, 74, 211], [2.6, 74, 211], [3.2, 300, 242], [4.7, 300, 242], [5.1, 46, 244], [5.3, 46, 244], [5.8, 122, 348], [6.4, 122, 348], [7.4, 500, 244], [7.6, 500, 244], [8, 536, 286], [8.2, 536, 286], [8.7, 634, 244], [8.9, 634, 244], [9.4, 752, 244], [10, 752, 244], [14.4, 640, 420], [15, 880, 244], [15.2, 880, 244], [15.6, 918, 346], [15.9, 918, 346], [17.4, 492, 356], [18.4, 492, 356], [19, 640, 356], [19.2, 640, 356], [19.6, 676, 398], [20.6, 676, 398], [21.2, 850, 210], [22.2, 850, 398], [22.7, 890, 530], [23, 890, 530]],
};

const compact: SceneLayout = {
  width: 320,
  height: 320,
  camera: [[1, 0.5, 0, 0], [2.1, 0.785, 10, 140], [6.6, 0.785, 10, 140], [7.4, 0.85, 418, 140], [14.4, 0.85, 418, 140], [14.9, 0.85, 590, 140], [16.1, 0.85, 590, 140], [17.1, 0.92, 350, 220], [23.4, 0.92, 350, 220], [24.4, 0.85, 350, 236]],
  cursor: [[1.4, 260, 440], [2.3, 74, 211], [2.6, 74, 211], [3.2, 300, 242], [4.7, 300, 242], [5.1, 46, 244], [5.3, 46, 244], [5.8, 122, 348], [6.4, 122, 348], [7.4, 500, 244], [7.6, 500, 244], [8, 536, 286], [8.2, 536, 286], [8.7, 634, 244], [8.9, 634, 244], [9.4, 752, 244], [10, 752, 244], [14.4, 700, 400], [15, 880, 244], [15.2, 880, 244], [15.6, 918, 346], [15.9, 918, 346], [17.4, 492, 356], [18.4, 492, 356], [19, 640, 356], [19.2, 640, 356], [19.6, 676, 398], [20.6, 676, 398], [21.2, 560, 330], [22.2, 560, 460], [22.7, 632, 536], [23, 632, 536]],
};

const clicks = [2.4, 3.3, 5.15, 5.95, 7.45, 8.05, 8.75, 9.45, 15.05, 15.7, 17.45, 19.05, 19.7, 22.8];
const typed = (text: string, time: number, from: number, to: number) =>
  text.slice(0, Math.max(0, Math.round(((time - from) / (to - from)) * text.length)));

function paint({ parts, time, show }: PaintArgs<SceneLayout>) {
  const within = (from: number, to: number) => time > from && time < to;
  const done = time > 15.9;
  const row = time > 2.5 && !done;

  // Eilutė atsiranda po „Sukurti naują“, o baigtas darbas persikelia į „Baigti“.
  show("row", row);
  parts.count.textContent = row ? " (1)" : "";
  parts.lower.style.transform = `translateY(${row ? 88 : 0}px)`;
  show("done", done);
  parts.older.style.transform = `translateY(${done ? 126 : 0}px)`;

  parts.work.textContent = typed(work, time, 3.4, 4.6);
  show("workField", within(3.3, 4.8));
  show("priorities", within(5.15, 6.1));
  show("priorityHigh", within(5.7, 6.1));
  parts.priority.textContent = time > 6 ? "A" : "Ž";
  parts.priority.toggleAttribute("data-high", time > 6);
  show("services", within(7.45, 8.15));
  show("service1", within(7.9, 8.15));
  parts.service.textContent = time > 8.1 ? services[0] : "Pasirinkti";
  parts.service.toggleAttribute("data-value", time > 8.1);
  parts.date.textContent = time > 8.85 ? "2027-01-14" : "";
  parts.time.textContent = time > 9.55 ? "09:00" : "";
  show("dateField", within(8.7, 9.2));
  show("timeField", within(9.4, 10));

  show("wash", within(10.2, 14.2));
  show("calendar", within(10.2, 14.2));
  show("badge", time > 11);

  show("statuses", within(15.05, 15.8));
  show("statusDone", within(15.5, 15.8));

  parts.price.textContent = typed("620,00", time, 17.6, 18.3);
  show("priceField", within(17.45, 18.7));
  show("purchases", within(19.05, 19.8));
  show("addPurchase", within(19.5, 19.8));

  const panel = within(19.8, 22.95);
  show("panel", panel);
  show("shade", panel);
  parts.number.textContent = typed(bill, time, 20.6, 21.2);
  parts.billDate.textContent = time > 21.4 ? "2027-01-14" : "";
  parts.due.textContent = time > 21.7 ? "2027-02-13" : "";
  show("file", time > 22);
  show("save", within(22.75, 22.95));
  const linked = time > 23;
  parts.purchase.textContent = linked ? bill : "Pasirinkti";
  parts.purchase.toggleAttribute("data-value", linked);
  show("linked", linked);
  show("edit", linked);
  show("purchaseField", within(23, 24.6));

  return {
    cursor: within(1.6, 10.1) || within(14.5, 23.3),
    pressed: clicks.some((click) => within(click - 0.08, click + 0.12)),
  };
}

function Heads({ items, kind }: { items: string[]; kind: "active" | "completed" }) {
  return (
    <div className={styles.heads} data-kind={kind}>
      {items.map((item) => <span key={item}>{item}</span>)}
    </div>
  );
}

const completedHeads = ["Data", "Problemų aprašymas", "Kiekis", "Kaina EUR", "Pirkimas", "Tiekėjas", "Būsena"];

function Page() {
  return (
    <div className={styles.world} data-part="world">
      <div className={styles.menu}>
        <span><Shape name="truck" size={18} />DEM103</span>
        <span>SEM103</span>
      </div>
      <div className={styles.info}>
        <span>Modelis:</span>DAF XG+
        <span>Tech. apžiūra iki:</span>2027-09-01
        <span>Pagaminimo metai:</span>2024-01-23
        <span>Aptarnavimo data:</span>2027-08-20
      </div>
      <div className={styles.info}>
        <span>Vairuotojas:</span>Kazys Kazlauskas
        <span>Vadybininkas:</span>Rasa Demaitė
      </div>
      <div className={styles.sheet} />

      <div className={styles.title} style={{ top: 162 }}>
        Aktyvūs<span data-part="count" />
      </div>
      <div className={styles.active} data-part="row">
        <Heads kind="active" items={["Svarba", "Tipas", "Problemų aprašymas", "Tiekėjas", "Planuojama data", "Laikas", "Būsena"]} />
        <div className={styles.row} data-kind="active">
          <b className={styles.priority} data-part="priority">Ž</b>
          <div data-select="">Padangos</div>
          <div data-part="workField"><span data-part="work" /></div>
          <div data-select=""><span data-part="service" data-placeholder="">Pasirinkti</span></div>
          <div data-part="dateField"><span data-part="date" /><Shape name="date" size={15} /></div>
          <div data-part="timeField" data-select=""><span data-part="time" /></div>
          <div data-select="" data-status="planned">Suplanuotas</div>
        </div>
      </div>

      <div className={styles.lower} data-part="lower">
        <div className={styles.add}>+ Sukurti naują</div>
        <div className={styles.title} style={{ top: 252 }}>Baigti</div>
        <div className={styles.group} data-part="done">
          <p>2027 Sausis</p>
          <Heads kind="completed" items={completedHeads} />
          <div className={styles.row} data-kind="completed">
            <div>2027-01-14<Shape name="date" size={15} /></div>
            <div>{work}</div>
            <div>1,00</div>
            <div data-part="priceField"><span data-part="price" /></div>
            <div data-part="purchaseField" data-select="">
              <i data-part="linked"><Shape name="file" size={15} /></i>
              <span data-part="purchase" data-placeholder="">Pasirinkti</span>
            </div>
            <div data-select="">{services[0]}</div>
            <div data-select="" data-status="completed">Baigtas</div>
          </div>
          <small style={{ left: 456 }}>Rodyti viską</small>
          <small style={{ left: 562 }} data-part="edit">Keisti</small>
        </div>
        <div className={styles.group} data-part="older" data-on="">
          <p>2026 Lapkritis</p>
          <Heads kind="completed" items={completedHeads} />
          <div className={styles.row} data-kind="completed">
            <div>2026-11-09<Shape name="date" size={15} /></div>
            <div>Techninis aptarnavimas</div>
            <div>1,00</div>
            <div>100,00</div>
            <div data-select=""><i data-on=""><Shape name="file" size={15} /></i>SRV-0871</div>
            <div data-select="">{services[1]}</div>
            <div data-select="" data-status="completed">Baigtas</div>
          </div>
          <small style={{ left: 456 }}>Rodyti viską</small>
          <small style={{ left: 562 }}>Keisti</small>
        </div>
      </div>

      <div className={ui.list} data-part="priorities" style={{ top: 268, left: 24, width: 126 }}>
        {priorities.map((item, i) => <span key={item} data-level={i} data-part={i === 2 ? "priorityHigh" : undefined}>{item}</span>)}
      </div>
      <div className={ui.list} data-part="services" style={{ top: 268, left: 424, width: 134 }}>
        {services.map((item, i) => <span key={item} data-part={i ? undefined : "service1"}>{item}</span>)}
      </div>
      <div className={ui.list} data-part="statuses" style={{ top: 268, left: 802, width: 146 }}>
        {statuses.map((item, i) => <span key={item} data-part={i === 2 ? "statusDone" : undefined}>{item}</span>)}
      </div>
      <div className={ui.list} data-part="purchases" style={{ top: 380, left: 550, width: 150 }}>
        <span data-accent="" data-part="addPurchase">+ Sukurti naują</span>
      </div>
    </div>
  );
}

function CalendarCard() {
  return (
    <div className={styles.calendar} data-part="calendar">
      <p>Planavimo kalendorius</p>
      <div>
        <strong>Transportas</strong>
        <strong>2027-01-13</strong>
        <strong>2027-01-14</strong>
        <strong>2027-01-15</strong>
        <div className={styles.truck}>
          <b>DEM103 / SEM103</b>
          <span>Vairuotojas:</span>
          Kazys Kazlauskas
        </div>
        <div>
          <b data-status="done">R27010010</b>
          Logistikos g. 1, LT-02241 Vilnius, Lietuva
        </div>
        <div className={styles.repairDay}>
          <span data-part="badge">
            <em><Shape name="wrench" size={11} />09:00</em>
            {work}
          </span>
        </div>
        <div>
          <b>R27010020</b>
          Pramonės g. 12, LT-52367 Kaunas, Lietuva
        </div>
      </div>
    </div>
  );
}

function PurchasePanel() {
  return (
    <div className={styles.panel} data-part="panel">
      <p>Sukurti naują pirkimą</p>
      <span>Numeris</span>
      <div data-part="number" />
      <span>Data</span>
      <div><span data-part="billDate" /><Shape name="date" size={15} /></div>
      <span>Mokėjimo terminas</span>
      <div><span data-part="due" /><Shape name="date" size={15} /></div>
      <span>Dokumentas</span>
      <div><i data-part="file"><b>PDF</b>saskaita.pdf</i><em>Pasirinkti</em></div>
      <footer><span>Atgal</span><span data-part="save">Išsaugoti</span></footer>
    </div>
  );
}

/** Remontų eiga: gedimas → servisas ir data → kalendorius → baigtas darbas → serviso sąskaita. */
export function RepairScene({ scene }: { scene: SceneText }) {
  return (
    <ScenePlayer scene={scene} timing={timing} wide={wide} compact={compact} paint={paint}>
      <Page />
      <div className={ui.wash} data-part="wash" />
      <CalendarCard />
      <div className={ui.shade} data-part="shade" />
      <PurchasePanel />
    </ScenePlayer>
  );
}
