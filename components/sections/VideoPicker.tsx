"use client";

import { useState } from "react";
import type { VideoPickerSection } from "@/content/types";
import { Video } from "@/components/media/Video";
import styles from "./videoPicker.module.css";

/** Vienas grotuvas ir sąrašas šalia: pasirinkus kitą įrašą, pakeičiamas grotuvo vaizdas. */
export function VideoPicker({ items }: { items: VideoPickerSection["items"] }) {
  const [active, setActive] = useState(0);
  const current = items[active];
  return (
    <div className={styles.picker}>
      <Video key={current.id} id={current.id} title={current.title} />
      <ul>
        {items.map((item, index) => (
          <li key={item.id}>
            <button type="button" aria-pressed={index === active} onClick={() => setActive(index)}>
              <strong>{item.title}</strong>
              <span>{item.duration}</span>
              <span>{item.text}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
