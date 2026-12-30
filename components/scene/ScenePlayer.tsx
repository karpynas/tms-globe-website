"use client";

import { useEffect, useRef, useState } from "react";
import type { SceneText } from "@/content/types";
import { useT } from "@/lib/i18n/client";
import type { Translate } from "@/lib/i18n/core";
import { Shape } from "./Shape";
import { type SceneLayout, valuesAt } from "./timeline";
import styles from "./player.module.css";

export type PaintArgs<Layout extends SceneLayout> = {
  /** Vaizdo dalys pagal „data-part“ pavadinimą. */
  parts: Record<string, HTMLElement>;
  time: number;
  layout: Layout;
  show: (part: string, on: boolean) => void;
  t: Translate;
};

type Props<Layout extends SceneLayout> = {
  scene: SceneText;
  /** stillTime – kadras, rodomas, kai įrenginyje išjungtos animacijos. */
  timing: { duration: number; stillTime: number; stepStarts: number[] };
  wide: Layout;
  compact: Layout;
  /** Nupiešia vieną akimirką ir pasako, ar matomas bei paspaustas žymeklis. */
  paint: (args: PaintArgs<Layout>) => { cursor: boolean; pressed: boolean };
  /** Vienas iš vaikų turi turėti data-part="world" – jį judina kamera. */
  children: React.ReactNode;
};

export function ScenePlayer<Layout extends SceneLayout>({ scene, timing, wide, compact, paint, children }: Props<Layout>) {
  const t = useT();
  const frame = useRef<HTMLDivElement>(null);
  const control = useRef<{ seek: (time: number) => void; play: (on: boolean) => void }>(null);
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    const root = frame.current;
    if (!root) return;
    const parts: Record<string, HTMLElement> = {};
    for (const element of root.querySelectorAll<HTMLElement>("[data-part]")) parts[element.dataset.part!] = element;
    const phone = matchMedia("(max-width: 767px)");
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let layout = phone.matches ? compact : wide;
    let time = reduced ? timing.stillTime : 0;
    let running = !reduced;
    let visible = false;
    let last = 0;
    let request = 0;

    const show = (part: string, on: boolean) => parts[part].toggleAttribute("data-on", on);

    const draw = () => {
      const [zoom, x, y] = valuesAt(layout.camera, time);
      const [cursorX, cursorY] = valuesAt(layout.cursor, time);
      const { cursor, pressed } = paint({ parts, time, layout, show, t });
      parts.world.style.transform = `scale(${zoom}) translate(${-x}px, ${-y}px)`;
      parts.cursor.style.transform = `translate(${(cursorX - x) * zoom - 3}px, ${(cursorY - y) * zoom - 2}px) scale(${pressed ? 0.88 : 1})`;
      show("cursor", cursor);
      show("stage", time < timing.duration - 0.45);
      setStep(timing.stepStarts.findLastIndex((start) => time >= start));
    };

    const tick = (now: number) => {
      // Pirmo kadro laikas gali būti ankstesnis už paleidimo akimirką.
      time += Math.min(0.05, Math.max(0, (now - last) / 1000));
      if (time > timing.duration) time = 0;
      last = now;
      draw();
      request = requestAnimationFrame(tick);
    };
    const update = () => {
      cancelAnimationFrame(request);
      if (!running || !visible) return;
      last = performance.now();
      request = requestAnimationFrame(tick);
    };
    const fit = () => {
      layout = phone.matches ? compact : wide;
      parts.stage.style.transform = `scale(${parts.view.clientWidth / layout.width})`;
      draw();
    };

    const resize = new ResizeObserver(fit);
    resize.observe(parts.view);
    // Vaizdas juda tik tada, kai jis matomas ekrane.
    const watch = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    watch.observe(root);
    control.current = {
      seek: (value) => {
        time = value;
        draw();
      },
      play: (on) => {
        running = on;
        update();
      },
    };
    // eslint-disable-next-line react-hooks/set-state-in-effect -- įrenginio nuostata žinoma tik naršyklėje
    if (reduced) setPlaying(false);
    return () => {
      cancelAnimationFrame(request);
      resize.disconnect();
      watch.disconnect();
    };
  }, [timing, wide, compact, paint, t]);

  const player = (
    <div
      className={styles.frame}
      ref={frame}
      data-scene=""
      style={{ "--width": wide.width, "--height": wide.height } as React.CSSProperties}
    >
      <div role="img" aria-label={scene.label} data-nosnippet="">
        <div className={styles.view} data-part="view" aria-hidden="true">
          <div className={styles.stage} data-part="stage" data-on="">
            {children}
            <svg className={styles.cursor} data-part="cursor" width="26" height="30" viewBox="0 0 26 30">
              <path d="M3 2v21l5.600-5 3.700 8.600 4-1.800-3.700-8.300H20z" fill="#0d1666" stroke="#fff" strokeWidth="2" strokeLinejoin="round" />
            </svg>
          </div>
        </div>
      </div>
      <div className={styles.bar}>
        <p>{scene.steps[step].text}</p>
        <div className={styles.steps}>
          {scene.steps.map((item, i) => (
            <button
              key={item.name}
              type="button"
              aria-label={item.name}
              title={item.name}
              aria-current={i === step ? "step" : undefined}
              onClick={() => control.current?.seek(timing.stepStarts[i] + 0.01)}
            />
          ))}
        </div>
        <button
          type="button"
          className={styles.toggle}
          aria-label={playing ? t("Sustabdyti vaizdą") : t("Leisti vaizdą")}
          onClick={() => {
            control.current?.play(!playing);
            setPlaying(!playing);
          }}
        >
          <Shape name={playing ? "pause" : "play"} size={16} />
        </button>
      </div>
    </div>
  );
  if (!scene.note) return player;
  return (
    <>
      {player}
      <p className={styles.note}>{scene.note}</p>
    </>
  );
}
