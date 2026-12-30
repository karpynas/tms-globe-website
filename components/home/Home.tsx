import Image from "next/image";
import Link from "next/link";
import { home } from "@/content/pages/home";
import { homeClients } from "@/content/special";
import type { LinkRef, Tone } from "@/content/types";
import { DialogButton } from "@/components/dialogs/DialogProvider";
import { Actions } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Chip } from "@/components/ui/Text";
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

function HomeHero() {
  const { hero } = home;
  return (
    <section className={styles.hero} data-tone="dark">
      <picture className={styles.heroImage}>
        <source media="(max-width: 767px)" srcSet="/images/hero-kelias-telefonas.webp" width={956} height={718} />
        {/* Fonas parenkamas pagal ekraną, todėl naudojamas <picture>. */}
        <img src="/images/hero-kelias.webp" alt="" width={1536} height={799} fetchPriority="high" />
      </picture>
      <div className={styles.heroText}>
        <p>{hero.eyebrow}</p>
        <h1>{hero.title}</h1>
        <p>{hero.lead}</p>
        <Actions actions={hero.actions} />
        <div className={styles.association}>
          <Image src="/images/logo-tia.webp" alt="Transporto inovacijų asociacija" width={104} height={22} quality={85} />
          <p>{hero.association}</p>
        </div>
      </div>
      <div className={styles.heroScene}>
        <SystemScene scene={hero.scene} />
      </div>
    </section>
  );
}

function Clients() {
  const { clients } = home;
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

export function Home() {
  const { audience, process, ai, services, testimonials, news, start } = home;
  return (
    <>
      <HomeHero />
      <Clients />

      <HomeSection tone="blue" title={audience.title} lead={audience.lead} gap={32} className={styles.audienceSection}>
        <ul className={styles.audience}>
          {audience.items.map((item) => (
            <li key={item.title} data-lift="whole">
              <div>
                <Icon name={item.icon} size={24} />
                <h3>{item.title}</h3>
              </div>
              <p>{item.text}</p>
              {item.link && <TextLink link={item.link} />}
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

      <Integrations />

      <HomeSection tone="blue" title={ai.title} link={ai.link} gap={28} className={styles.aiSection}>
        <div className={styles.ai}>
          <article data-lift="whole">
            <div className={styles.aiTitle}>
              <h3>{ai.order.title}</h3>
              <Chip>{ai.order.status}</Chip>
            </div>
            <p>{ai.order.text}</p>
            <OrderWindow text={ai.order.window} />
            <TextLink link={ai.order.link} />
          </article>
          <article data-lift="whole">
            <div className={styles.aiTitle}>
              <h3>{ai.analytics.title}</h3>
              <Chip>{ai.analytics.status}</Chip>
            </div>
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
          <div className={styles.servicesActions}>
            <Actions actions={services.actions} />
            <TextLink link={services.allLink} />
          </div>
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

      <section data-tone="blue" data-still className={`${styles.section} ${styles.split} ${styles.newsSection}`}>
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
          <div>
            <h2>{start.title}</h2>
            <p>{start.lead}</p>
          </div>
          <div className={styles.startActions}>
            <Actions actions={start.actions} />
            <div>
              <DialogButton dialog="needs" className={styles.startLink}>{start.needs}</DialogButton>
              <TextLink link={start.pricingLink} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
