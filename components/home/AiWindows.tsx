import type { ChatWindowText, OrderWindowText } from "@/content/types";
import styles from "./aiWindows.module.css";

/* Nejudantys kortelių vaizdai. Matmenys – „em“, todėl langas keičia mastelį kartu su kortele. */
const paths = {
  check: "M3 8.500l3.200 3.200L13 4.800",
  menu: "M2.500 5h11M2.500 11h7",
  edit: "M8 3H4a1.500 1.500 0 0 0-1.500 1.500V12A1.500 1.500 0 0 0 4 13.500h7.500A1.500 1.500 0 0 0 13 12V8M6 10l.500-2.200L12 2.300l1.700 1.700-5.500 5.500z",
  search: "M7 12A5 5 0 1 0 7 2a5 5 0 0 0 0 10zM10.700 10.700 14 14",
  plus: "M8 3v10M3 8h10",
  up: "M8 13V3.500M4 7.200 8 3.200l4 4",
  data: "M2.500 4c0-1.100 2.500-2 5.500-2s5.500.900 5.500 2-2.500 2-5.500 2-5.500-.900-5.500-2zM2.500 4v8c0 1.100 2.500 2 5.500 2s5.500-.900 5.500-2V4M2.500 8c0 1.100 2.500 2 5.500 2s5.500-.900 5.500-2",
};
const Line = ({ name }: { name: keyof typeof paths }) => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.600" strokeLinecap="round" strokeLinejoin="round">
    <path d={paths[name]} />
  </svg>
);

const Frame = ({ label, className, children }: { label: string; className: string; children: React.ReactNode }) => (
  <div className={styles.frame} role="img" aria-label={label} data-nosnippet="">
    <div className={`${styles.window} ${className}`} aria-hidden="true">
      {children}
    </div>
  </div>
);

/** Sistemos skirtukas „DI užsakymai“: dokumentas ir iš jo užpildyti laukai. */
export function OrderWindow({ text }: { text: OrderWindowText }) {
  return (
    <Frame label={text.label} className={styles.system}>
      <div className={styles.bar}>
        <strong>{text.title}</strong>
        {text.tabs.map((tab) => <span key={tab}>{tab}</span>)}
      </div>
      <div className={styles.document}>
        <p><mark>PDF</mark>{text.document.title}</p>
        {text.document.lines.map(([label, value]) => (
          <div key={label}>{label}<span>{value}</span></div>
        ))}
        <i /><i />
      </div>
      <div className={styles.form}>
        <strong>{text.form.title}</strong>
        {text.form.fields.map(([label, value], i) => (
          <div key={i}>{label}<span>{value}<Line name="check" /></span></div>
        ))}
        <b>{text.form.confirm}</b>
      </div>
    </Frame>
  );
}

/** Įprastas AI asistento pokalbio langas, be jokio konkretaus gamintojo ženklų. */
export function ChatWindow({ text }: { text: ChatWindowText }) {
  return (
    <Frame label={text.label} className={styles.chat}>
      <div className={styles.rail}>
        <Line name="menu" /><Line name="edit" /><Line name="search" />
      </div>
      <div className={styles.talk}>
        <strong>{text.title}</strong>
        <p className={styles.question}>{text.question}</p>
        <div className={styles.answer}>
          <span className={styles.source}><Line name="data" />{text.source}</span>
          <p>{text.answer}</p>
          <div className={styles.rows}>
            {[text.columns, ...text.rows].map((row) => (
              <div key={row[0]}>{row.map((cell) => <span key={cell}>{cell}</span>)}</div>
            ))}
          </div>
        </div>
        <div className={styles.composer}>
          <Line name="plus" />{text.placeholder}<i><Line name="up" /></i>
        </div>
      </div>
    </Frame>
  );
}
