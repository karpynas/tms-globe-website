import Image from "next/image";
import { home } from "@/content/pages/home";
import { TextLink } from "@/components/ui/TextLink";
import { LogoStrip } from "./LogoStrip";
import styles from "./integrations.module.css";

export function Integrations() {
  const { title, lead, link, listLabel, items } = home.integrations;
  return (
    <section data-tone="white" data-still className={styles.section}>
      <div className={styles.heading}>
        <div>
          <h2>{title}</h2>
          <p>{lead}</p>
        </div>
        <TextLink link={link} />
      </div>
      <LogoStrip label={listLabel} className={styles.strip}>
        {(copy) =>
          items.map(({ name, status, logo, showName }) => (
            <li key={name} title={`${name} – ${status.toLowerCase()}`}>
              {/* „lazy“ juostoje logotipą įkeltų tik jam jau pasirodžius, todėl įkeliama iškart, bet žemu prioritetu. */}
              {logo && <Image {...logo} alt={showName || copy ? "" : name} quality={85} loading="eager" fetchPriority="low" />}
              {(showName || !logo) && <strong>{name}</strong>}
              <span className="sr-only">{status}</span>
            </li>
          ))
        }
      </LogoStrip>
    </section>
  );
}
