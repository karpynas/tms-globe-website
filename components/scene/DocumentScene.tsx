"use client";

import { useT } from "@/lib/i18n/client";
import { msg } from "@/lib/i18n/msg";
import type { SceneText } from "@/content/types";
import styles from "./document.module.css";
import list from "./list.module.css";
import paper from "./paper.module.css";
import { type PaintArgs, ScenePlayer } from "./ScenePlayer";
import { Shape } from "./Shape";
import { Check, setStatus, Status, System, SystemList, transportHeads, transportOrders, TwoLines } from "./SystemList";
import { type SceneLayout, valuesAt } from "./timeline";
import ui from "./ui.module.css";

/* Demonstraciniai duomenys: tas pats pervežimas kaip „Vykdymo“ skirtuke.
   Sutarties eilutės ir dokumentų grupės – kaip sistemoje; įkėlus CMR, pervežimas tampa baigtas. */
const contract = [
  { label: msg("Vežėjas"), value: msg("Demo vežėjas, UAB") },
  { label: msg("Transportas"), value: "DEM103 / SEM103" },
  { label: msg("Pasikrovimas"), value: "2027-01-14, FIX 08:00", more: "Industrieweg 12, 3542 Utrecht" },
  { label: msg("Išsikrovimas"), value: "2027-01-15, FIX 08:00", more: "Hafenstraße 8, 30419 Hannover" },
  { label: msg("Krovinys"), value: "24.0 t, 13.6 LDM" },
];
const groups = ["CMR", msg("Eksporto deklaracija"), msg("Palečių lapas"), msg("Kita")];
const files = [
  { title: msg("Kliento užsakymas"), text: msg("Prisegamas originalas") },
  { title: msg("Sutartis vežėjui"), text: msg("Parengiama iš užsakymo") },
  { title: msg("CMR važtaraštis"), text: msg("Įkeliamas prie pervežimo") },
];

const timing = { duration: 20.6, stillTime: 19.5, stepStarts: [0, 3.6, 9.6, 14.8] };

/** file – kur ekrane guli failas, kol jo nepaima žymeklis. */
type Layout = SceneLayout & { file: readonly [number, number] };

const wide: Layout = {
  width: 860,
  height: 420,
  camera: [[0.9, 0.878, 0, 0], [1.9, 1, 0, 40]],
  cursor: [[1.3, 460, 400], [2.7, 822, 180], [3.4, 822, 180], [9.6, 740, 420], [10.6, 672, 382], [11, 672, 382], [12.4, 262, 146], [12.8, 262, 146], [13.6, 400, 330]],
  file: [622, 328],
};
const compact: Layout = {
  width: 320,
  height: 320,
  camera: [[0.7, 0.5, 0, 0], [1.6, 0.86, 0, 40], [1.9, 0.86, 0, 40], [2.6, 0.86, 490, 40]],
  cursor: [[1.3, 460, 330], [2.7, 822, 180], [3.4, 822, 180], [9.6, 790, 390], [10.6, 740, 362], [11, 740, 362], [12.4, 690, 122], [12.8, 690, 122], [13.6, 740, 250]],
  file: [170, 266],
};
const clicks = [3.2, 10.8, 12.5];

function paint({ parts, time, layout, show, t }: PaintArgs<Layout>) {
  const within = (from: number, to: number) => time > from && time < to;

  show("row", time > 2.5);
  show("pdf", time > 2.9);
  show("wash", time > 3.6);

  // Sutartis pildoma iš užsakymo: eilutė po eilutės.
  show("source", within(3.6, 9.6));
  show("paper", within(3.9, 9.6));
  contract.forEach((_, i) => {
    const start = 4.7 + i * 0.7;
    show(`source${i}`, within(start - 0.2, start + 0.6));
    show(`line${i}`, time > start);
  });

  // CMR nutempiamas ant savo eilutės.
  const dropped = time > 12.6;
  show("order", within(9.6, 14.8));
  setStatus(parts.status, time > 13.1 ? "completed" : "unloaded", t);
  show("target", within(11.7, 12.9));
  parts.cmr.textContent = dropped ? "CMR.pdf" : t("Nėra įkelta");
  parts.cmr.toggleAttribute("data-file", dropped);
  const [zoom, x, y] = valuesAt(layout.camera, time);
  const [cursorX, cursorY] = valuesAt(layout.cursor, time);
  const [left, top] = time > 10.8 ? [(cursorX - x) * zoom - 40, (cursorY - y) * zoom - 14] : layout.file;
  parts.file.style.transform = `translate(${left}px, ${top}px)`;
  show("file", within(9.9, 12.6));

  show("files", time > 14.8);
  files.forEach((_, i) => show(`file${i}`, time > 15.2 + i * 0.5));

  return {
    cursor: within(1.4, 3.8) || within(9.8, 13.9),
    pressed: within(10.8, 12.6) || clicks.some((click) => within(click - 0.08, click + 0.12)),
  };
}

function Orders() {
  const t = useT();
  return (
    <System page={t("Pervežimai")}>
      <SystemList
        columns="20px 82px 164px 96px 172px 96px 98px 40px"
        heads={[...transportHeads, "PDF"]}
        rows={transportOrders.map((order, i) => ({
          key: order.code,
          part: i ? undefined : "row",
          cells: [
            <Check key="check" />,
            order.code,
            order.from,
            <span key="load"><TwoLines lines={order.load} /></span>,
            order.to,
            <span key="unload"><TwoLines lines={order.unload} /></span>,
            <Status key="status" name={i ? order.status : "approved"} />,
            <em key="pdf" className={list.pdf} data-part={i ? undefined : "pdf"}><Shape name="file" size={18} /></em>,
          ],
        }))}
      />
    </System>
  );
}

function Contract() {
  const t = useT();
  return (
    <>
      <div className={styles.source} data-part="source">
        <strong>{t("Užsakymas #R27010020")}</strong>
        {contract.map((row, i) => (
          <div key={row.label} data-part={`source${i}`}>
            <span>{t(row.label)}</span>
            {t(row.more ?? row.value)}
          </div>
        ))}
      </div>
      <div className={`${paper.paper} ${styles.contract}`} data-part="paper">
        <header>
          <span className={paper.logo}>{t("Jūsų logotipas")}</span>
          <div>
            <strong>{t("VIENKARTINĖ KROVINIO PERVEŽIMO SUTARTIS NR.: R27010020")}</strong>
            {t("Data: 2027-01-12")}
          </div>
        </header>
        {contract.map((row, i) => (
          <div key={row.label} className={styles.line}>
            <strong>{t(row.label)}:</strong>
            <span data-part={`line${i}`}>{t(row.value)}{row.more && <><br />{row.more}</>}</span>
          </div>
        ))}
      </div>
    </>
  );
}

function OrderWindow() {
  const t = useT();
  return (
    <div className={ui.window} data-part="order">
      <p>
        <strong>{t("Užsakymas #R27010020")}</strong>
        <Status name="unloaded" part="status" />
        <span>DEM103 / SEM103</span>
      </p>
      <div className={styles.documents}>
        <div>
          <strong>{t("Dokumentai")}</strong>
          {groups.map((group, i) => (
            <div key={group} className={styles.group} data-part={i ? undefined : "target"}>
              <span>{t(group)}:</span>
              <em data-part={i ? undefined : "cmr"}>{t("Nėra įkelta")}</em>
            </div>
          ))}
        </div>
        <div className={styles.drop}>
          {t("Įkelti arba įmesti dokumentus čia")}
          <span>{t("Galima prisegti tik 3 dokumentus")}</span>
        </div>
      </div>
    </div>
  );
}

function Files() {
  const t = useT();
  return (
    <div className={ui.window} data-part="files">
      <p>
        <strong>{t("Užsakymas #R27010020")}</strong>
        <Status name="completed" />
        <span>DEM103 / SEM103</span>
      </p>
      <div className={styles.files}>
        {files.map((file, i) => (
          <div key={file.title} data-part={`file${i}`}>
            <i><Shape name="file" size={34} color="#285aff" /><u /><u /><u /><u /></i>
            <strong>{t(file.title)}</strong>
            <span>{t(file.text)}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/** Dokumentai: pervežimas sąraše → sutartis vežėjui → CMR prie užsakymo → visi failai kartu. */
export function DocumentScene({ scene }: { scene: SceneText }) {
  return (
    <ScenePlayer scene={scene} timing={timing} wide={wide} compact={compact} paint={paint}>
      <Orders />
      <div className={ui.wash} data-part="wash" />
      <Contract />
      <OrderWindow />
      <Files />
      <div className={styles.file} data-part="file"><Shape name="file" size={16} color="#285aff" />CMR.pdf</div>
    </ScenePlayer>
  );
}
