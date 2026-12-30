"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef } from "react";
import { Flag } from "@/components/ui/Flag";
import { Chevron, Icon } from "@/components/ui/Icon";
import { useI18n } from "@/lib/i18n/client";
import { localeInfo, locales } from "@/lib/i18n/config";
import { localizePath, sourcePath } from "@/lib/i18n/routes";
import { track } from "@/lib/integrations/analytics";
import { useDismiss } from "./useDismiss";
import styles from "./layout.module.css";

/** Kalbos pasirinkimas atveria tą patį puslapį kita kalba. */
export function LanguageMenu({ placement }: { placement: "header" | "footer" }) {
  const ref = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useDismiss(ref);
  const { t, locale } = useI18n();
  const source = sourcePath(usePathname());
  const current = localeInfo[locale];

  return (
    <div ref={ref} className={styles.language} data-placement={placement}>
      <button
        type="button"
        className={styles.languageButton}
        aria-expanded={open}
        aria-label={t("Kalba: {name}", { name: `${current.short}, ${current.name}` })}
        onClick={() => setOpen(!open)}
      >
        <Icon name="globe" size={18} />
        {current.short}
        <Chevron size={8} />
      </button>
      <ul className={styles.languageList} data-tone="white" hidden={!open}>
        {locales.map((code) => (
          <li key={code}>
            <Link
              href={localizePath(source, code)}
              hrefLang={code}
              lang={code}
              prefetch={false}
              aria-current={code === locale ? "true" : undefined}
              onClick={() => {
                setOpen(false);
                if (code !== locale) track({ name: "language_change", to: code });
              }}
            >
              {localeInfo[code].flag ? <Flag locale={code} /> : <Icon name="globe" size={20} />}
              {localeInfo[code].name}
              {code === locale && <Icon name="check" size={18} />}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
