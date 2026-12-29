import type { Tone } from "@/content/types";
import styles from "./sections.module.css";

type Props = { tone?: Tone; id?: string; className?: string; children: React.ReactNode };

export function Section({ tone = "white", id, className = "", children }: Props) {
  return (
    <section id={id} data-tone={tone} className={`${styles.section} ${className}`}>
      {children}
    </section>
  );
}

export function SectionHeading({ title, lead }: { title: string; lead?: string }) {
  return (
    <div className={styles.heading}>
      <h2>{title}</h2>
      {lead && <p>{lead}</p>}
    </div>
  );
}
