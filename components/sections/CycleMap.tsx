"use client";

import { useState } from "react";
import type { CycleSection } from "@/content/types";
import { Shape } from "@/components/scene/Shape";
import { Icon } from "@/components/ui/Icon";
import { useT } from "@/lib/i18n/client";
import { Section, SectionHeading } from "./Section";
import styles from "./cycle.module.css";

/** Uždaras ciklas brėžinio taškais: viršuje eiga į dešinę, apačioje – atgal į kairę. */
const box = { width: 1232, height: 440 };
const track = "M160 100H1072A120 120 0 0 1 1072 340H160A120 120 0 0 1 160 100Z";
const columns = [246, 616, 986];
const percent = (value: number, of: number) => `${(value / of) * 100}%`;

/** Valdymo ciklas: linija – sistemos ir AI darbas, langeliai viduje – žmogaus sprendimai. */
export function CycleMap({ section }: { section: CycleSection }) {
  const t = useT();
  const [playing, setPlaying] = useState(true);
  const half = section.steps.length / 2;
  return (
    <Section tone={section.tone} id={section.id}>
      <SectionHeading title={section.title} lead={section.lead} />
      <div className={styles.panel}>
        <div className={styles.map} data-paused={playing ? undefined : ""}>
          <svg viewBox={`0 0 ${box.width} ${box.height}`} aria-hidden="true">
            {columns.map((x) => <path key={x} className={styles.spoke} d={`M${x} 114V326`} />)}
            <path className={styles.track} d={track} />
            <path className={styles.runner} d={track} pathLength="100" />
            <path className={styles.arrow} d="M1185 214l7 8 7-8M33 226l7-8 7 8" />
          </svg>
          <ol>
            {section.steps.map((step, i) => {
              const top = i < half;
              const x = columns[top ? i : section.steps.length - 1 - i];
              return (
                <li key={step.title} data-side={top ? "top" : "bottom"} style={{ "--x": percent(x, box.width), "--y": percent(top ? 100 : 340, box.height) } as React.CSSProperties}>
                  <p className={styles.step}>
                    <strong>{step.title}</strong>
                    {step.text}
                  </p>
                  {step.decision && (
                    <p className={styles.decision}>
                      <Icon name="user" size={20} />
                      <span><small>{t("Sprendžia žmogus")}</small> {step.decision}</span>
                    </p>
                  )}
                </li>
              );
            })}
          </ol>
        </div>
        <div className={styles.legend}>
          <ul aria-hidden="true">
            <li>{t("Sistema, automatika ir AI")}</li>
            <li data-kind="human">{t("Žmogus")}</li>
          </ul>
          <button type="button" aria-label={playing ? t("Sustabdyti ciklo judesį") : t("Leisti ciklo judesį")} onClick={() => setPlaying(!playing)}>
            <Shape name={playing ? "pause" : "play"} size={14} />
          </button>
        </div>
      </div>
      <p className={styles.note}>{section.note}</p>
    </Section>
  );
}
