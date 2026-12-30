"use client";

import { useId, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { type FieldName, type FormContent, testResult } from "@/content/forms";
import type { DialogId } from "@/content/types";
import { privacyPath } from "@/content/navigation";
import { useI18n } from "@/lib/i18n/client";
import { track } from "@/lib/integrations/analytics";
import { type RequestResult, sendRequest } from "@/lib/integrations/requests";
import { validateForm, type FormErrors, type FormValues } from "@/lib/forms";
import { buttonClass } from "@/components/ui/buttonClass";
import { Icon } from "@/components/ui/Icon";
import { SmartLink } from "@/components/ui/SmartLink";
import styles from "./dialogs.module.css";

type Props = { dialog: DialogId; content: FormContent; testMode: boolean };

export function RequestForm({ dialog, content, testMode }: Props) {
  const { t, path, locale } = useI18n();
  const page = usePathname();
  const id = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<RequestResult | "idle">("idle");
  const hasErrors = Object.keys(errors).length > 0;

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form)) as FormValues;
    const nextErrors = validateForm(content.fields, values);
    setErrors(nextErrors);
    const first = content.fields.find((field) => nextErrors[field.name]);
    if (first) {
      (form.elements.namedItem(first.name) as HTMLElement | null)?.focus();
      return;
    }
    const result = await sendRequest({ kind: dialog, locale, page, values }, testMode);
    track({ name: "request_result", dialog, result });
    setStatus(result);
  }

  const clearError = (name: FieldName) => {
    if (errors[name]) setErrors((current) => ({ ...current, [name]: undefined }));
  };

  if (status === "sent" || status === "test") {
    const result = status === "sent" ? content.success : { ...content.success, ...testResult };
    return (
      <div className={styles.success} role="status">
        <span className={styles.successIcon}>
          <Icon name="check" size={26} />
        </span>
        <h3>{t(result.title)}</h3>
        <p>{t(result.text)}</p>
        <button type="button" className={styles.again} onClick={() => setStatus("idle")}>
          {result.again}
        </button>
      </div>
    );
  }

  return (
    <form ref={formRef} className={styles.form} onSubmit={handleSubmit} noValidate>
      {hasErrors && (
        <p className={styles.summary} role="alert">
          {content.errorSummary}
        </p>
      )}
      {status === "failed" && (
        <p className={styles.summary} role="alert">
          {t("Nepavyko išsiųsti. Parašykite mums el. paštu arba paskambinkite.")}
        </p>
      )}
      <div className={styles.fields}>
        {content.fields.map((field) => {
          const fieldId = `${id}-${field.name}`;
          const error = errors[field.name];
          const common = {
            id: fieldId,
            name: field.name,
            autoComplete: field.autoComplete ?? "off",
            "aria-required": field.required || undefined,
            "aria-invalid": error ? true : undefined,
            "aria-describedby": error ? `${fieldId}-error` : undefined,
            onChange: () => clearError(field.name),
          };
          return (
            <div key={field.name} className={styles.field} data-field={field.name}>
              <label htmlFor={fieldId}>
                {field.label}
                {!field.required && ` (${t("nebūtina")})`}
              </label>
              {field.type === "select" ? (
                <select {...common} defaultValue="">
                  <option value="">{field.placeholder}</option>
                  {field.options?.map((option) => <option key={option}>{option}</option>)}
                </select>
              ) : (
                <input {...common} type={field.type ?? "text"} placeholder={field.placeholder} maxLength={300} />
              )}
              {error && (
                <p id={`${fieldId}-error`} className={styles.error}>
                  {error}
                </p>
              )}
            </div>
          );
        })}
      </div>
      <button type="submit" className={`${buttonClass("primary")} ${styles.submit}`}>
        {content.submit}
      </button>
      <p className={styles.privacy}>
        {content.privacy} <SmartLink href={path(privacyPath)}>{t("Privatumo politika")}</SmartLink>
      </p>
    </form>
  );
}
