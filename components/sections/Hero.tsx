import Link from "next/link";
import type { ArticleHeroSection, HeroSection } from "@/content/types";
import { MediaBlock } from "@/components/media/MediaBlock";
import { Actions } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Chip } from "@/components/ui/Text";
import styles from "./hero.module.css";

function Breadcrumbs({ items }: { items: HeroSection["breadcrumbs"] }) {
  return (
    <nav aria-label="Kelias" className={styles.breadcrumbs}>
      <ol>
        {items.map((item) => (
          <li key={item.label}>
            {item.href ? <Link href={item.href}>{item.label}</Link> : <span aria-current="page">{item.label}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function Hero({ section }: { section: HeroSection }) {
  const { media, contacts } = section;
  const layout = contacts ? "contacts" : !media ? "plain" : media.kind === "image" && media.bleed ? "bleed" : media.kind === "processScene" ? "scene" : "media";
  return (
    <section className={styles.hero} data-tone="dark" data-layout={layout}>
      <Breadcrumbs items={section.breadcrumbs} />
      <div className={styles.content} data-align={media?.kind === "calculator" ? "start" : undefined}>
        <div className={styles.text}>
          {section.badge && <Chip>{section.badge}</Chip>}
          <h1 style={{ "--size": `${section.size}px` } as React.CSSProperties}>{section.title}</h1>
          {section.lead && <p>{section.lead}</p>}
          <Actions actions={section.actions} />
        </div>
        {contacts && (
          <ul className={styles.contacts}>
            {contacts.map((contact) => (
              <li key={contact.href}>
                <a href={contact.href}>
                  <Icon name={contact.icon} size={26} />
                  {contact.label}
                </a>
              </li>
            ))}
          </ul>
        )}
        {media && (
          <div className={styles.media}>
            <MediaBlock media={media} eager />
          </div>
        )}
      </div>
    </section>
  );
}

export function ArticleHero({ section }: { section: ArticleHeroSection }) {
  return (
    <header className={styles.hero} data-tone="dark" data-layout="article">
      <Breadcrumbs items={section.breadcrumbs} />
      <div className={styles.article}>
        <p className={styles.meta}>
          {section.published && <><time dateTime={section.published}>{section.published}</time> · </>}
          {section.meta}
        </p>
        <h1 style={{ "--size": "56px" } as React.CSSProperties}>{section.title}</h1>
        <p className={styles.lead}>{section.lead}</p>
        <div className={styles.author}>
          <span aria-hidden="true">{section.author.initials}</span>
          <div>
            <p>{section.author.name}</p>
            <p>{section.author.role}</p>
          </div>
        </div>
      </div>
    </header>
  );
}
