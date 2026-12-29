"use client";

import { useId, useRef, useState } from "react";
import type { FieldName, FormContent } from "@/content/forms";
import { externalLinks } from "@/content/navigation";
import { submitForm, validateForm, type FormErrors, type FormValues } from "@/lib/forms";
import { buttonClass } from "@/components/ui/buttonClass";
import { Icon } from "@/components/ui/Icon";
import { SmartLink } from "@/components/ui/SmartLink";
import styles from "./dialogs.module.css";

type Status = "idle" | "sent" | "failed";

export function RequestForm({ content, testMode }: { content: FormContent; testMode: boolean }) {
  const id = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<Status>("idle");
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
    const result = await submitForm(testMode);
    setStatus(result.ok ? "sent" : "failed");
  }

  const clearError = (name: FieldName) => {
    if (errors[name]) setErrors((current) => ({ ...current, [name]: undefined }));
  };

  if (status === "sent") {
    return (
      <div className={styles.success} role="status">
        <span className={styles.successIcon}>
          <Icon name="check" size={26} />
        </span>
        <h3>{content.success.title}</h3>
        <p>{content.success.text}</p>
        {testMode && <TestNotice />}
        <button type="button" className={styles.again} onClick={() => setStatus("idle")}>
          {content.success.again}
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
          Nepavyko išsiųsti. Parašykite mums el. paštu arba paskambinkite.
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
                {!field.required && " (nebūtina)"}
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
        {content.privacy} <SmartLink href={externalLinks.privacy}>Privatumo politika</SmartLink>
      </p>
      {testMode && <TestNotice />}
    </form>
  );
}

const TestNotice = () => (
  <p className={styles.test}>Bandomoji svetainė: įvesti duomenys niekur nesiunčiami ir nesaugomi.</p>
);
