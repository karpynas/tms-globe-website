import type { AssistSection } from "@/content/types";
import { Shape } from "@/components/scene/Shape";
import { TextLink } from "@/components/ui/TextLink";
import { Section, SectionHeading } from "./Section";
import styles from "./assist.module.css";

/** Vadybininko darbas: kairėje – sritys, dešinėje – diena, kurioje rutina vyksta savaime, o žmogaus laukia vienas sprendimas. */
export function Assist({ section }: { section: AssistSection }) {
  const { areas, desk } = section;
  return (
    <Section tone={section.tone} id={section.id}>
      <div className={styles.split}>
        <div className={styles.text}>
          <SectionHeading title={section.title} lead={section.lead} />
          <ul className={styles.areas}>
            {areas.map((area) => (
              <li key={area.title}>
                <h3>{area.title}</h3>
                <p>{area.text}</p>
              </li>
            ))}
          </ul>
        </div>
        <div className={styles.stage} role="img" aria-label={desk.label}>
          <div className={styles.desk} aria-hidden="true">
            <p className={styles.caption}>{desk.doneTitle}</p>
            <ul className={styles.done}>
              {desk.done.map((item) => (
                <li key={item.title}>
                  <i><Shape name="check" size={11} /></i>
                  {item.title}
                  <span>{item.by}</span>
                </li>
              ))}
            </ul>
            <div className={styles.ask}>
              <p className={styles.caption}>{desk.askTitle}</p>
              <strong>{desk.ask}</strong>
              <ul>
                {desk.options.map((option, i) => <li key={option.title} data-picked={i === 0 ? "" : undefined}>{option.title}<span>{option.text}</span></li>)}
              </ul>
            </div>
          </div>
        </div>
      </div>
      <div className={styles.foot}>
        <p>{section.note}</p>
        <TextLink link={section.link} />
      </div>
    </Section>
  );
}
