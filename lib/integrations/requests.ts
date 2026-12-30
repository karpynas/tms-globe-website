import { type FieldName, forms } from "@/content/forms";
import type { FormValues } from "@/lib/forms";
import type { DialogId } from "@/content/types";
import type { Locale } from "@/lib/i18n/config";

/** Lankytojo užklausa: demonstracija, konsultacija, bandomoji paskyra arba bendras poreikių aptarimas. */
export type SiteRequest = { kind: DialogId; locale: Locale; page: string; values: FormValues };
/** test – bandomasis režimas: forma patikrinta, bet niekas neišsiųsta. */
export type RequestResult = "sent" | "test" | "failed";

/** TMS sistemos adresas užklausoms (programėlė „website“). Tas pats domenas, todėl papildomų leidimų nereikia. */
export const requestUrl = "/api/v1/website/requests/";
const TIMEOUT = 15_000;

/** Pasirinkimai komandai siunčiami lietuviškai, kad ir kokia kalba užpildyta forma. */
export function sourceValues(kind: DialogId, values: FormValues, translate: (text: string) => string): FormValues {
  const result = { ...values };
  for (const { name, options } of forms[kind].fields) {
    const source = options?.find((option) => translate(option) === values[name]);
    if (source) result[name as FieldName] = source;
  }
  return result;
}

/**
 * Perduoda užklausą TMS sistemai, o ji išsiunčia el. laišką. Sėkmė rodoma tik gavus sistemos patvirtinimą.
 * Bandomojoje svetainėje niekas nesiunčiama.
 */
export async function sendRequest({ values, ...request }: SiteRequest, testMode: boolean): Promise<RequestResult> {
  if (testMode) return "test";
  try {
    const response = await fetch(requestUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...request, ...values }),
      credentials: "omit",
      signal: AbortSignal.timeout(TIMEOUT),
    });
    return response.status === 201 ? "sent" : "failed";
  } catch {
    return "failed";
  }
}
