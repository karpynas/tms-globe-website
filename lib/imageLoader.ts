"use client";

type Props = { src: string; width: number };

/** Oficialios versijos vaizdai: /images/a.webp → /images/w640/a.webp. Dydžius paruošia scripts/release.mjs. */
export default function imageLoader({ src, width }: Props) {
  return src.endsWith(".svg") ? src : src.replace(/^\/images\//, `/images/w${width}/`);
}
