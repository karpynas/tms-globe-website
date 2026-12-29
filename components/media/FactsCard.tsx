import type { Facts } from "@/content/types";
import { Icon } from "@/components/ui/Icon";
import styles from "./media.module.css";

export function FactsCard({ facts, compact }: { facts: Facts; compact?: boolean }) {
  return (
    <div className={styles.facts} data-tone="white" data-compact={compact || facts.compact || undefined}>
      <p className={styles.factsTitle}>
        <Icon name={facts.icon} />
        {facts.title}
      </p>
      <dl>
        {facts.rows.map((row) => (
          <div key={row.label}>
            <dt>{row.label}</dt>
            <dd data-accent={row.accent}>{row.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
