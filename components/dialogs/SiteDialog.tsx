"use client";

import { useEffect, useRef } from "react";
import { consultationCalendar, forms } from "@/content/forms";
import { cookieTexts, languageDialog } from "@/content/special";
import { buttonClass } from "@/components/ui/buttonClass";
import { SmartLink } from "@/components/ui/SmartLink";
import type { AnyDialog } from "./DialogProvider";
import { RequestForm } from "./RequestForm";
import styles from "./dialogs.module.css";

type Props = { dialog: AnyDialog; testMode: boolean; onClose: () => void };

export default function SiteDialog({ dialog, testMode, onClose }: Props) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const element = ref.current;
    const opener = document.activeElement as HTMLElement | null;
    if (element && !element.open) element.showModal();
    const overflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = overflow;
      opener?.focus?.({ preventScroll: true });
    };
  }, []);

  const isForm = dialog !== "cookies" && dialog !== "language";
  return (
    <dialog
      ref={ref}
      className={`${styles.dialog} ${isForm ? "" : styles[dialog]}`}
      data-tone="white"
      aria-labelledby="dialog-title"
      onClose={onClose}
      onMouseDown={(event) => event.target === event.currentTarget && ref.current?.close()}
    >
      <div className={styles.inner}>
        {isForm ? (
          <>
            <div className={styles.head}>
              <h2 id="dialog-title">{forms[dialog].title}</h2>
              <button type="button" className={styles.close} onClick={() => ref.current?.close()}>
                Uždaryti
              </button>
            </div>
            <p className={styles.description}>{forms[dialog].description}</p>
            {dialog === "consultation" && consultationCalendar.url && (
              <div className={styles.calendar}>
                <SmartLink href={consultationCalendar.url} className={buttonClass("secondary")}>
                  {consultationCalendar.label}
                </SmartLink>
                <p>{consultationCalendar.text}</p>
              </div>
            )}
            <RequestForm content={forms[dialog]} testMode={testMode} />
          </>
        ) : dialog === "cookies" ? (
          <>
            <h2 id="dialog-title">{cookieTexts.title}</h2>
            <p className={styles.description}>{cookieTexts.text}</p>
            <dl className={styles.cookieRows}>
              {cookieTexts.rows.map((row) => (
                <div key={row.label}>
                  <dt>{row.label}</dt>
                  <dd>{row.value}</dd>
                </div>
              ))}
            </dl>
            <button type="button" className={buttonClass("secondary")} onClick={() => ref.current?.close()}>
              {cookieTexts.submit}
            </button>
          </>
        ) : (
          <>
            <h2 id="dialog-title">{languageDialog.title}</h2>
            <p className={styles.description}>{languageDialog.text}</p>
            <button type="button" className={buttonClass("primary")} onClick={() => ref.current?.close()}>
              {languageDialog.submit}
            </button>
          </>
        )}
      </div>
    </dialog>
  );
}
