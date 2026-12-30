"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { useI18n } from "@/lib/i18n/client";
import { track } from "@/lib/integrations/analytics";
import { videoPoster, videoSettings } from "@/content/videos";
import styles from "./media.module.css";

/** Vienu metu groja tik vienas vaizdo įrašas: paleidus kitą, ankstesnis grįžta į viršelį. */
let stopCurrent: (() => void) | undefined;

type Props = { id: string; title: string; width?: number; eager?: boolean };

/** „YouTube“ grotuvas įkeliamas tik paspaudus, iki tol su „YouTube“ nesijungiama. */
export function Video({ id, title, width = 720, eager }: Props) {
  const { t, locale } = useI18n();
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    if (!playing) return;
    const stop = () => setPlaying(false);
    stopCurrent?.();
    stopCurrent = stop;
    return () => {
      if (stopCurrent === stop) stopCurrent = undefined;
    };
  }, [playing]);
  const { play = [76, 50], end } = videoSettings(id);

  if (playing) {
    const params = new URLSearchParams({ autoplay: "1", rel: "0", hl: locale, ...(end && { end: String(end) }) });
    return (
      <div className={styles.video}>
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?${params}`}
          title={title}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
        />
      </div>
    );
  }
  return (
    <button
      type="button"
      className={styles.video}
      aria-label={[t("Leisti vaizdo įrašą „{title}“", { title }), locale !== "lt" && t("Vaizdo įrašas lietuvių kalba")].filter(Boolean).join(". ")}
      onClick={() => {
        setPlaying(true);
        track({ name: "video_play", id });
      }}
    >
      <Image
        src={videoPoster(id)}
        alt=""
        width={1280}
        height={720}
        quality={85}
        sizes={`(max-width: 767px) 100vw, ${width}px`}
        {...(eager && { loading: "eager" as const, fetchPriority: "high" as const })}
      />
      {locale !== "lt" && <span className={styles.videoLanguage}>{t("Vaizdo įrašas lietuvių kalba")}</span>}
      <span className={styles.play} style={{ left: `${play[0]}%`, top: `${play[1]}%` }}>
        <svg width="22" height="24" viewBox="0 0 22 24" aria-hidden="true">
          <path d="M2 1.8v20.4c0 .8.9 1.3 1.6.9l17-10.2c.7-.4.7-1.4 0-1.8l-17-10.2C2.9.5 2 1 2 1.8Z" fill="currentColor" />
        </svg>
      </span>
    </button>
  );
}
