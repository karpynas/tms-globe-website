import type { AssistSection } from "@/content/types";
import { Shape } from "@/components/scene/Shape";
import { TextLink } from "@/components/ui/TextLink";
import { Section, SectionHeading } from "./Section";
import styles from "./assist.module.css";

/** Vadybininko darbas: kairėje – kas jau veikia ir kas kuriama individualiai, dešinėje – vienos situacijos pavyzdys. */
export function Assist({ section }: { section: AssistSection }) {
  const { groups, desk } = section;
  return (
    <Section tone={section.tone} id={section.id}>
      <div className={styles.split}>
        <div className={styles.text}>
          <SectionHeading title={section.title} lead={section.lead} />
          <div className={styles.groups}>
            {groups.map((group, i) => (
              <div key={group.title} data-kind={i === 0 ? "ready" : "custom"}>
                <h3>{group.title}</h3>
                <ul>
                  {group.items.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className={styles.stage} role="img" aria-label={desk.label}>
          <div className={styles.desk} aria-hidden="true">
            <p className={styles.tag}>{desk.tag}</p>
            <p className={styles.caption}>{desk.doneTitle}</p>
            <ul className={styles.done}>
              {desk.done.map((item) => (
                <li key={item}>
                  <i><Shape name="check" size={11} /></i>
                  {item}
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
