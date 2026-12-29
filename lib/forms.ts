import type { FieldName, FormField } from "@/content/forms";

export type FormValues = Partial<Record<FieldName, string>>;
export type FormErrors = Partial<Record<FieldName, string>>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
export const isEmail = (value: string) => EMAIL.test(value.trim());
export const isPhone = (value: string) => /^\+?[\d\s()-]+$/.test(value.trim()) && value.replace(/\D/g, "").length >= 7;

const validators = {
  email: isEmail,
  phone: isPhone,
  contact: (value: string) => isEmail(value) || isPhone(value),
};

export function validateForm(fields: FormField[], values: FormValues): FormErrors {
  const errors: FormErrors = {};
  for (const field of fields) {
    const value = (values[field.name] ?? "").trim();
    if (!value ? field.required : field.validate && !validators[field.validate](value)) {
      errors[field.name] = field.error;
    }
  }
  return errors;
}

/**
 * Formų pateikimas. Bandomajame etape duomenys niekur nesiunčiami ir nesaugomi.
 * Oficialiam paleidimui čia prijunkite serverio maršrutą arba CRM. Kol jis neprijungtas,
 * pagrindinėje aplinkoje forma praneša klaidą, o ne tariamą sėkmę.
 */
export async function submitForm(testMode: boolean): Promise<{ ok: boolean }> {
  return { ok: testMode };
}
