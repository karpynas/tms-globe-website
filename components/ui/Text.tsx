import { Icon } from "./Icon";
import styles from "./ui.module.css";

export function Points({ items }: { items?: string[] }) {
  if (!items?.length) return null;
  return (
    <ul className={styles.points}>
      {items.map((item) => (
        <li key={item}>
          <Icon name="check" size={22} />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function Chip({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <span className={`${styles.chip} ${className}`}>{children}</span>;
}
