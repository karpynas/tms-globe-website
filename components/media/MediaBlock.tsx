import type { Media } from "@/content/types";
import { Icon } from "@/components/ui/Icon";
import { Picture } from "@/components/ui/Picture";
import { ChatScene } from "@/components/scene/ChatScene";
import { processScenes } from "@/components/scene/processScenes";
import { RepairScene } from "@/components/scene/RepairScene";
import { ScanScene } from "@/components/scene/ScanScene";
import { SystemsScene } from "@/components/scene/SystemsScene";
import { AiFlow } from "./AiFlow";
import { Calculator } from "./Calculator";
import { IntegrationMap } from "./examples";
import { Video } from "./Video";
import { Caption } from "./Caption";
import styles from "./media.module.css";

type Props = { media: Media; eager?: boolean };

/** Vaizdinė sekcijos dalis: ekranas, nuotrauka, vaizdo įrašas arba duomenų pavyzdys. */
export function MediaBlock({ media, eager }: Props) {
  switch (media.kind) {
    case "calculator":
      return <Calculator />;
    case "integrationMap":
      return <IntegrationMap />;
    case "processScene": {
      const Scene = processScenes[media.name];
      return <Scene scene={media.scene} />;
    }
    case "chatScene":
      return <ChatScene scene={media.scene} />;
    case "repairScene":
      return <RepairScene scene={media.scene} />;
    case "scanScene":
      return <ScanScene scene={media.scene} />;
    case "systemsScene":
      return <SystemsScene scene={media.scene} />;
    case "aiFlow":
      return <AiFlow flow={media.flow} />;
    default:
      return (
        <figure className={styles.figure}>
          <FigureBody media={media} eager={eager} />
          <Caption text={media.caption} src={media.kind === "image" ? media.src : undefined} />
        </figure>
      );
  }
}

type FigureMedia = Extract<Media, { kind: "image" | "video" | "photoScreen" | "chain" }>;

function FigureBody({ media, eager }: { media: FigureMedia; eager?: boolean }) {
  switch (media.kind) {
    case "image":
      return (
        <div
          className={media.bleed ? styles.bleed : undefined}
          data-phone={media.phone && ""}
          style={
            {
              "--ratio": `${media.width} / ${media.height}`,
              ...(media.phone && {
                "--phone-width": `${media.phone.width}px`,
                "--phone-height": `${media.phone.height}px`,
                "--phone-x": `${-(media.phone.x ?? 0)}px`,
              }),
            } as React.CSSProperties
          }
        >
          <Picture
            image={media}
            eager={eager}
            className={media.bleed ? undefined : styles.image}
            sizes={`(max-width: 767px) ${media.phone ? `${media.phone.width}px` : media.bleed ? "640px" : "100vw"}, ${media.width}px`}
          />
        </div>
      );
    case "video":
      return <Video id={media.id} title={media.title} eager={eager} />;
    case "photoScreen":
      return (
        <div
          className={styles.photoScreen}
          data-side={media.side}
          style={{ "--ratio": `${media.width} / ${media.height}` } as React.CSSProperties}
        >
          <Picture image={media} eager={eager} />
          <div data-wide={media.screen.width > 500 || undefined}>
            <Picture image={media.screen} eager={eager} />
          </div>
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
