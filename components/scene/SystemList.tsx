import { useT } from "@/lib/i18n/client";
import type { Translate } from "@/lib/i18n/core";
import { msg } from "@/lib/i18n/msg";
import styles from "./list.module.css";
import { Shape } from "./Shape";

/** Pervežimų ir klientų užsakymų būsenos – kaip sistemoje. */
export const statuses = {
  new: msg("Naujas"),
  approved: msg("Patvirtintas"),
  loaded: msg("Pakrautas"),
  unloaded: msg("Iškrautas"),
  completed: msg("Baigtas"),
  invoiced: msg("Išrašyta sąskaita"),
};
export type StatusName = keyof typeof statuses;

/* Demonstraciniai duomenys: „Vykdymo“ ir „Dokumentų“ skirtukų pervežimai. */
export const transportOrders: { code: string; from: string; load: string[]; to: string; unload: string[]; status: StatusName; truck: string }[] = [
  { code: "R27010020", from: msg("3542 Utrecht, Nyderlandai"), load: ["2027-01-14", "FIX 08:00"], to: msg("30419 Hannover, Vokietija"), unload: ["2027-01-15", "FIX 08:00"], status: "new", truck: "DEM103/SEM103" },
  { code: "R27010012", from: msg("52367 Kaunas, Lietuva"), load: ["2027-01-13", "08:00 - 12:00"], to: msg("85748 München, Vokietija"), unload: ["2027-01-15", "10:00 - 14:00"], status: "loaded", truck: "DEM101/SEM101" },
  { code: "R27010011", from: msg("02241 Vilnius, Lietuva"), load: ["2027-01-12", "10:00 - 14:00"], to: msg("198 00 Praha, Čekija"), unload: ["2027-01-14", "10:00 - 14:00"], status: "unloaded", truck: "DEM104/SEM104" },
  { code: "R27010010", from: msg("02241 Vilnius, Lietuva"), load: ["2027-01-11", "08:00 - 12:00"], to: msg("3011 Rotterdam, Nyderlandai"), unload: ["2027-01-13", "10:00 - 14:00"], status: "completed", truck: "DEM103/SEM103" },
  { code: "R27010009", from: msg("198 00 Praha, Čekija"), load: ["2027-01-10", "10:00 - 14:00"], to: msg("02241 Vilnius, Lietuva"), unload: ["2027-01-12", "08:00 - 12:00"], status: "completed", truck: "DEM102/SEM102" },
];
export const transportHeads = ["", msg("Vidinis kodas"), msg("Pakrovimo vieta"), msg("Pakrovimo data"), msg("Iškrovimo vieta"), msg("Iškrovimo data"), msg("Būsena")];

export function setStatus(element: HTMLElement, name: StatusName, t: Translate) {
  element.dataset.status = name;
  element.textContent = t(statuses[name]);
}

export function Status({ name, part }: { name: StatusName; part?: string }) {
  const t = useT();
  return <b className={styles.status} data-status={name} data-part={part}>{t(statuses[name])}</b>;
}

export function Check({ part }: { part?: string }) {
  return <i className={styles.check} data-part={part}><Shape name="check" size={11} color="#fff" /></i>;
}

export function TwoLines({ lines }: { lines: string[] }) {
  return <>{lines[0]}<br />{lines[1]}</>;
}

/** Sistemos puslapis su meniu; jį judina vaizdo kamera. */
export function System({ page, children }: { page: string; children: React.ReactNode }) {
  const t = useT();
  return (
    <div className={styles.world} data-part="world">
      {children}
      <div className={styles.menu}>
        {[t("Pagrindinis"), t("Užsakymai"), t("Pervežimai"), t("Finansai"), t("Vairuotojų veikla"), t("Remontai"), t("Ataskaitos"), t("Nustatymai")].map((item) => (
          <span key={item} data-current={item === page || undefined}>{item}</span>
        ))}
      </div>
    </div>
  );
}

type Props = {
  /** Sąrašas, kuris parodomas vėliau. */
  part?: string;
  /** Mygtukas, atsirandantis pažymėjus eilutę. */
  action?: { label: string; width: number; part: string };
  columns: string;
  heads: string[];
  rows: { key: string; part?: string; cells: React.ReactNode[] }[];
};

export function SystemList({ part, action, columns, heads, rows }: Props) {
  const t = useT();
  return (
    <div className={styles.list} data-part={part} style={{ "--columns": columns } as React.CSSProperties}>
      <div className={styles.search}>{t("Ieškoti")}</div>
      <div className={styles.button} style={{ left: 214, width: 84 }}>{t("Filtras")}</div>
      {action && (
        <div className={`${styles.button} ${styles.action}`} data-part={action.part} style={{ left: 310, width: action.width }}>{t(action.label)}</div>
      )}
      <div className={styles.table}>
        <div className={styles.heads}>
          {heads.map((item, i) => <span key={i}>{t(item)}</span>)}
        </div>
        {rows.map((row) => (
          <div key={row.key} className={styles.row} data-part={row.part}>
            {row.cells.map((cell, i) => (typeof cell === "string" ? <span key={i}>{t(cell)}</span> : cell))}
          </div>
        ))}
      </div>
    </div>
  );
}
