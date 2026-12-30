"use client";

import { useId, useRef, useState } from "react";
import type { HomeContent, ProcessMedia } from "@/content/types";
import { ReportCard } from "@/components/media/ReportCard";
import { DriveScene } from "@/components/scene/DriveScene";
import { OrderScene } from "@/components/scene/OrderScene";
import { PlanScene } from "@/components/scene/PlanScene";
import { Icon } from "@/components/ui/Icon";
import { Picture } from "@/components/ui/Picture";
import { TextLink } from "@/components/ui/TextLink";
import styles from "./process.module.css";

const scenes = { order: OrderScene, plan: PlanScene, drive: DriveScene };

function StepMedia({ media }: { media: ProcessMedia }) {
  switch (media.kind) {
    case "scene": {
      const Scene = scenes[media.name];
      return <Scene scene={media.scene} />;
    }
    case "report":
      return <ReportCard report={media.report} />;
    case "documents":
      return (
        <>
          <Picture image={media.image} />
          <div className={styles.files}>
            <p>{media.title}</p>
            <ul>
              {media.items.map((item) => (
                <li key={item.title}>
                  <Icon name="purchases" size={24} />
                  <div>
                    <strong>{item.title}</strong>
                    {item.text}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </>
      );
    default:
      return <Picture image={media.image} />;
  }
}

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
      {steps.map((step, index) => (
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
          <div className={styles.media} data-kind={step.media.kind}>
            <StepMedia media={step.media} />
          </div>
        </div>
      ))}
    </div>
  );
}
