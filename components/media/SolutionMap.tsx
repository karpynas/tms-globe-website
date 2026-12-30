import type { SolutionMapContent } from "@/content/types";
import { Icon } from "@/components/ui/Icon";
import styles from "./examples.module.css";

/** Schema: naudojamos programos → mūsų darbas → rezultatas. */
export function SolutionMap({ content }: { content: SolutionMapContent }) {
  const card = ({ title, items }: SolutionMapContent["from"]) => (
    <div className={styles.mapCard} data-tone="white">
      <p>{title}</p>
      <ul className={styles.mapTags}>
        {items.map((item) => <li key={item}>{item}</li>)}
      </ul>
    </div>
  );
  const flow = (text: string) => (
    <p className={styles.flow}>
      <span className={styles.arrows}>
        <Icon name="arrow" />
      </span>
      {text}
    </p>
  );
  return (
    <div className={styles.map}>
      {card(content.from)}
      {flow(content.input)}
      <div className={`${styles.mapSystem} ${styles.mapWork}`}>
        <p>{content.work}</p>
      </div>
      {flow(content.output)}
      {card(content.to)}
    </div>
  );
}
