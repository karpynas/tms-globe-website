"use client";

import { useT } from "@/lib/i18n/client";
import type { SceneText } from "@/content/types";
import styles from "./invoice.module.css";
import list from "./list.module.css";
import paper from "./paper.module.css";
import { type PaintArgs, ScenePlayer } from "./ScenePlayer";
import { Shape } from "./Shape";
import { Check, setStatus, Status, type StatusName, System, SystemList } from "./SystemList";
import type { SceneLayout } from "./timeline";
import ui from "./ui.module.css";

/* Demonstraciniai duomenys: tęsiamas užsakymas KL-7301. Sąskaitos eilutės, PDF ir siuntimas – kaip sistemoje:
   išrašius sąskaitą, pasikeičia užsakymų būsena, o laiške prisegama sąskaita ir reiso dokumentai. */
const orders: { number: string; client: string; from: string; to: string; date: string; price: string; status: StatusName }[] = [
  { number: "KL-7301", client: "Demo Handel GmbH", from: "3542 Utrecht", to: "30419 Hannover", date: "2027-01-15", price: "500.00", status: "completed" },
  { number: "KL-7298", client: "Demo Logistik BV", from: "52367 Kaunas", to: "85748 München", date: "2027-01-18", price: "1100.00", status: "loaded" },
  { number: "KL-7295", client: "Demo Logistik BV", from: "02241 Vilnius", to: "198 00 Praha", date: "2027-01-18", price: "900.00", status: "unloaded" },
  { number: "KL-7289", client: "Demo Handel GmbH", from: "198 00 Praha", to: "02241 Vilnius", date: "2027-01-12", price: "1000.00", status: "completed" },
  { number: "KL-7284", client: "Demo Logistik BV", from: "02241 Vilnius", to: "3011 Rotterdam", date: "2027-01-08", price: "1100.00", status: "invoiced" },
];
const invoices = [
  { number: "DEMO-0012", client: "Demo Handel GmbH", date: "2027-01-18", due: "2027-02-17", total: "1500.00 EUR", paid: false },
  { number: "DEMO-0011", client: "Demo Logistik BV", date: "2027-01-12", due: "2027-02-11", total: "1100.00 EUR", paid: false },
  { number: "DEMO-0010", client: "Demo Handel GmbH", date: "2027-01-05", due: "2027-02-04", total: "900.00 EUR", paid: false },
  { number: "DEMO-0009", client: "Demo Logistik BV", date: "2026-12-14", due: "2027-01-13", total: "650.00 EUR", paid: true },
  { number: "DEMO-0008", client: "Demo Handel GmbH", date: "2026-12-07", due: "2027-01-06", total: "1800.00 EUR", paid: true },
];
const lines = [
  { order: "KL-7301", route: "Utrecht – Hannover", price: 500 },
  { order: "KL-7289", route: "Praha – Vilnius", price: 1000 },
];
const money = (value: number) => value.toFixed(2);

const timing = { duration: 22, stillTime: 21, stepStarts: [0, 5, 9.4, 14.4] };

const wide: SceneLayout = {
  width: 860,
  height: 420,
  camera: [[0.9, 0.878, 0, 0], [1.7, 1, 0, 40]],
  cursor: [[1.2, 400, 400], [2.1, 30, 178], [2.4, 30, 178], [3.1, 30, 358], [3.4, 30, 358], [4.4, 385, 78], [5, 385, 78], [7.4, 640, 330], [8.6, 750, 412], [9.4, 750, 412], [10.3, 807, 180], [11, 807, 180], [14.4, 400, 330], [15.2, 30, 178], [15.6, 30, 178], [16.4, 385, 78], [16.9, 385, 78], [17.8, 440, 330]],
};
const compact: SceneLayout = {
  width: 320,
  height: 320,
  camera: [[0.7, 0.5, 0, 0], [1.5, 0.86, 0, 40], [3.5, 0.86, 0, 40], [4.1, 0.86, 230, 40], [9.2, 0.86, 230, 40], [9.21, 0.86, 480, 40], [14.4, 0.86, 480, 40], [14.41, 0.86, 0, 40], [15.6, 0.86, 0, 40], [16.2, 0.86, 230, 40], [17, 0.86, 230, 40], [17.6, 0.86, 482, 40]],
  cursor: [[1.2, 300, 330], [2.1, 30, 178], [2.4, 30, 178], [3.1, 30, 358], [3.4, 30, 358], [4.4, 385, 78], [5, 385, 78], [7.4, 480, 260], [8.6, 530, 366], [9.2, 530, 366], [9.21, 700, 320], [10.3, 807, 180], [11, 807, 180], [14.4, 807, 180], [14.41, 200, 300], [15.2, 30, 178], [15.6, 30, 178], [16.4, 385, 78], [16.9, 385, 78], [17.8, 700, 300]],
};
const clicks = [2.2, 3.2, 4.7, 8.9, 10.7, 15.3, 16.7];

function paint({ parts, time, show, t }: PaintArgs<SceneLayout>) {
  const within = (from: number, to: number) => time > from && time < to;

  show("check0", time > 2.2);
  show("order0", time > 2.2);
  show("check3", time > 3.2);
  show("order3", time > 3.2);
  show("create", time > 2.4);
  for (const i of [0, 3]) setStatus(parts[`status${i}`], time > 5 ? "invoiced" : "completed", t);

  // Sąskaita: eilutė kiekvienam pažymėtam užsakymui ir bendra suma.
  show("invoice", within(5, 9.4));
  show("line0", time > 5.8);
  show("line1", time > 6.6);
  parts.sum.textContent = parts.total.textContent = money(time > 6.8 ? 1500 : time > 6 ? 500 : 0);
  show("save", time > 8.9);

  show("invoices", time > 9.2);
  show("invoice0", time > 9.4);
  show("pdf", within(10.5, 14.4));
  show("wash", within(5, 9.4) || within(10.8, 14.4) || time > 17.9);
  show("paper", within(10.9, 14.4));

  show("check", time > 15.3);
  show("send", time > 15.5);
  show("sent", time > 17.2);
  show("mail", time > 18);
  show("attachment0", time > 18.6);
  show("attachment1", time > 19.1);

  return {
    cursor: within(1.3, 5.3) || within(7.4, 11) || within(14.5, 17.9),
    pressed: clicks.some((click) => within(click - 0.08, click + 0.12)),
  };
}

function Lists() {
  const t = useT();
  return (
    <System page={t("Finansai")}>
      <SystemList
        action={{ label: t("Išrašyti sąskaitą"), width: 150, part: "create" }}
        columns="20px 66px 126px 104px 108px 80px 70px 128px"
        heads={["", t("Numeris"), t("Klientas"), t("Pasikrovimo vieta"), t("Iškrovimo vieta"), t("Iškrovimo data"), t("Kaina EUR"), t("Būsena")]}
        rows={orders.map((order, i) => {
          const part = order.status === "completed" ? i : undefined;
          return {
            key: order.number,
            part: part === undefined ? undefined : `order${part}`,
            cells: [
              <Check key="check" part={part === undefined ? undefined : `check${part}`} />,
              order.number,
              order.client,
              order.from,
              order.to,
              order.date,
              order.price,
              <Status key="status" name={order.status} part={part === undefined ? undefined : `status${part}`} />,
            ],
          };
        })}
      />
      <SystemList
        part="invoices"
        action={{ label: t("Išsiųsti sąskaitą"), width: 150, part: "send" }}
        columns="20px 100px 140px 84px 92px 104px 74px 70px 30px"
        heads={["", t("Sąskaitos numeris"), t("Klientas"), t("Data"), t("Mokėjimo terminas"), t("Viso"), t("Apmokėta"), t("Išsiųsta"), "PDF"]}
        rows={invoices.map((invoice, i) => ({
          key: invoice.number,
          part: i ? undefined : "invoice0",
          cells: [
            <Check key="check" part={i ? undefined : "check"} />,
            invoice.number,
            invoice.client,
            invoice.date,
            invoice.due,
            invoice.total,
            <em key="paid" className={list.done} data-on={invoice.paid ? "" : undefined}><Shape name="check" size={11} color="#fff" /></em>,
            <em key="sent" className={list.done} data-part={i ? undefined : "sent"} data-on={i ? "" : undefined}><Shape name="check" size={11} color="#fff" /></em>,
            <em key="pdf" className={list.pdf} data-part={i ? undefined : "pdf"}><Shape name="file" size={18} /></em>,
          ],
        }))}
      />
    </System>
  );
}

function InvoiceWindow() {
  const t = useT();
  return (
    <div className={ui.window} data-part="invoice">
      <p>
        <strong>{t("Sąskaita #DEMO-0012")}</strong>
        <span>{t("Kliento užsakymai: KL-7301, KL-7289")}</span>
      </p>
      <div className={styles.fields}>
        {[[t("Klientas"), "Demo Handel GmbH"], [t("Data"), "2027-01-18"], [t("Mokėjimo terminas"), "2027-02-17"]].map(([label, value]) => (
          <div key={label}><span>{label}</span><strong>{value}</strong></div>
        ))}
      </div>
      <strong className={styles.title}>{t("Sąskaitos eilutės")}</strong>
      <div className={styles.line} data-on=""><span>{t("Pavadinimas")}</span><span>{t("Kiekis")}</span><span>{t("PVM")}</span><span>{t("Viso")}</span></div>
      {lines.map((line, i) => (
        <div key={line.order} className={styles.line} data-part={`line${i}`}>
          <span>{t("Transporto paslaugos")}{" "}<em>{line.order}, {line.route}</em></span>
          <span>1</span>
          <span>0.00</span>
          <span>{money(line.price)}</span>
        </div>
      ))}
      <div className={styles.total}>
        <span>{t("Viso")}{" "}<b data-part="sum">0.00</b></span>
        <span>{t("PVM")}{" "}<b>0.00</b></span>
        <span>{t("Viso kaina")}{" "}<strong><b data-part="total">0.00</b> EUR</strong></span>
        <i data-part="save">{t("Išsaugoti")}</i>
      </div>
    </div>
  );
}

function InvoicePaper() {
  const t = useT();
  return (
    <div className={`${paper.paper} ${styles.paper}`} data-part="paper">
      <header>
        <span className={paper.logo}>{t("Jūsų logotipas")}</span>
        <div>
          <strong>{t("Demo vežėjas, UAB")}</strong><br />
          {t("Pavyzdžio g. 1, Vilnius, Lietuva")}<br />
          {t("PVM kodas: LT000000000")}
        </div>
      </header>
      <div className={styles.buyer}>
        <div>{t("Pirkėjas:")}<br /><strong>Demo Handel GmbH</strong><br />{t("Hannover, Vokietija")}</div>
        <div>
          <strong>{t("PVM Sąskaita-faktūra Nr.: DEMO-0012")}</strong><br />
          {t("Sąskaitos data: 2027-01-18")}<br />
          {t("Apmokėti iki: 2027-02-17")}
        </div>
      </div>
      <div className={styles.printed} data-head=""><strong>{t("Pavadinimas")}</strong><strong>{t("Kiekis")}</strong><strong>{t("PVM")}</strong><strong>{t("Suma")}</strong></div>
      {lines.map((line) => (
        <div key={line.order} className={styles.printed}>
          <span>{t("Transporto paslaugos")}<br />{line.route}</span><span>1</span><span>0.00</span><span>{money(line.price)}</span>
        </div>
      ))}
      <div className={styles.sums}>
        {t("Viso kaina be PVM")}<span>1500.00</span>
        {t("PVM 0%")}<span>0.00</span>
        <strong>{t("Viso kaina su PVM EUR")}</strong><strong>1500.00</strong>
      </div>
    </div>
  );
}

function Mail() {
  const t = useT();
  return (
    <div className={styles.mail} data-part="mail">
      <i><Shape name="send" size={20} color="#fff" /></i>
      <strong>{t("Sąskaita išsiųsta")}</strong>
      <span>Demo Handel GmbH</span>
      {[t("Sąskaita DEMO-0012.pdf"), t("Reiso dokumentai.pdf")].map((file, i) => (
        <em key={file} data-part={`attachment${i}`}><Shape name="file" size={16} color="#285aff" />{file}</em>
      ))}
    </div>
  );
}

/** Sąskaita: baigti užsakymai → viena sąskaita → PDF → laiškas klientui. */
export function InvoiceScene({ scene }: { scene: SceneText }) {
  return (
    <ScenePlayer scene={scene} timing={timing} wide={wide} compact={compact} paint={paint}>
      <Lists />
      <div className={ui.wash} data-part="wash" />
      <InvoiceWindow />
      <InvoicePaper />
      <Mail />
    </ScenePlayer>
  );
}
