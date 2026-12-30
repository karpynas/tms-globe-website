"use client";

import { useT } from "@/lib/i18n/client";
import { msg } from "@/lib/i18n/msg";
import type { SceneText } from "@/content/types";
import styles from "./profit.module.css";
import { type PaintArgs, ScenePlayer } from "./ScenePlayer";
import { Shape } from "./Shape";
import { System } from "./SystemList";
import { progress, type SceneLayout } from "./timeline";
import ui from "./ui.module.css";

/* Sumos – iš to paties ataskaitos pavyzdžio kaip „Finansų ir pelningumo“ puslapyje, vilkikas ir laikotarpis demonstraciniai.
   Eilutės – kaip sistemos formuojamoje vilkiko ataskaitoje. */
const groups = [
  { title: msg("Kuras"), rows: [[msg("Užpilta"), "3 056,04 l"], [msg("Reiso atstumas"), "10 000 km"]], label: msg("Išleista kurui"), total: 4200.28, start: 5.5 },
  { title: msg("Kelių ir kitos išlaidos"), rows: [[msg("Kelių mokesčiai"), "310,95"], [msg("Paslaugos"), "165,16"], [msg("Remontai"), "100,00"]], label: msg("Iš viso išlaidų"), total: 576.11, start: 7.1 },
  { title: msg("Vairuotojas"), rows: [[msg("Dienų skaičius"), "27"], [msg("Dienos darbo kaina"), "80,00"]], label: msg("Atlyginimas"), total: 2160, start: 8.7 },
  { title: msg("Klientų užsakymai"), rows: [[msg("Kiekis"), "11"], [msg("Krauti km"), "7 500"]], label: msg("Iš viso pajamų"), total: 9550, start: 11.4 },
];
const [fuel, roads, driver, orders] = groups;
const costs = [fuel, roads, driver];
const trucks = ["DEM101", "DEM102", "DEM103"];
const money = (value: number) => `${value.toFixed(2).replace(".", ",").replace(/\B(?=(\d{3})+,)/g, " ")} EUR`;

const timing = { duration: 21, stillTime: 20, stepStarts: [0, 5, 11, 14.8] };

const wide: SceneLayout = {
  width: 860,
  height: 420,
  camera: [[0.8, 0.878, 0, 0], [1.6, 1.35, 0, 48]],
  cursor: [[1, 480, 340], [1.8, 250, 134], [2.1, 250, 134], [2.6, 250, 180], [2.8, 250, 180], [3.2, 250, 226], [3.4, 250, 226], [3.8, 210, 332], [4, 210, 332], [4.5, 460, 226], [5, 460, 226]],
};
const compact: SceneLayout = {
  width: 320,
  height: 320,
  camera: [[0.8, 0.5, 0, 0], [1.6, 0.86, 10, 44]],
  cursor: [[1, 340, 340], [1.8, 250, 134], [2.1, 250, 134], [2.6, 250, 180], [2.8, 250, 180], [3.2, 250, 226], [3.4, 250, 226], [3.8, 210, 332], [4, 210, 332], [4.5, 120, 280], [5, 120, 280]],
};
const clicks = [2, 2.7, 3.3, 3.95, 4.75];

function paint({ parts, time, show, t }: PaintArgs<SceneLayout>) {
  const within = (from: number, to: number) => time > from && time < to;
  const fill = (part: string, value: string, from: number, empty = "") => {
    parts[part].textContent = time > from ? value : empty;
    parts[part].toggleAttribute("data-value", time > from);
  };

  show("fromField", within(2, 2.7));
  fill("from", "2027-01-04", 2.2);
  show("untilField", within(2.7, 3.3));
  fill("until", "2027-01-31", 2.9);
  show("trucks", within(3.3, 4));
  show("truck2", within(3.7, 4));
  fill("truck", "DEM103", 3.95, t("Pasirinkti"));
  show("save", time > 4);

  show("wash", time > 5);
  show("report", time > 5);
  const counted = groups.map((group) => progress(time, group.start + 0.4, group.start + 1.4));
  groups.forEach((group, i) => {
    show(`group${i}`, time > group.start);
    show(`rows${i}`, time > group.start + 0.3);
    parts[`total${i}`].textContent = money(group.total * counted[i]);
  });

  // Juostos: išlaidos susideda viena po kitos, pajamos – per visą plotį, likusi dalis – skirtumas.
  const spent = costs.map((group, i) => group.total * counted[i]);
  spent.forEach((value, i) => (parts[`cost${i}`].style.width = `${(value / orders.total) * 100}%`));
  parts.costs.textContent = money(spent.reduce((sum, value) => sum + value, 0));
  const earned = counted[3];
  parts.income.style.width = `${earned * 100}%`;
  parts.incomes.textContent = money(orders.total * earned);
  show("incomeRow", time > orders.start);
  show("rest", time > 15);
  show("result", time > 15.4);

  return {
    cursor: within(1.1, 5.1),
    pressed: clicks.some((click) => within(click - 0.08, click + 0.12)),
  };
}

function Form() {
  const t = useT();
  return (
    <System page={t("Ataskaitos")}>
      <div className={styles.form}>
        <strong>{t("Vilkiko ataskaita")}</strong>
        <span>{t("Nuo:")}</span>
        <div data-part="fromField"><span data-part="from" /><Shape name="date" size={15} /></div>
        <span>{t("Iki:")}</span>
        <div data-part="untilField"><span data-part="until" /><Shape name="date" size={15} /></div>
        <span>{t("Vilkikas:")}</span>
        <div data-select=""><span data-part="truck">{t("Pasirinkti")}</span></div>
        <i className={styles.save} data-part="save">{t("Išsaugoti")}</i>
      </div>
      <div className={`${ui.list} ${styles.trucks}`} data-part="trucks">
        {trucks.map((truck, i) => <span key={truck} data-part={i === 2 ? "truck2" : undefined}>{truck}</span>)}
      </div>
    </System>
  );
}

function Report() {
  const t = useT();
  return (
    <div className={ui.window} data-part="report">
      <p>
        <strong>{t("Vilkiko ataskaita")}</strong>
        <span>DEM103 · 2027-01-04 – 2027-01-31</span>
      </p>
      <div className={styles.groups}>
        {groups.map((group, i) => (
          <div key={group.title} className={styles.group} data-part={`group${i}`} data-tint={i}>
            <strong>{t(group.title)}</strong>
            <div data-part={`rows${i}`}>
              {group.rows.map(([label, value]) => <p key={label}>{t(label)}<span>{value}</span></p>)}
            </div>
            <p className={styles.sum}>{t(group.label)}<b data-part={`total${i}`}>{money(0)}</b></p>
          </div>
        ))}
      </div>
      <div className={styles.bars}>
        <span>{t("Išlaidos")}</span>
        <div>
          {costs.map((group, i) => <i key={group.title} data-part={`cost${i}`} data-tint={i} />)}
          <i className={styles.rest} data-part="rest">{t("Skirtumas")}</i>
        </div>
        <b data-part="costs">{money(0)}</b>
      </div>
      <div className={`${styles.bars} ${styles.income}`} data-part="incomeRow">
        <span>{t("Pajamos")}</span>
        <div><i data-part="income" data-tint="3" /></div>
        <b data-part="incomes">{money(0)}</b>
      </div>
      <div className={styles.result} data-part="result">
        {t("Pajamų ir išlaidų skirtumas")}{" "}<strong>{money(orders.total - costs.reduce((sum, group) => sum + group.total, 0))}</strong>
      </div>
    </div>
  );
}

/** Pelningumas: vilkikas ir laikotarpis → išlaidos → pajamos → skirtumas. */
export function ProfitScene({ scene }: { scene: SceneText }) {
  return (
    <ScenePlayer scene={scene} timing={timing} wide={wide} compact={compact} paint={paint}>
      <Form />
      <div className={ui.wash} data-part="wash" />
      <Report />
    </ScenePlayer>
  );
}
