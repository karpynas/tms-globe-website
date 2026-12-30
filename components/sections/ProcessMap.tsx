import type { ProcessMapSection } from "@/content/types";
import { Icon } from "@/components/ui/Icon";
import { Section, SectionHeading } from "./Section";
import styles from "./process.module.css";
import shared from "./sections.module.css";

/** Darbo eigos schema: juostos – kas dirba, langeliai – žingsniai, numeriai – vietos, kurias paaiškina sąrašas apačioje. */
export function ProcessMap({ section }: { section: ProcessMapSection }) {
  const { lanes, steps, findings } = section;
  const center = (index: number) => [index * 100 + 50, steps[index].lane * 100 + 50];
  const route = steps
    .slice(1)
    .map((step, i) => {
      const [x1, y1] = center(i);
      const [x2, y2] = center(i + 1);
      return `M${x1} ${y1}H${x1 + 50}V${y2}H${x2}`;
    })
    .join("");
  return (
    <Section tone={section.tone} id={section.id}>
      <SectionHeading title={section.title} lead={section.lead} />
      <div className={styles.map} style={{ "--steps": steps.length, "--lanes": lanes.length } as React.CSSProperties}>
        <div className={styles.lanes} aria-hidden="true">
          {lanes.map((lane) => (
            <p key={lane.title}>
              <Icon name={lane.icon} size={22} />
              {lane.title}
            </p>
          ))}
        </div>
        <svg className={styles.route} viewBox={`0 0 ${steps.length * 100} ${lanes.length * 100}`} preserveAspectRatio="none" aria-hidden="true">
          <path d={route} vectorEffect="non-scaling-stroke" />
        </svg>
        <ol className={styles.steps}>
          {steps.map((step, i) => (
            <li
              key={step.text}
              data-accent={lanes[step.lane].accent}
              data-marked={step.mark ? "" : undefined}
              style={{ "--column": i + 1, "--row": step.lane + 1 } as React.CSSProperties}
            >
              <span>{lanes[step.lane].title}</span>
              {step.text}
              {step.mark && <b>{step.mark}</b>}
            </li>
          ))}
        </ol>
      </div>
      {findings && (
        <ol className={styles.findings}>
          {findings.map((finding, i) => (
            <li key={finding.title}>
              <b aria-hidden="true">{i + 1}</b>
              <h3>{finding.title}</h3>
              <p>{finding.text}</p>
            </li>
          ))}
        </ol>
      )}
      {section.note && <p className={shared.note}>{section.note}</p>}
    </Section>
  );
}
