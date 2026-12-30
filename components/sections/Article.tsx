import { Caption } from "@/components/media/Caption";
import type { ArticleBlock, ArticleSection, LegalSection } from "@/content/types";
import { knowledgeTexts } from "@/content/special";
import { T } from "@/lib/i18n/client";
import { slugify } from "@/lib/slug";
import { Video } from "@/components/media/Video";
import { Icon } from "@/components/ui/Icon";
import { Picture } from "@/components/ui/Picture";
import { SmartLink } from "@/components/ui/SmartLink";
import { Points } from "@/components/ui/Text";
import { TextLink } from "@/components/ui/TextLink";
import styles from "./article.module.css";

function Block({ block }: { block: ArticleBlock }) {
  switch (block.type) {
    case "paragraph":
      return <p className={styles.paragraph}>{block.text}</p>;
    case "note":
      return <p className={styles.note}>{block.text}</p>;
    case "list":
      return block.marker === "check" ? (
        <Points items={block.items} />
      ) : (
        <ul className={styles.list}>
          {block.items.map((item) => <li key={item}>{item}</li>)}
        </ul>
      );
    case "definitions":
      return (
        <dl className={styles.definitions}>
          {block.rows.map(([term, text]) => (
            <div key={term}>
              <dt>{term}</dt>
              <dd>{text}</dd>
            </div>
          ))}
        </dl>
      );
    case "calculation":
      return (
        <dl className={`${styles.definitions} ${styles.calculation}`}>
          {block.rows.map((row) => (
            <div key={row.label} data-strong={row.strong}>
              <dt>{row.label}</dt>
              <dd>{row.value}</dd>
            </div>
          ))}
        </dl>
      );
    case "steps":
      return (
        <ol className={styles.steps}>
          {block.items.map((item, index) => (
            <li key={item.title}>
              <span aria-hidden="true">{index + 1}</span>
              <div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            </li>
          ))}
        </ol>
      );
    case "callout":
      return (
        <div className={styles.callout}>
          <h3>{block.title}</h3>
          <p>{block.text}</p>
        </div>
      );
    case "image":
      return (
        <figure className={styles.figure}>
          <Picture image={block.image} />
          <Caption text={block.caption} src={block.image.src} />
        </figure>
      );
    case "video":
      return (
        <figure className={styles.figure}>
          <Video id={block.id} title={block.title} width={800} />
          {block.caption && <figcaption>{block.caption}</figcaption>}
        </figure>
      );
    case "link":
      return <TextLink link={block} />;
  }
}

export function Article({ section }: { section: ArticleSection }) {
  return (
    <div className={styles.article} data-tone="white">
      <Picture image={section.image} eager className={styles.cover} />
      <div className={styles.layout}>
        <aside className={styles.aside}>
          <nav aria-labelledby="toc-title">
            <p id="toc-title"><T text={knowledgeTexts.toc} /></p>
            <ul>
              {section.toc.map((title) => (
                <li key={title}>
                  <a href={`#${slugify(title)}`}>{title}</a>
                </li>
              ))}
            </ul>
          </nav>
          <SmartLink href={section.product.href} className={styles.product} data-lift>
            <span className={styles.tag}>{section.product.tag}</span>
            <strong>{section.product.title}</strong>
            <span>{section.product.text}</span>
            <Icon name="arrow" size={24} />
          </SmartLink>
        </aside>
        <div className={styles.body}>
          {section.sections.map((part) => (
            <section key={part.title} id={slugify(part.title)}>
              <h2>{part.title}</h2>
              {part.blocks.map((block, index) => <Block key={index} block={block} />)}
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}

/** Teisinis tekstas: be viršelio, turinio ir šoninės juostos. */
export function Legal({ section }: { section: LegalSection }) {
  return (
    <div className={styles.legal} data-tone="white">
      {section.sections.map((part) => (
        <section key={part.title}>
          <h2>{part.title}</h2>
          {part.blocks.map((block, index) => <Block key={index} block={block} />)}
        </section>
      ))}
    </div>
  );
}
