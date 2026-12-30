import { DocumentScene } from "./DocumentScene";
import { DriveScene } from "./DriveScene";
import { InvoiceScene } from "./InvoiceScene";
import { OrderScene } from "./OrderScene";
import { PlanScene } from "./PlanScene";
import { ProfitScene } from "./ProfitScene";

/** Darbo eigos vaizdai nuo užsakymo iki reiso rezultato. */
export const processScenes = {
  order: OrderScene,
  plan: PlanScene,
  drive: DriveScene,
  documents: DocumentScene,
  invoice: InvoiceScene,
  profit: ProfitScene,
};
