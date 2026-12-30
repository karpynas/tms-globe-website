"use client";

import type { SceneText } from "@/content/types";
import styles from "./drive.module.css";
import list from "./list.module.css";
import { RouteMap } from "./RouteMap";
import { type PaintArgs, ScenePlayer } from "./ScenePlayer";
import { Shape } from "./Shape";
import { Check, setStatus, Status, System, SystemList, transportHeads, transportOrders, TwoLines } from "./SystemList";
import { type Frame, type SceneLayout, valuesAt } from "./timeline";
import ui from "./ui.module.css";

/* Demonstraciniai duomenys: tęsiamas „Planavimo“ skirtuko reisas.
   Būsenų seka – kaip sistemoje: pakrovus „Pakrautas“, iškrovus „Iškrautas“, gavus CMR „Baigtas“. */
const stopStatuses: Record<string, string> = { planned: "Suplanuotas", progress: "Vykdomas", arrived: "Atvyko", completed: "Baigtas" };
const stops = [
  { title: "Pasikrovimas", address: "Industrieweg 12, 3542 Utrecht", date: "2027-01-14, FIX 08:00" },
  { title: "Išsikrovimas", address: "Hafenstraße 8, 30419 Hannover", date: "2027-01-15, FIX 08:00" },
];

const chat = { question: "Labas, kada būsi Hanoveryje?", answer: "Apie 7:40. Kelyje spūsčių nėra." };

const timing = { duration: 28.2, stillTime: 27, stepStarts: [0, 4.9, 9.9, 13.8, 21.4] };
/** Vilkiko nuvažiuota maršruto dalis. */
const drive: Frame[] = [[9.9, 0], [14.4, 0.62], [21.2, 1]];

const wide: SceneLayout = {
  width: 860,
  height: 420,
  camera: [[0.9, 0.878, 0, 0], [1.9, 1, 0, 40]],
  cursor: [[1.2, 360, 400], [2.1, 30, 178], [2.4, 30, 178], [3.2, 440, 76], [3.6, 440, 76], [4.3, 560, 300], [13.6, 700, 380], [14.5, 793, 85], [14.8, 793, 85], [15.4, 690, 438], [17.3, 690, 438], [17.7, 834, 438], [18.2, 834, 438], [18.8, 700, 380]],
};

const compact: SceneLayout = {
  width: 320,
  height: 320,
  camera: [[0.7, 0.5, 0, 0], [1.6, 0.86, 0, 40], [2.4, 0.86, 0, 40], [3.1, 0.86, 250, 40], [3.5, 0.86, 250, 40], [4, 0.86, 606, 40]],
  cursor: [[1.1, 240, 330], [2.1, 30, 178], [2.4, 30, 178], [3.2, 440, 76], [3.6, 440, 76], [4.3, 640, 300], [13.6, 800, 300], [14.5, 942, 78], [14.8, 942, 78], [15.4, 780, 384], [17.3, 780, 384], [17.7, 952, 384], [18.2, 952, 384], [18.8, 850, 320]],
};

const clicks = [2.2, 3.35, 14.6, 15.5, 17.9];
const typed = (text: string, time: number, from: number, to: number) =>
  text.slice(0, Math.max(0, Math.round(((time - from) / (to - from)) * text.length)));

function paint({ parts, time, show }: PaintArgs<SceneLayout>) {
  const within = (from: number, to: number) => time > from && time < to;
  const stopStatus = (part: string, key: string) => {
    parts[part].dataset.status = key;
    parts[part].textContent = stopStatuses[key];
  };

  show("check", time > 2.2);
  show("row", time > 2.2);
  show("send", time > 2.4);
  setStatus(parts.listStatus, time > 3.7 ? "approved" : "new");

  show("wash", time > 4.9);
  show("card", time > 4.9);
  const order = time > 24.8 ? "completed" : time > 23.2 ? "unloaded" : time > 8.5 ? "loaded" : "approved";
  setStatus(parts.order, order);
  stopStatus("stop0", time > 8.3 ? "completed" : time > 6.9 ? "arrived" : "progress");
  stopStatus("stop1", time > 23 ? "completed" : time > 22.2 ? "arrived" : time > 9.9 ? "progress" : "planned");

  // Vairuotojo įrenginys: pasikrovimas, o kelionės gale – išsikrovimas.
  const unloading = time > 12;
  show("tablet", within(5.3, 9.5) || within(21.4, 25.7));
  parts.task.textContent = stops[unloading ? 1 : 0].address;
  parts.taskTitle.textContent = stops[unloading ? 1 : 0].title;
  parts.taskDate.textContent = stops[unloading ? 1 : 0].date;
  parts.finish.textContent = unloading ? "Iškrauta" : "Pakrauta";
  show("arrive", time > (unloading ? 22.1 : 6.8));
  show("finish", within(8.2, 12) || time > 22.9);
  show("attach", time > 24.4);
  show("cmr", time > 24.8);

  // Pokalbis su vairuotoju: ikona prie vilkiko atidaro langą šone.
  show("chatIcon", within(13.8, 21.2));
  show("chat", within(14.7, 21));
  const sent = time > 18;
  parts.message.textContent = sent ? "" : typed(chat.question, time, 15.6, 17.1);
  show("messageField", within(15.5, 18));
  show("question", sent);
  show("answer", time > 19.2);

  // Vilkikas pajuda pakrovus ir sustoja iškrovimo vietoje.
  const path = parts.path as unknown as SVGPathElement;
  const passed = valuesAt(drive, time)[0];
  const point = path.getPointAtLength(path.getTotalLength() * passed);
  parts.truck.setAttribute("transform", `translate(${point.x} ${point.y})`);

  return {
    cursor: within(1.4, 4.6) || within(13.9, 18.7),
    pressed: clicks.some((click) => within(click - 0.08, click + 0.12)),
  };
}

function Pin({ x, y, name }: { x: number; y: number; name: "pin" | "pinDown" }) {
  return (
    <g transform={`translate(${x - 20} ${y - 50})`}>
      <Shape name={name} size={48} color="#0d1666" />
    </g>
  );
}

function List() {
  return (
    <System page="Pervežimai">
      <SystemList
        action={{ label: "Išsiųsti užduotį vairuotojui", width: 214, part: "send" }}
        columns="20px 86px 172px 104px 180px 104px 98px 120px"
        heads={[...transportHeads, "Vilkikas"]}
        rows={transportOrders.map((order, i) => ({
          key: order.code,
          part: i ? undefined : "row",
          cells: [
            <Check key="check" part={i ? undefined : "check"} />,
            order.code,
            order.from,
            <span key="load"><TwoLines lines={order.load} /></span>,
            order.to,
            <span key="unload"><TwoLines lines={order.unload} /></span>,
            <Status key="status" name={order.status} part={i ? undefined : "listStatus"} />,
            order.truck,
          ],
        }))}
      />
    </System>
  );
}

function OrderCard() {
  return (
    <div className={`${ui.window} ${styles.card}`} data-part="card">
      <p>
        <strong>Užsakymas #R27010020</strong>
        <Status name="approved" part="order" />
        <span>DEM103 / SEM103</span>
        <i data-part="chatIcon"><Shape name="chat" size={16} /></i>
      </p>
      <div className={styles.map}>
        <RouteMap part="path">
          <Pin x={215} y={163} name="pin" />
          <Pin x={1015} y={65} name="pinDown" />
          <g data-part="truck">
            <circle r="30" fill="#fff" />
            <circle r="26" fill="#285aff" />
            <g transform="translate(-17 -17)"><Shape name="truck" size={34} color="#fff" /></g>
          </g>
        </RouteMap>
      </div>
      <div className={styles.stops}>
        {stops.map((stop, i) => (
          <div key={stop.title}>
            <span>{stop.title}</span>
            <b className={list.status} data-status="planned" data-part={`stop${i}`}>Suplanuotas</b>
            <strong>{stop.address}</strong>
            {stop.date}
          </div>
        ))}
        <div className={styles.cmr} data-part="cmr">
          <Shape name="file" size={20} color="#285aff" />
          <span>Failai</span>
          <strong>CMR.pdf</strong>
        </div>
      </div>
    </div>
  );
}

function Tablet() {
  return (
    <div className={styles.tablet} data-part="tablet">
      <div>
        <header><span>Užduotys</span><span>DEM103</span></header>
        <p data-part="taskTitle">Pasikrovimas</p>
        <strong data-part="task">{stops[0].address}</strong>
        <span data-part="taskDate">{stops[0].date}</span>
        <footer>
          <span data-part="arrive">Atvyko</span>
          <span data-part="finish">Pakrauta</span>
        </footer>
        <em data-part="attach"><Shape name="file" size={15} />CMR prisegtas</em>
      </div>
    </div>
  );
}

function Chat() {
  return (
    <div className={`${ui.side} ${styles.chat}`} data-part="chat">
      <strong>Kazys Kazlauskas</strong>
      <p><Shape name="truck" size={17} />DEM103 / SEM103</p>
      <div className={styles.messages}>
        <span data-on="">Pakrauta, išvažiavau.</span>
        <span data-own="" data-part="question">{chat.question}</span>
        <span data-part="answer">{chat.answer}</span>
      </div>
      <div className={styles.message} data-part="messageField">
        <span data-part="message" />
        <i><Shape name="send" size={15} color="#fff" /></i>
      </div>
    </div>
  );
}

/** Vykdymas: užduotis vairuotojui → pakrovimas → vilkikas žemėlapyje → pokalbis su vairuotoju → iškrovimas ir CMR. */
export function DriveScene({ scene }: { scene: SceneText }) {
  return (
    <ScenePlayer scene={scene} timing={timing} wide={wide} compact={compact} paint={paint}>
      <List />
      <div className={ui.wash} data-part="wash" />
      <OrderCard />
      <Tablet />
      <Chat />
    </ScenePlayer>
  );
}
