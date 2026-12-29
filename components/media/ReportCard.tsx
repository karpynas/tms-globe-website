import type { Report } from "@/content/types";
import styles from "./report.module.css";

/** Reiso ataskaitos pavyzdys: tikras tekstas, ne paveikslėlis. */
export function ReportCard({ report, framed }: { report: Report; framed?: boolean }) {
  return (
    <div className={styles.report} data-tone="white" data-frame={framed}>
      <div className={styles.head}>
        <p>{report.title}</p>
        <p>{report.period}</p>
      </div>
      <div className={styles.groups}>
        {report.groups.map((group) => (
          <dl key={group.title}>
            <div className={styles.groupTitle}>
              <dt>{group.title}</dt>
            </div>
            {group.rows.map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
            <div className={styles.total}>
              <dt>
                <span>{group.total[0]}</span>
                <span>{group.short}</span>
              </dt>
              <dd>{group.total[1]}</dd>
            </div>
          </dl>
        ))}
      </div>
      <p className={styles.note}>{report.note}</p>
    </div>
  );
}
