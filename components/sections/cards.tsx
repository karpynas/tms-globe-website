import type { Card, CardsSection, ReportSection, MediaSection, VideoPairSection } from "@/content/types";
import { MediaBlock } from "@/components/media/MediaBlock";
import { ReportCard } from "@/components/media/ReportCard";
import { Video } from "@/components/media/Video";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Points } from "@/components/ui/Text";
import { TextLink } from "@/components/ui/TextLink";
import { Section, SectionHeading } from "./Section";
import styles from "./sections.module.css";
import cardStyles from "./cards.module.css";

function CardItem({ item, onGradient }: { item: Card; onGradient: boolean }) {
  return (
    <li
      className={cardStyles.card}
      data-lift={item.link || item.button ? "whole" : undefined}
      {...(onGradient && { "data-tone": "white" })}
    >
      {item.icon && <Icon name={item.icon} size={26} className={cardStyles.icon} />}
      {item.tag && <p className={cardStyles.tag}>{item.tag}</p>}
      <h3>{item.title}</h3>
      {item.text && <p>{item.text}</p>}
      <Points items={item.points} />
      {item.link && <TextLink link={item.link} />}
      {item.button && <Button action={item.button} className={cardStyles.button} />}
    </li>
  );
}

export function Cards({ section }: { section: CardsSection }) {
  return (
    <Section tone={section.tone} id={section.id}>
      <SectionHeading title={section.title} lead={section.lead} />
      <ul className={cardStyles.grid} data-columns={section.columns} data-size={section.size ?? "small"}>
        {section.items.map((item) => (
          <CardItem key={item.title} item={item} onGradient={section.tone === "gradient"} />
        ))}
      </ul>
      {section.note && <p className={styles.note}>{section.note}</p>}
      {section.footnote && <p className={styles.footnote}>{section.footnote}</p>}
      {section.details && (
        <div className={cardStyles.details}>
          <h3>{section.details.title}</h3>
          <ul>
            {section.details.items.map((item) => (
              <li key={item.title}>
                <h4>{item.title}</h4>
                {item.text && <p>{item.text}</p>}
                {item.link && <TextLink link={item.link} />}
              </li>
            ))}
          </ul>
        </div>
      )}
    </Section>
  );
}

export function MediaRow({ section }: { section: MediaSection }) {
  const text = 1240 - section.mediaWidth;
  return (
    <Section tone={section.tone} id={section.id}>
      <div
        className={cardStyles.mediaRow}
        data-reverse={section.reverse}
        style={{ "--text": `${text}fr`, "--media": `${section.mediaWidth}fr` } as React.CSSProperties}
      >
        <div className={cardStyles.mediaText}>
          <h2>{section.title}</h2>
          {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          <Points items={section.points} />
          {section.note && <p className={cardStyles.small}>{section.note}</p>}
          {section.link && <TextLink link={section.link} />}
          {section.extra && (
            <div className={cardStyles.extra}>
              <h3>{section.extra.title}</h3>
              <p>{section.extra.text}</p>
            </div>
          )}
        </div>
        <div className={cardStyles.media} data-framed>
          <MediaBlock media={section.media} />
        </div>
      </div>
    </Section>
  );
}

export function VideoPair({ section }: { section: VideoPairSection }) {
  return (
    <Section tone={section.tone}>
      <SectionHeading title={section.title} lead={section.lead} />
      <ul className={cardStyles.videoPair}>
        {section.items.map((item) => (
          <li key={item.id}>
            <Video id={item.id} title={item.title} width={644} />
            <p className={cardStyles.tag}>{item.tag}</p>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
            {item.caption && <p className={cardStyles.small}>{item.caption}</p>}
          </li>
        ))}
      </ul>
    </Section>
  );
}

export function ReportExample({ section }: { section: ReportSection }) {
  return (
    <Section tone={section.tone}>
      <SectionHeading title={section.title} lead={section.lead} />
      <div className={cardStyles.report}>
        <ReportCard report={section.report} framed />
        <div className={cardStyles.reportAside}>
          <h3>{section.aside.title}</h3>
          {section.aside.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          {section.aside.note && <p className={cardStyles.small}>{section.aside.note}</p>}
          <TextLink link={section.aside.link} />
        </div>
      </div>
    </Section>
  );
}
