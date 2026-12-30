import type { Media } from "@/content/types";
import { Icon } from "@/components/ui/Icon";
import { Picture } from "@/components/ui/Picture";
import { SmartLink } from "@/components/ui/SmartLink";
import { ChatScene } from "@/components/scene/ChatScene";
import { RepairScene } from "@/components/scene/RepairScene";
import { ScanScene } from "@/components/scene/ScanScene";
import { SystemsScene } from "@/components/scene/SystemsScene";
import { Calculator } from "./Calculator";
import { IntegrationMap } from "./examples";
import { FactsCard } from "./FactsCard";
import { Video } from "./Video";
import styles from "./media.module.css";

type Props = { media: Media; eager?: boolean };

/** Vaizdinė sekcijos dalis: ekranas, nuotrauka, vaizdo įrašas arba duomenų pavyzdys. */
export function MediaBlock({ media, eager }: Props) {
  switch (media.kind) {
    case "calculator":
      return <Calculator />;
    case "integrationMap":
      return <IntegrationMap />;
    case "chatScene":
      return <ChatScene scene={media.scene} />;
    case "repairScene":
      return <RepairScene scene={media.scene} />;
    case "scanScene":
      return <ScanScene scene={media.scene} />;
    case "systemsScene":
      return <SystemsScene scene={media.scene} />;
    case "links":
      return (
        <ul className={styles.links}>
          {media.items.map((item) => (
            <li key={item.href}>
              <SmartLink href={item.href} data-tone="white" data-lift>
                <span>
                  {item.label}
                  <strong>{item.text}</strong>
                </span>
                <Icon name="arrow" size={24} />
              </SmartLink>
            </li>
          ))}
        </ul>
      );
    default:
      return (
        <figure className={styles.figure}>
          <FigureBody media={media} eager={eager} />
          {media.caption && <figcaption>{media.caption}</figcaption>}
        </figure>
      );
  }
}

type FigureMedia = Extract<Media, { kind: "image" | "video" | "facts" | "photoFacts" | "chain" }>;

function FigureBody({ media, eager }: { media: FigureMedia; eager?: boolean }) {
  switch (media.kind) {
    case "image":
      return media.bleed ? (
        <div className={styles.bleed} style={{ aspectRatio: `${media.width} / ${media.height}` }}>
          <Picture image={media} eager={eager} sizes={`(max-width: 767px) 640px, ${media.width}px`} />
        </div>
      ) : (
        <div style={{ "--ratio": `${media.width} / ${media.height}` } as React.CSSProperties}>
          <Picture image={media} eager={eager} className={styles.image} />
        </div>
      );
    case "video":
      return <Video id={media.id} title={media.title} eager={eager} />;
    case "facts":
      return <FactsCard facts={media} />;
    case "photoFacts":
      return (
        <div
          className={styles.photoFacts}
          data-side={media.side}
          style={{ "--ratio": `${media.width} / ${media.height}` } as React.CSSProperties}
        >
          <Picture image={media} eager={eager} />
          <FactsCard facts={media.facts} compact />
        </div>
      );
    case "chain":
      return (
        <ol className={styles.chain}>
          {media.items.map((item) => (
            <li key={item.title} data-tone="white">
              <Icon name={item.icon} size={26} />
              <div>
                <p>{item.title}</p>
                <p>{item.text}</p>
              </div>
            </li>
          ))}
        </ol>
      );
  }
}
