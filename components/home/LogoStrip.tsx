import type { ReactNode } from "react";
import styles from "./logo-strip.module.css";

/** Slenkanti logotipų juosta. Antra sąrašo kopija reikalinga tik nepertraukiamam judėjimui. */
export function LogoStrip({ label, className, children }: { label: string; className: string; children: (copy: boolean) => ReactNode }) {
  return (
    // Fokusas reikalingas, kad juostą būtų galima sustabdyti ir klaviatūra.
    <div className={`${styles.strip} ${className}`} role="group" aria-label={label} tabIndex={0}>
      <div className={styles.track}>
        <ul className={styles.logos}>{children(false)}</ul>
        <ul className={styles.logos} aria-hidden>
          {children(true)}
        </ul>
      </div>
    </div>
  );
}
