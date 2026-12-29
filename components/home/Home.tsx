import Image from "next/image";
import Link from "next/link";
import { home } from "@/content/pages/home";
import { contacts } from "@/content/navigation";
import { homeClients, homeClientText } from "@/content/special";
import type { LinkRef, Tone } from "@/content/types";
import { Actions, Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Picture } from "@/components/ui/Picture";
import { Chip } from "@/components/ui/Text";
import { TextLink } from "@/components/ui/TextLink";
import { ProcessTabs } from "./ProcessTabs";
import styles from "./home.module.css";

type SectionProps = {
  tone: Tone;
  title: string;
  lead?: string;
  link?: LinkRef;
  gap?: number;
  children: React.ReactNode;
};

function HomeSection({ tone, title, lead, link, gap = 40, children }: SectionProps) {
  return (
    <section data-tone={tone} className={styles.section} style={{ "--gap": `${gap}px` } as React.CSSProperties}>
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
      </div>
      <Picture image={hero.screen} eager className={styles.heroScreen} />
      <Image
        src="/images/planavimo-kalendorius-telefonas.webp"
        alt={hero.screen.alt}
        width={310}
        height={144}
        quality={85}
        loading="lazy"
        className={styles.heroScreenPhone}
      />
    </section>
  );
}

function Clients() {
  const { clients } = home;
  return (
    <section className={styles.clients} data-tone="white" aria-label={clients.title}>
      <div>
        <p className={styles.small}>{clients.title}</p>
        <ul className={styles.logos}>
          {homeClients.map((client) => (
            <li key={client.src}>
              <Image src={client.src} alt={client.alt} width={client.width} height={client.height} quality={85} />
              {client.name && <span>{client.name}</span>}
            </li>
          ))}
          <li className={styles.textLogo}>{homeClientText}</li>
        </ul>
      </div>
      <div className={styles.association}>
        <Image src="/images/logo-tia.webp" alt="Transporto inovacijų asociacija" width={190} height={40} quality={85} />
        <p>
          <strong>{clients.association.title}</strong>
          {clients.association.since}
        </p>
      </div>
    </section>
  );
}

export function Home() {
  const { audience, process, integrations, ai, services, testimonials, news, start } = home;
  return (
    <>
      <HomeHero />
      <Clients />

      <HomeSection tone="white" title={audience.title} lead={audience.lead}>
        <ul className={styles.audience}>
          {audience.items.map((item) => (
            <li key={item.title}>
              <h3>{item.title}</h3>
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

      <HomeSection tone="dark" title={integrations.title} link={integrations.link}>
        <ul className={styles.integrations}>
          {integrations.items.map((item) => (
            <li key={item.title}>
              <h3>{item.title}</h3>
              <Chip>{item.status}</Chip>
              <p className={styles.systems}>{item.systems}</p>
              <p className={styles.small}>{item.text}</p>
            </li>
          ))}
        </ul>
      </HomeSection>

      <HomeSection tone="white" title={ai.title} link={ai.link}>
        <div className={styles.ai}>
          <article data-lift="whole">
            <div className={styles.aiTitle}>
              <h3>{ai.order.title}</h3>
              <Chip>{ai.order.status}</Chip>
            </div>
            <p>{ai.order.text}</p>
            <div className={styles.example}>
              <dl>
                {ai.order.fields.map(([label, value]) => (
                  <div key={label}>
                    <dt>{label}</dt>
                    <dd>{value}</dd>
                    <Icon name="check" size={16} />
                  </div>
                ))}
              </dl>
              <p className={styles.confirm}>
                <Icon name="user" />
                {ai.order.confirm}
              </p>
            </div>
            <TextLink link={ai.order.link} />
          </article>
          <article data-lift="whole">
            <div className={styles.aiTitle}>
              <h3>{ai.analytics.title}</h3>
              <Chip>{ai.analytics.status}</Chip>
            </div>
            <p>{ai.analytics.text}</p>
            <div className={`${styles.example} ${styles.answer}`}>
              <p className={styles.question}>{ai.analytics.question}</p>
              <dl>
                {ai.analytics.rows.map(([label, value]) => (
                  <div key={label}>
                    <dt>{label}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <TextLink link={ai.analytics.link} />
          </article>
        </div>
        <p className={styles.small}>{ai.note}</p>
      </HomeSection>

      <section data-tone="dark" className={`${styles.section} ${styles.services}`}>
        <div className={styles.servicesText}>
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

      <HomeSection tone="gray" title={testimonials.title} gap={32}>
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
      </HomeSection>

      <HomeSection tone="dark" title={news.title} link={news.link} gap={32}>
        <ul className={styles.news}>
          {news.items.map((item) => (
            <li key={item.title}>
              <Link href={item.href}>
                <span>
                  <span className={styles.newsTag}>{item.tag}</span>
                  <h3>{item.title}</h3>
                </span>
                <Icon name="arrow" />
              </Link>
            </li>
          ))}
        </ul>
      </HomeSection>

      <HomeSection tone="white" title={start.title} gap={32}>
        <ul className={styles.start}>
          {start.items.map((item) => (
            <li key={item.title} data-lift="whole">
              <h3>{item.title}</h3>
              <p>{item.text}</p>
              {item.button && <Button action={item.button} />}
            </li>
          ))}
        </ul>
        <div className={styles.contacts}>
          <a href={contacts.phone.href}>
            <Icon name="phone" />
            {contacts.phone.label}
          </a>
          <a href={contacts.email.href}>
            <Icon name="mail" />
            {contacts.email.label}
          </a>
          <TextLink link={start.pricingLink} />
        </div>
      </HomeSection>
    </>
  );
}
