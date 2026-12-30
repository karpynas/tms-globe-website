"use client";

import { useT } from "@/lib/i18n/client";
import { msg } from "@/lib/i18n/msg";
import type { SceneText } from "@/content/types";
import styles from "./chat.module.css";
import { type PaintArgs, ScenePlayer } from "./ScenePlayer";
import { progress, type SceneLayout } from "./timeline";

/* Įprastas AI pokalbio langas be gamintojo ženklų. Klausimai – tik tokie, į kuriuos AI jungtis gali atsakyti
   iš užsakymų: pajamos, planuotos išlaidos, maršrutai, tušti kilometrai ir iškrovimo pašto kodai (regionas – šalis ir du pirmi skaitmenys). Duomenys demonstraciniai. */
const questions = [
  msg("Kurie klientai šį ketvirtį pelningiausi ir kokie jų maršrutai?"),
  msg("Iš kurių regionų vilkikai nuvažiuoja daugiausia tuščių kilometrų?"),
];
const clients = [
  ["Demo Handel GmbH", msg("Vilnius – Hamburgas"), "6 840 €"],
  ["Demo Logistik BV", msg("Kaunas – Roterdamas"), "5 120 €"],
  ["Demo Trans SRL", msg("Klaipėda – Milanas"), "3 970 €"],
];
const regions = [
  { name: "FR57", orders: msg("14 užsakymų"), km: "2 480 km", share: 1 },
  { name: "DE95", orders: msg("11 užsakymų"), km: "1 650 km", share: 0.67 },
  { name: "ES08", orders: msg("6 užsakymai"), km: "1 210 km", share: 0.49 },
];

const timing = { duration: 18.4, stillTime: 7.5, stepStarts: [0, 3.5, 9.2, 12] };

/** lift – kiek įvesties laukas pakeltas, kol pokalbis dar tuščias. */
type ChatLayout = SceneLayout & { lift: number };
const still = { camera: [[0, 1, 0, 0]], cursor: [[0, 0, 0]] } as const;
const wide: ChatLayout = { ...still, width: 680, height: 440, lift: 132 };
const compact: ChatLayout = { ...still, width: 320, height: 320, lift: 96 };

/** Kiekvieno klausimo rašymo, išsiuntimo ir atsakymo pradžia. */
const turns = [
  { type: 0.7, typed: 3.1, send: 3.5, answer: 5 },
  { type: 9.2, typed: 11.4, send: 11.8, answer: 13.4 },
];

function paint({ parts, time, layout, show, t }: PaintArgs<ChatLayout>) {
  const active = turns.findIndex((turn) => time < turn.send);
  const turn = turns[active];
  const length = turn ? Math.round(progress(time, turn.type, turn.typed) * t(questions[active]).length) : 0;
  parts.typed.textContent = turn ? t(questions[active]).slice(0, length) : "";
  show("placeholder", length === 0);
  show("caret", length > 0);
  show("ready", length > 0);
  show("sendPressed", turns.some(({ send }) => time > send - 0.15 && time < send));

  const start = 1 - (1 - progress(time, turns[0].send, turns[0].send + 0.6)) ** 3;
  parts.composer.style.transform = `translateY(${-layout.lift * (1 - start)}px)`;
  show("greeting", time < turns[0].send);

  turns.forEach(({ send, answer }, i) => {
    show(`question${i}`, time > send + 0.1);
    show(`status${i}`, time > send + 0.5);
    show(`dot${i}`, time < answer);
    parts[`statusText${i}`].textContent = time < answer ? t("Tikrinu TMS Globe duomenis") : t("Duomenys iš TMS Globe");
    show(`lead${i}`, time > answer + 0.1);
    for (let row = 0; row < 3; row++) show(`row${i}${row}`, time > answer + 0.6 + row * 0.35);
  });
  regions.forEach((region, row) => {
    const from = turns[1].answer + 0.7 + row * 0.35;
    const grown = 1 - (1 - progress(time, from, from + 0.9)) ** 3;
    parts[`bar${row}`].style.transform = `scaleX(${region.share * grown})`;
  });

  const scroll = 1 - (1 - progress(time, turns[1].send, turns[1].send + 0.7)) ** 3;
  parts.thread.style.transform = `translateY(${-parts.turn1.offsetTop * scroll}px)`;
  return { cursor: false, pressed: false };
}

const Line = ({ d }: { d: string }) => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.500" strokeLinecap="round" strokeLinejoin="round">
    <path d={d} />
  </svg>
);

function Turn({ index, lead, children }: { index: number; lead: string; children: React.ReactNode }) {
  const t = useT();
  return (
    <div className={styles.turn} data-part={`turn${index}`}>
      <p className={styles.question} data-part={`question${index}`}>{t(questions[index])}</p>
      <p className={styles.status} data-part={`status${index}`}>
        <i data-part={`dot${index}`} />
        <span data-part={`statusText${index}`} />
      </p>
      <p className={styles.lead} data-part={`lead${index}`}>{lead}</p>
      {children}
    </div>
  );
}

/** AI pokalbis: klausimas apie klientus ir maršrutus → atsakymas → klausimas apie tuščius kilometrus → atsakymas. */
export function ChatScene({ scene }: { scene: SceneText }) {
  const t = useT();
  return (
    <ScenePlayer scene={scene} timing={timing} wide={wide} compact={compact} paint={paint}>
      <div className={styles.world} data-part="world">
        <div className={styles.rail}>
          <Line d="M2 3.500h12v9H2zM6 3.500v9" />
          <Line d="M8 3v10M3 8h10" />
          <Line d="M7 12A5 5 0 1 0 7 2a5 5 0 0 0 0 10zM10.700 10.700 14 14" />
          <Line d="M2.500 3.500h11v7.500H7L4 13.500V11H2.500z" />
        </div>
        <div className={styles.page}>
          <div className={styles.view}>
            <div className={styles.thread} data-part="thread">
              <Turn index={0} lead={t("Pajamos atėmus planuotas išlaidas:")}>
                <div className={styles.clients}>
                  {clients.map(([client, route, profit], i) => (
                    <div key={client} data-part={`row0${i}`}><b>{client}</b><span>{t(route)}</span><strong>{profit}</strong></div>
                  ))}
                </div>
              </Turn>
              <Turn index={1} lead={t("Tušti kilometrai nuo iškrovimo iki kito pakrovimo:")}>
                <div className={styles.regions}>
                  {regions.map((region, i) => (
                    <div key={region.name} data-part={`row1${i}`}>
                      <b>{region.name}</b><em>{t(region.orders)}</em><strong>{region.km}</strong>
                      <span><i data-part={`bar${i}`} /></span>
                    </div>
                  ))}
                </div>
              </Turn>
            </div>
          </div>
          <div className={styles.composer} data-part="composer">
            <p className={styles.greeting} data-part="greeting">{t("Ką norite sužinoti?")}</p>
            <div>
              <p><span data-part="typed" /><i data-part="caret" /><small data-part="placeholder">{t("Užduokite klausimą")}</small></p>
              <Line d="M8 3v10M3 8h10" />
              <b data-part="ready"><b data-part="sendPressed" /><Line d="M8 13V3.500M4 7.200 8 3.200l4 4" /></b>
            </div>
          </div>
        </div>
      </div>
    </ScenePlayer>
  );
}
