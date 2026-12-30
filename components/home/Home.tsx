import Image from "next/image";
import Link from "next/link";
import { home as homeSource } from "@/content/pages/home";
import { homeClients } from "@/content/special";
import type { HomeContent, LinkRef, Tone } from "@/content/types";
import type { I18n } from "@/lib/i18n/core";
import { Actions, Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { TextLink } from "@/components/ui/TextLink";
import { SystemScene } from "@/components/scene/SystemScene";
import { ChatWindow, OrderWindow } from "./AiWindows";
import { Integrations } from "./Integrations";
import { LogoStrip } from "./LogoStrip";
import { ProcessTabs } from "./ProcessTabs";
import styles from "./home.module.css";

type SectionProps = {
  tone: Tone;
  title: string;
  lead?: string;
  link?: LinkRef;
  gap?: number;
  className?: string;
  children: React.ReactNode;
};

/* data-still: pagrindiniame puslapyje slenkant turinys matomas iš karto, be pasirodymo efekto. */
function HomeSection({ tone, title, lead, link, gap = 40, className = "", children }: SectionProps) {
  return (
    <section data-tone={tone} data-still className={`${styles.section} ${className}`} style={{ "--gap": `${gap}px` } as React.CSSProperties}>
      <div className={styles.heading}>
        <div>
          <h2>{title}</h2>
          {lead && <p>{lead}</p>}
        </div>
        {link && <TextLink link={link} />}
      </div>
      {children}
    </section>
  );
}

function HomeHero({ hero, i18n }: Pick<HomeContent, "hero"> & { i18n: I18n }) {
  return (
    <section className={styles.hero} data-tone="dark">
      <picture className={styles.heroImage}>
        <source media="(max-width: 767px)" srcSet="/images/hero-kelias-telefonas.webp" width={956} height={718} />
        {/* Fonas parenkamas pagal ekraną, todėl naudojamas <picture>. */}
        <img src="/images/hero-kelias.webp" alt="" width={1536} height={799} fetchPriority="high" />
      </picture>
      <div className={styles.heroText}>
        <h1>{hero.title}</h1>
        <p>{hero.lead}</p>
        <Actions actions={hero.actions} />
        <div className={styles.association}>
          <Image src="/images/logo-tia.webp" alt={i18n.t("Transporto inovacijų asociacija")} width={104} height={22} quality={85} />
          <p>{hero.association}</p>
        </div>
      </div>
      <div className={styles.heroScene}>
        <SystemScene scene={hero.scene} />
      </div>
    </section>
  );
}

function Clients({ clients }: Pick<HomeContent, "clients">) {
  return (
    <section className={styles.clients} data-tone="white" data-still aria-label={clients.title}>
      <p>{clients.title}</p>
      <LogoStrip label={clients.title} className={styles.clientStrip}>
        {(copy) =>
          homeClients.map((client) =>
            typeof client === "string" ? (
              <li key={client} className={styles.clientName}>{client}</li>
            ) : (
              <li key={client.src}>
                <Image {...client} alt={copy ? "" : client.alt} quality={85} loading="eager" fetchPriority="low" />
              </li>
            ),
          )
        }
      </LogoStrip>
    </section>
  );
}

export function Home({ i18n }: { i18n: I18n }) {
  const home = i18n.content(homeSource);
  const { audience, process, ai, services, testimonials, news, start } = home;
  return (
    <>
      <HomeHero hero={home.hero} i18n={i18n} />
      <Clients clients={home.clients} />

      <HomeSection tone="blue" title={audience.title} lead={audience.lead} gap={32} className={styles.audienceSection}>
        <ul className={styles.audience}>
          {audience.items.map((item) => (
            <li key={item.title} data-lift="whole">
              <div>
                <Icon name={item.icon} size={24} />
                <h3><Link href={item.href}>{item.title}</Link></h3>
              </div>
              <p>{item.text}</p>
            </li>
          ))}
        </ul>
      </HomeSection>

      <HomeSection tone="blue" title={process.title} lead={process.lead} link={process.link} gap={36}>
        <ProcessTabs steps={process.steps} />
        <div className={styles.more}>
          <p>{process.moreTitle}</p>
          {process.more.map((link) => <TextLink key={link.href} link={link} />)}
        </div>
      </HomeSection>

      <Integrations content={home.integrations} />

      <HomeSection tone="blue" title={ai.title} link={ai.link} gap={28} className={styles.aiSection}>
        <div className={styles.ai}>
          <article data-lift="whole">
            <h3>{ai.order.title}</h3>
            <p>{ai.order.text}</p>
            <OrderWindow text={ai.order.window} />
            <TextLink link={ai.order.link} />
          </article>
          <article data-lift="whole">
            <h3>{ai.analytics.title}</h3>
            <p>{ai.analytics.text}</p>
            <ChatWindow text={ai.analytics.window} />
            <TextLink link={ai.analytics.link} />
          </article>
        </div>
      </HomeSection>

      <section data-tone="white" data-still className={`${styles.section} ${styles.split} ${styles.services}`}>
        <div className={styles.splitText}>
          <h2>{services.title}</h2>
          <p>{services.lead}</p>
          <Actions actions={services.actions} className={styles.servicesActions} />
        </div>
        <ul className={styles.serviceList}>
          {services.items.map((item) => (
            <li key={item.title}>
              <Link href={item.href}>
                <h3>{item.title}</h3>
                <Icon name="arrow" />
                <p>{item.text}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section data-tone="blue" data-still className={`${styles.section} ${styles.split} ${styles.voices}`}>
        <h2>{testimonials.title}</h2>
        <div className={styles.testimonials}>
          {testimonials.items.map((item) => (
            <figure key={item.name}>
              <blockquote>{item.quote}</blockquote>
              <figcaption>
                <strong>{item.name}</strong>
                {item.company}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section data-tone="white" data-still className={`${styles.section} ${styles.split} ${styles.newsSection}`}>
        <div className={styles.splitText}>
          <h2>{news.title}</h2>
          <TextLink link={news.link} />
        </div>
        <ul className={styles.news}>
          {news.items.map((item) => (
            <li key={item.title}>
              <Link href={item.href}>
                <span>{item.tag}</span>
                <h3>{item.title}</h3>
                <Icon name="arrow" />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section data-tone="white" data-still className={`${styles.section} ${styles.closing}`}>
        <div data-tone="dark" className={styles.start}>
          <div className={styles.startHeading}>
            <h2>{start.title}</h2>
            <TextLink link={start.pricingLink} />
          </div>
          <ul className={styles.startOptions}>
            {start.options.map((option) => (
              <li key={option.action.label}>
                <Button action={option.action} />
                <p>{option.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
