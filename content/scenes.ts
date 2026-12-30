import { home } from "./pages/home";
import type { ProcessSceneName, SceneText } from "./types";

/** Pagrindinio puslapio darbo eigos vaizdai naudojami ir sistemos puslapiuose; jų tekstai laikomi vienoje vietoje. */
export function processScene(name: ProcessSceneName): { kind: "processScene"; name: ProcessSceneName; scene: SceneText } {
  const step = home.process.steps.find((item) => item.media.name === name)!;
  return { kind: "processScene", name, scene: step.media.scene };
}
