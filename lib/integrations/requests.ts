import type { FormValues } from "@/lib/forms";
import type { DialogId } from "@/content/types";
import type { Locale } from "@/lib/i18n/config";

/** Lankytojo užklausa: demonstracija, konsultacija, bandomoji paskyra arba bendras poreikių aptarimas. */
export type SiteRequest = { kind: DialogId; locale: Locale; page: string; values: FormValues };
/** test – bandomasis režimas: forma patikrinta, bet niekas neišsiųsta. */
export type RequestResult = "sent" | "test" | "failed";

/**
 * Užklausų perdavimo vieta. Kol patvirtinto serverio adreso nėra, bandomojoje svetainėje niekas nesiunčiama,
 * o pagrindinėje – forma praneša, kad išsiųsti nepavyko, ir pasiūlo parašyti arba paskambinti.
 * Prijungiant čia iškviečiamas sutartas adresas. Kiekviena „kind“ reikšmė gali keliauti skirtingu keliu
 * (žr. docs/integracija.md).
 */
export async function sendRequest(request: SiteRequest, testMode: boolean): Promise<RequestResult> {
  void request;
  return testMode ? "test" : "failed";
}
