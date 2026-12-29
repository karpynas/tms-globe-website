import type { DemoListSection, DemoVideo } from "@/content/types";
import { Video } from "@/components/media/Video";
import { TextLink } from "@/components/ui/TextLink";
import styles from "./demos.module.css";

function DemoText({ video, heading: Heading }: { video: DemoVideo; heading: "h2" | "h3" }) {
  return (
    <>
      <p className={styles.duration}>{video.duration}</p>
      <Heading>{video.title}</Heading>
      <p className={styles.text}>{video.text}</p>
      {video.link && <TextLink link={video.link} />}
    </>
  );
}

export function DemoList({ section }: { section: DemoListSection }) {
  return (
    <div className={styles.demos} data-tone="white">
      <section className={styles.featured}>
        <Video id={section.featured.id} title={section.featured.title} eager />
        <div>
          <DemoText video={section.featured} heading="h2" />
        </div>
      </section>
      {section.groups.map((group) => (
        <section key={group.title} className={styles.group}>
          <div className={styles.groupHead}>
            <h2>{group.title}</h2>
            <p className={styles.text}>{group.text}</p>
          </div>
          <ul>
            {group.items.map((video) => (
              <li key={video.id}>
                <Video id={video.id} title={video.title} width={464} />
                <DemoText video={video} heading="h3" />
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
