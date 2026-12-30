import styles from "./list.module.css";
import { Shape } from "./Shape";

/** Pervežimų ir klientų užsakymų būsenos – kaip sistemoje. */
export const statuses = {
  new: "Naujas",
  approved: "Patvirtintas",
  loaded: "Pakrautas",
  unloaded: "Iškrautas",
  completed: "Baigtas",
  invoiced: "Išrašyta sąskaita",
};
export type StatusName = keyof typeof statuses;

/* Demonstraciniai duomenys: „Vykdymo“ ir „Dokumentų“ skirtukų pervežimai. */
export const transportOrders: { code: string; from: string; load: string[]; to: string; unload: string[]; status: StatusName; truck: string }[] = [
  { code: "R27010020", from: "3542 Utrecht, Nyderlandai", load: ["2027-01-14", "FIX 08:00"], to: "30419 Hannover, Vokietija", unload: ["2027-01-15", "FIX 08:00"], status: "new", truck: "DEM103/SEM103" },
  { code: "R27010012", from: "52367 Kaunas, Lietuva", load: ["2027-01-13", "08:00 - 12:00"], to: "85748 München, Vokietija", unload: ["2027-01-15", "10:00 - 14:00"], status: "loaded", truck: "DEM101/SEM101" },
  { code: "R27010011", from: "02241 Vilnius, Lietuva", load: ["2027-01-12", "10:00 - 14:00"], to: "198 00 Praha, Čekija", unload: ["2027-01-14", "10:00 - 14:00"], status: "unloaded", truck: "DEM104/SEM104" },
  { code: "R27010010", from: "02241 Vilnius, Lietuva", load: ["2027-01-11", "08:00 - 12:00"], to: "3011 Rotterdam, Nyderlandai", unload: ["2027-01-13", "10:00 - 14:00"], status: "completed", truck: "DEM103/SEM103" },
  { code: "R27010009", from: "198 00 Praha, Čekija", load: ["2027-01-10", "10:00 - 14:00"], to: "02241 Vilnius, Lietuva", unload: ["2027-01-12", "08:00 - 12:00"], status: "completed", truck: "DEM102/SEM102" },
];
export const transportHeads = ["", "Vidinis kodas", "Pakrovimo vieta", "Pakrovimo data", "Iškrovimo vieta", "Iškrovimo data", "Būsena"];

export function setStatus(element: HTMLElement, name: StatusName) {
  element.dataset.status = name;
  element.textContent = statuses[name];
}

export function Status({ name, part }: { name: StatusName; part?: string }) {
  return <b className={styles.status} data-status={name} data-part={part}>{statuses[name]}</b>;
}

export function Check({ part }: { part?: string }) {
  return <i className={styles.check} data-part={part}><Shape name="check" size={11} color="#fff" /></i>;
}

export function TwoLines({ lines }: { lines: string[] }) {
  return <>{lines[0]}<br />{lines[1]}</>;
}

/** Sistemos puslapis su meniu; jį judina vaizdo kamera. */
export function System({ page, children }: { page: string; children: React.ReactNode }) {
  return (
    <div className={styles.world} data-part="world">
      {children}
      <div className={styles.menu}>
        {["Pagrindinis", "Užsakymai", "Pervežimai", "Finansai", "Vairuotojų veikla", "Remontai", "Ataskaitos", "Nustatymai"].map((item) => (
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
  return (
    <div className={styles.list} data-part={part} style={{ "--columns": columns } as React.CSSProperties}>
      <div className={styles.search}>Ieškoti</div>
      <div className={styles.button} style={{ left: 214, width: 84 }}>Filtras</div>
      {action && (
        <div className={`${styles.button} ${styles.action}`} data-part={action.part} style={{ left: 310, width: action.width }}>{action.label}</div>
      )}
      <div className={styles.table}>
        <div className={styles.heads}>
          {heads.map((item, i) => <span key={i}>{item}</span>)}
        </div>
        {rows.map((row) => (
          <div key={row.key} className={styles.row} data-part={row.part}>
            {row.cells.map((cell, i) => (typeof cell === "string" ? <span key={i}>{cell}</span> : cell))}
          </div>
        ))}
      </div>
    </div>
  );
}
