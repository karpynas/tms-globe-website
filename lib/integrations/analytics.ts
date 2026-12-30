import type { DialogId } from "@/content/types";
import type { Locale } from "@/lib/i18n/config";

export type SiteEvent =
  | { name: "dialog_open"; dialog: DialogId }
  | { name: "request_result"; dialog: DialogId; result: "sent" | "test" | "failed" }
  | { name: "calculator_use"; field: "trucks" | "orders" }
  | { name: "video_play"; id: string }
  | { name: "language_change"; to: Locale };

/**
 * Lankomumo įvykiai. Svetainė juos tik paskelbia naršyklėje („tms:event“), niekur nesiunčia ir slapukų nenaudoja.
 * Prijungus analitiką, jos kodas klausosi šio įvykio gavęs lankytojo sutikimą. Asmens duomenų čia nedėti.
 */
export const track = (event: SiteEvent) => window.dispatchEvent(new CustomEvent("tms:event", { detail: event }));
