import Image from "next/image";
import { home } from "@/content/pages/home";
import type { Integration } from "@/content/types";
import { TextLink } from "@/components/ui/TextLink";
import styles from "./integrations.module.css";

function Logos({ items, copy }: { items: Integration[]; copy?: boolean }) {
  return (
    <ul className={styles.logos} aria-hidden={copy}>
      {items.map(({ name, status, logo, showName }) => (
        <li key={name} title={`${name} – ${status.toLowerCase()}`}>
          {/* „lazy“ juostoje logotipą įkeltų tik jam jau pasirodžius, todėl įkeliama iškart, bet žemu prioritetu. */}
          {logo && <Image {...logo} alt={showName || copy ? "" : name} quality={85} loading="eager" fetchPriority="low" />}
          {(showName || !logo) && <strong>{name}</strong>}
          <span className="sr-only">{status}</span>
        </li>
      ))}
    </ul>
  );
}

/** Slenkanti sistemų logotipų juosta. Antra sąrašo kopija reikalinga tik nepertraukiamam judėjimui. */
export function Integrations() {
  const { title, lead, link, listLabel, items } = home.integrations;
  return (
    <section data-tone="dark" className={styles.section}>
      <h2>{title}</h2>
      <p>{lead}</p>
      {/* Fokusas reikalingas, kad juostą būtų galima sustabdyti ir klaviatūra. */}
      <div className={styles.strip} role="group" aria-label={listLabel} tabIndex={0}>
        <div className={styles.track}>
          <Logos items={items} />
          <Logos items={items} copy />
        </div>
      </div>
      <TextLink link={link} />
    </section>
  );
}
