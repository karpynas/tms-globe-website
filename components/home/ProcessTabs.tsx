"use client";

import { useId, useRef, useState } from "react";
import type { HomeContent } from "@/content/types";
import { DocumentScene } from "@/components/scene/DocumentScene";
import { DriveScene } from "@/components/scene/DriveScene";
import { InvoiceScene } from "@/components/scene/InvoiceScene";
import { OrderScene } from "@/components/scene/OrderScene";
import { PlanScene } from "@/components/scene/PlanScene";
import { ProfitScene } from "@/components/scene/ProfitScene";
import { Icon } from "@/components/ui/Icon";
import { TextLink } from "@/components/ui/TextLink";
import styles from "./process.module.css";

const scenes = { order: OrderScene, plan: PlanScene, drive: DriveScene, documents: DocumentScene, invoice: InvoiceScene, profit: ProfitScene };

/** Darbo eigos skirtukai: valdomi pele ir rodyklių klavišais. */
export function ProcessTabs({ steps }: { steps: HomeContent["process"]["steps"] }) {
  const id = useId();
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKeyDown = (event: React.KeyboardEvent) => {
    const last = steps.length - 1;
    const next = {
      ArrowRight: active === last ? 0 : active + 1,
      ArrowLeft: active === 0 ? last : active - 1,
      Home: 0,
      End: last,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <div className={styles.process} data-tone="white">
      <div className={styles.tabs} role="tablist" aria-label="Darbo eigos etapai" onKeyDown={onKeyDown}>
        {steps.map((step, index) => (
          <button
            key={step.title}
            ref={(element) => {
              tabs.current[index] = element;
            }}
            type="button"
            role="tab"
            id={`${id}-tab-${index}`}
            aria-controls={`${id}-panel-${index}`}
            aria-selected={active === index}
            tabIndex={active === index ? 0 : -1}
            onClick={() => setActive(index)}
          >
            <Icon name={step.icon} />
            {step.title}
          </button>
        ))}
      </div>
      {steps.map((step, index) => {
        const Scene = scenes[step.media.name];
        return (
          <div
            key={step.title}
            className={styles.panel}
            role="tabpanel"
            id={`${id}-panel-${index}`}
            aria-labelledby={`${id}-tab-${index}`}
            hidden={active !== index}
          >
            <div className={styles.text}>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
              <TextLink link={step.link} />
            </div>
            <div className={styles.media}>
              <Scene scene={step.media.scene} />
            </div>
          </div>
        );
      })}
    </div>
  );
}
