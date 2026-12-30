"use client";

import { Actions } from "@/components/ui/Button";
import { useI18n } from "@/lib/i18n/client";
import { Breadcrumbs } from "./Breadcrumbs";
import styles from "./hero.module.css";

export function NotFound() {
  const { t, path } = useI18n();
  return (
    <section className={styles.hero} data-tone="dark" data-layout="plain">
      <title>{t("Puslapis nerastas | TMS Globe")}</title>
      <Breadcrumbs items={[{ label: t("Pradžia"), href: path("/lt/") }, { label: t("Puslapis nerastas") }]} />
      <div className={styles.content}>
        <div className={styles.text}>
          <h1 style={{ "--size": "54px" } as React.CSSProperties}>{t("Tokio puslapio nėra")}</h1>
          <p>{t("Adresas galėjo pasikeisti. Grįžkite į pradžią arba atverkite sistemos apžvalgą.")}</p>
          <Actions
            actions={[
              { label: t("Į pradžią"), href: path("/lt/"), variant: "primary" },
              { label: t("Sistemos apžvalga"), href: path("/lt/tms-sistema/"), variant: "secondary" },
            ]}
          />
        </div>
      </div>
    </section>
  );
}
