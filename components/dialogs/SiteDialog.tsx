"use client";

import { useEffect, useRef } from "react";
import { consultationCalendar, forms } from "@/content/forms";
import { cookieTexts } from "@/content/special";
import { useI18n } from "@/lib/i18n/client";
import { buttonClass } from "@/components/ui/buttonClass";
import { SmartLink } from "@/components/ui/SmartLink";
import type { DialogId } from "@/content/types";
import type { AnyDialog } from "./DialogProvider";
import { RequestForm } from "./RequestForm";
import styles from "./dialogs.module.css";

type Props = { dialog: AnyDialog; testMode: boolean; onClose: () => void };

export default function SiteDialog({ dialog, testMode, onClose }: Props) {
  const { t, content } = useI18n();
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

  const form = dialog !== "cookies" ? content(forms[dialog]) : null;
  const calendar = content(consultationCalendar);
  const cookies = content(cookieTexts);
  return (
    <dialog
      ref={ref}
      className={`${styles.dialog} ${form ? "" : styles[dialog]}`}
      data-tone="white"
      aria-labelledby="dialog-title"
      onClose={onClose}
      onMouseDown={(event) => event.target === event.currentTarget && ref.current?.close()}
    >
      <div className={styles.inner}>
        {form ? (
          <>
            <div className={styles.head}>
              <h2 id="dialog-title">{form.title}</h2>
              <button type="button" className={styles.close} onClick={() => ref.current?.close()}>
                {t("Uždaryti")}
              </button>
            </div>
            <p className={styles.description}>{form.description}</p>
            {dialog === "consultation" && calendar.url && (
              <div className={styles.calendar}>
                <SmartLink href={calendar.url} className={buttonClass("secondary")}>
                  {calendar.label}
                </SmartLink>
                <p>{calendar.text}</p>
              </div>
            )}
            <RequestForm dialog={dialog as DialogId} content={form} testMode={testMode} />
          </>
        ) : (
          <>
            <h2 id="dialog-title">{cookies.title}</h2>
            <p className={styles.description}>{cookies.text}</p>
            <dl className={styles.cookieRows}>
              {cookies.rows.map((row) => (
                <div key={row.label}>
                  <dt>{row.label}</dt>
                  <dd>{row.value}</dd>
                </div>
              ))}
            </dl>
            <button type="button" className={buttonClass("secondary")} onClick={() => ref.current?.close()}>
              {cookies.submit}
            </button>
          </>
        )}
      </div>
    </dialog>
  );
}
