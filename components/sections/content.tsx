import type {
  ColumnsSection, CtaSection, FaqSection, FlowSection, QuestionsSection, QuoteSection, RelatedSection,
  RowsSection, SplitSection, StatusesSection, StepsSection, TableSection, TeamSection,
} from "@/content/types";
import { Fragment } from "react";
import { Actions } from "@/components/ui/Button";
import { Chevron, Icon } from "@/components/ui/Icon";
import { Picture } from "@/components/ui/Picture";
import { SmartLink } from "@/components/ui/SmartLink";
import { TextLink } from "@/components/ui/TextLink";
import { Section, SectionHeading } from "./Section";
import styles from "./sections.module.css";

export function Split({ section }: { section: SplitSection }) {
  return (
    <Section tone={section.tone} className={styles.splitSection}>
      <div className={styles.split}>
        <h2>{section.title}</h2>
        <div className={styles.prose}>
          {section.paragraphs.map((text) => <p key={text}>{text}</p>)}
          {section.link && <TextLink link={section.link} />}
        </div>
      </div>
    </Section>
  );
}

export function Table({ section }: { section: TableSection }) {
  return (
    <Section tone={section.tone} id={section.id}>
      <SectionHeading title={section.title} lead={section.lead} />
      <table
        className={styles.table}
        data-linked={section.rows.every((row) => row.href) || undefined}
        style={{ "--columns": (section.widths ?? [330, 480, 438]).map((width) => `${width}fr`).join(" ") } as React.CSSProperties}
      >
        <thead>
          <tr>{section.columns.map((column) => <th key={column} scope="col">{column}</th>)}</tr>
        </thead>
        <tbody>
          {section.rows.map((row) => (
            <tr key={row.title}>
              <th scope="row">
                {row.href ? <TextLink link={{ label: row.title, href: row.href }} /> : row.title}
                {row.sub && <span>{row.sub}</span>}
              </th>
              {row.cells.map((cell, index) => (
                <td key={index} data-label={section.columns[index + 1]}>
                  {typeof cell === "string" ? cell : <TextLink link={cell} />}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      {section.note && <p className={styles.note}>{section.note}</p>}
    </Section>
  );
}

export function Rows({ section }: { section: RowsSection }) {
  return (
    <Section tone={section.tone} id={section.id}>
      <div className={styles.aside}>
        <SectionHeading title={section.title} lead={section.lead} />
        <div className={styles.rows}>
          {section.items.map((item) => (
            <div key={item.title} className={styles.row}>
              {item.logos ? (
                <div className={styles.rowLogos}>
                  <h3 className="sr-only">{item.title}</h3>
                  {item.logos.map((logo) =>
                    typeof logo === "string" ? <span key={logo}>{logo}</span> : <Picture key={logo.alt} image={logo} />,
                  )}
                </div>
              ) : (
                <h3>{item.title}</h3>
              )}
              <div>
                {item.text && <p>{item.text}</p>}
                {item.link && <TextLink link={item.link} />}
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}

export function Steps({ section }: { section: StepsSection }) {
  return (
    <Section tone={section.tone}>
      <SectionHeading title={section.title} lead={section.lead} />
      <ol className={styles.steps} style={{ "--columns": section.items.length } as React.CSSProperties}>
        {section.items.map((item, index) => (
          <li key={item.title}>
            <span className={styles.number} aria-hidden="true">{index + 1}</span>
            <div>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </div>
          </li>
        ))}
      </ol>
      {section.image && (
        <figure className={styles.screen}>
          <Picture image={section.image} />
          {section.image.caption && <figcaption>{section.image.caption}</figcaption>}
        </figure>
      )}
      {section.note && <p className={styles.note}>{section.note}</p>}
      {section.footnote && <p className={styles.footnote}>{section.footnote}</p>}
      {section.link && <TextLink link={section.link} />}
    </Section>
  );
}

export function Statuses({ section }: { section: StatusesSection }) {
  return (
    <Section tone={section.tone}>
      <SectionHeading title={section.title} lead={section.lead} />
      <ul className={styles.statuses}>
        {section.statuses.map((status) => (
          <li key={status.label} style={{ background: status.color }} data-light={status.light}>{status.label}</li>
        ))}
      </ul>
      <figure className={styles.screen}>
        <Picture image={section.image} />
        {section.image.caption && <figcaption>{section.image.caption}</figcaption>}
      </figure>
    </Section>
  );
}

export function Columns({ section }: { section: ColumnsSection }) {
  return (
    <Section tone={section.tone}>
      <SectionHeading title={section.title} lead={section.lead} />
      <div className={styles.columns}>
        {section.items.map((item) => (
          <div key={item.title}>
            <h3>{item.title}</h3>
            {item.text && <p>{item.text}</p>}
          </div>
        ))}
      </div>
    </Section>
  );
}

export function Questions({ section }: { section: QuestionsSection }) {
  return (
    <Section tone={section.tone}>
      <SectionHeading title={section.title} lead={section.lead} />
      <div className={styles.questions}>
        {section.groups.map((group) => (
          <div key={group.title}>
            <h3>{group.title}</h3>
            <ul>{group.items.map((item) => <li key={item}>{item}</li>)}</ul>
          </div>
        ))}
      </div>
      <p className={styles.note}>{section.note}</p>
    </Section>
  );
}

export function Flow({ section }: { section: FlowSection }) {
  return (
    <Section tone={section.tone}>
      <SectionHeading title={section.title} lead={section.lead} />
      <div className={styles.flow}>
        {section.items.map((item, index) => (
          <Fragment key={item.title}>
            {index > 0 && <Icon name="arrow" size={26} />}
            <div data-accent={item.accent}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </div>
          </Fragment>
        ))}
      </div>
    </Section>
  );
}

export function Quote({ section }: { section: QuoteSection }) {
  return (
    <Section tone={section.tone} className={styles.quoteSection}>
      <figure className={styles.quote}>
        <blockquote>{section.quote}</blockquote>
        <figcaption>
          <strong>{section.name}</strong>
          {section.company}
        </figcaption>
      </figure>
      <TextLink link={section.link} />
    </Section>
  );
}

export function Team({ section }: { section: TeamSection }) {
  return (
    <Section tone={section.tone}>
      <div className={styles.teamHeading}>
        <h2>{section.title}</h2>
        {section.lead && <p>{section.lead}</p>}
      </div>
      <ul className={styles.team}>
        {section.people.map((person) => (
          <li key={person.name}>
            {person.image ? (
              <Picture image={person.image} />
            ) : (
              <span className={styles.initials} aria-hidden="true">{person.initials}</span>
            )}
            <div>
              <h3>{person.name}</h3>
              <p className={styles.role}>{person.role}</p>
              <p>{person.text}</p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}

export function Faq({ section }: { section: FaqSection }) {
  return (
    <Section>
      <div className={styles.aside} data-kind="faq">
        <div className={styles.heading}>
          <h2>{section.title}</h2>
          {section.link && <TextLink link={section.link} />}
        </div>
        <div className={styles.faq}>
          {section.items.map((item, index) => (
            <details key={item.question} open={index === 0}>
              <summary>
                <h3>{item.question}</h3>
                <Chevron size={12} />
              </summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </Section>
  );
}

export function Related({ section }: { section: RelatedSection }) {
  return (
    <Section className={styles.relatedSection}>
      <h2 className={styles.relatedTitle}>{section.title}</h2>
      <ul className={styles.related}>
        {section.items.map((item) => (
          <li key={item.title}>
            <SmartLink href={item.href} data-lift data-stacked={!item.text}>
              <h3>{item.title}</h3>
              <Icon name="arrow" size={item.text ? 22 : 24} />
              {item.text && <p>{item.text}</p>}
            </SmartLink>
          </li>
        ))}
      </ul>
    </Section>
  );
}

export function Cta({ section }: { section: CtaSection }) {
  return (
    <Section tone="gradient" className={styles.ctaSection}>
      <div className={styles.cta}>
        <SectionHeading title={section.title} lead={section.lead} />
        <Actions actions={section.actions} />
      </div>
    </Section>
  );
}
