import styles from "./route.module.css";

/* Maršrutas – iš to paties sistemos ekrano kaip užsakymų valdymo puslapyje. */
const route =
  "M215 163L228 168L236 166L268 166L275 168L300 172L313 178L319 180L350 176L362 179L379 194L388 198L398 205L412 220L424 223L454 235L464 244L481 255L486 264L496 271L500 275L517 307L522 312L531 312L542 308L557 308L603 296L634 303L645 302L663 297L670 297L701 288L709 282L718 269L722 258L722 251L724 248L746 239L760 231L768 230L810 212L816 202L828 192L833 182L838 166L848 156L853 146L863 141L868 128L871 125L897 122L935 121L944 117L955 107L973 81L988 67L1004 63L1015 65";

/** Žemėlapis su maršrutu. Dydį ir poslinkį nustato tėvinio elemento --map, --x ir --y. */
export function RouteMap({ part, children }: { part?: string; children?: React.ReactNode }) {
  return (
    <div className={styles.route}>
      {/* eslint-disable-next-line @next/next/no-img-element -- vaizdas keičia mastelį kartu su kamera */}
      <img src="/images/marsruto-zemelapis.webp" alt="" width={1226} height={377} loading="lazy" />
      <svg viewBox="0 0 1226 377">
        <path d={route} pathLength={1} data-part={part} />
        {children}
      </svg>
    </div>
  );
}
