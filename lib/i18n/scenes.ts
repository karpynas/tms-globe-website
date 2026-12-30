import type { Section } from "@/content/types";

const files = {
  order: "OrderScene", plan: "PlanScene", drive: "DriveScene", documents: "DocumentScene", invoice: "InvoiceScene", profit: "ProfitScene",
  chatScene: "ChatScene", repairScene: "RepairScene", scanScene: "ScanScene", systemsScene: "SystemsScene",
};

export const homeScenes = ["SystemScene", files.order, files.plan, files.drive, files.documents, files.invoice, files.profit];

/** Kurių judančių vaizdų tekstų reikia puslapiui. */
export function scenesOf(sections: Section[]): string[] {
  const found = new Set<string>();
  const visit = (value: unknown) => {
    if (Array.isArray(value)) value.forEach(visit);
    else if (value && typeof value === "object") {
      const { kind, name } = value as { kind?: string; name?: string };
      const file = files[(kind === "processScene" ? name : kind) as keyof typeof files];
      if (file) found.add(file);
      Object.values(value).forEach(visit);
    }
  };
  visit(sections);
  return [...found];
}
