"use client";

import { useEffect, useRef, useState } from "react";
import type { HomeContent } from "@/content/types";
import { compactLayout, duration, progress, stepStarts, stillTime, valuesAt, wideLayout } from "./sceneTimeline";
import styles from "./scene.module.css";

/* Demonstraciniai duomenys. Tikrų klientų, vairuotojų ar vilkikų čia nėra. */
const columns = [590, 760, 930, 1100];
const rows = [136, 336, 536];
const days = ["2027-01-12", "2027-01-13", "2027-01-14", "2027-01-15"];
const menu = ["Užsakymai", "Pervežimai", "Finansai", "Vairuotojų veikla", "Remontai", "Ataskaitos", "Nustatymai"];
const trucks = [
  { number: "DEM103 / SEM103", driver: "Kazys Kazlauskas" },
  { number: "DEM102 / SEM102", driver: "Petras Petraitis" },
  { number: "DEM101 / SEM101", driver: "Jonas Jonaitis" },
];
const vilnius = ["Logistikos g. 1, LT-02241", "Vilnius, Lietuva"];
const kaunas = ["Pramonės g. 12, LT-52367", "Kaunas, Lietuva"];
const orders = [
  { place: vilnius, date: "2027-01-13", time: "FIX 08:00" },
  { place: kaunas, date: "2027-01-14", time: "08:00 - 12:00" },
  { place: ["Noliktavu iela 3, LV-1057", "Riga, Latvija"], date: "2027-01-15", time: "08:00 - 12:00" },
];
const statuses = ["Vykdomas", "Atvyko", "Baigtas"];
const statusKeys = ["", "progress", "arrived", "done"];
const taskTitles = ["Nauja užduotis", "Vykdoma dabar", "Vykdoma dabar", "Atlikta"];

const shapes = {
  up: { box: "0 0 9 12", d: "M4.5 0 9 5H6.5v7h-4V5H0z" },
  down: { box: "0 0 9 12", d: "M4.5 12 0 7h2.500V0h4v7H9z" },
  clock: {
    box: "0 0 18 18",
    d: "M9 1.5a7.500 7.500 0 1 0 0 15 7.500 7.500 0 0 0 0-15Zm2.660 10.350-3.060-1.880a.75.75 0 0 1-.36-.64V5.810a.57.57 0 0 1 1.130 0v3.340l2.880 1.730a.57.57 0 0 1-.59.970Z",
  },
  truck: {
    box: "0 0 20 20",
    d: "M.92 8.080l1.200-3.600a1.670 1.670 0 0 1 1.580-1.150h4.630C9.250 3.330 10 4.080 10 5v3.330h7.500c.92 0 1.670.75 1.670 1.670v2.500c0 .92-.75 1.670-1.670 1.670h-.83a2.500 2.500 0 0 1-5 0H8.330a2.500 2.500 0 0 1-5 0H2.500A1.670 1.670 0 0 1 .83 12.500V8.600c0-.18.030-.35.090-.52ZM14.170 15a.83.83 0 1 0 0-1.670.83.83 0 0 0 0 1.670ZM5.830 15a.83.83 0 1 0 0-1.670.83.83 0 0 0 0 1.670Zm2.500-6.670V5H3.700L2.590 8.330h5.740Z",
  },
  wheel: {
    box: "0 0 18 18",
    d: "M9 0C4.044 0 0 4.045 0 9c0 4.956 4.045 9 9 9 4.956 0 9-4.045 9-9 0-4.956-4.045-9-9-9Zm0 2.145c3.422 0 6.266 2.520 6.774 5.800h-1.828c-1.160 0-2.262-.465-3.023-1.276a2.639 2.639 0 0 0-3.846 0c-.761.811-1.863 1.276-3.023 1.276H2.226c.508-3.280 3.352-5.800 6.774-5.800Zm0 8.964c-.872 0-1.582-.710-1.582-1.582 0-.872.710-1.582 1.582-1.582.872 0 1.582.710 1.582 1.582 0 .873-.710 1.582-1.582 1.582Zm-6.384.390c.604-.236 1.040-.390 1.638-.390a3.167 3.167 0 0 1 3.128 3.639h-.001c-.043.294-.128.580-.250.849A6.887 6.887 0 0 1 2.616 11.500Zm8.253 4.097a3.145 3.145 0 0 1-.250-.848h-.001c-.338-2.243 1.733-4.094 3.880-3.549.226.058.509.153.886.300a6.887 6.887 0 0 1-4.515 4.097Z",
  },
  gps: {
    box: "0 0 18 16",
    d: "M3.432.988a8.241 8.241 0 0 0-2.307 5.738c0 2.152.83 4.217 2.307 5.738a.592.592 0 0 1-.007.813.55.55 0 0 1-.789.007A9.419 9.419 0 0 1 0 6.726C0 4.266.948 1.908 2.636.17a.55.55 0 0 1 .789.007c.217.223.22.585.007.812m2.387 2.460c-1.757 1.810-1.757 4.746 0 6.557.142.146.198.360.146.560a.572.572 0 0 1-.399.410.552.552 0 0 1-.544-.150 5.887 5.887 0 0 1-1.648-4.099c0-1.537.593-3.012 1.648-4.099a.552.552 0 0 1 .797 0c.220.227.220.594 0 .821m6.363-.820a.554.554 0 0 1 .796 0 5.887 5.887 0 0 1 1.648 4.098 5.887 5.887 0 0 1-1.648 4.100.552.552 0 0 1-.544.150.572.572 0 0 1-.398-.410.592.592 0 0 1 .146-.561c1.757-1.811 1.757-4.746 0-6.557a.589.589 0 0 1 0-.820M14.569.170a.55.55 0 0 1 .795 0c3.515 3.621 3.515 9.492 0 13.114a.55.55 0 0 1-.788-.007.592.592 0 0 1-.007-.813 8.241 8.241 0 0 0 2.307-5.738c0-2.152-.830-4.216-2.307-5.738a.592.592 0 0 1 0-.820ZM6.750 6.726c0-1.205.896-2.208 2.061-2.310 1.165-.100 2.212.735 2.408 1.922.195 1.188-.524 2.332-1.656 2.634v6.448c0 .320-.252.580-.563.580a.571.571 0 0 1-.562-.580V8.972C7.444 8.707 6.750 7.784 6.750 6.726",
  },
  grip: { box: "0 0 10 16", d: "M2 0h2v3H1V0zM7 0h2v3H6V0zM1 6h3v3H1zM6 6h3v3H6zM1 12h3v3H1zM6 12h3v3H6z" },
  play: { box: "0 0 16 16", d: "M4 2.500v11l9-5.500z" },
  pause: { box: "0 0 16 16", d: "M4 3h3v10H4zM9 3h3v10H9z" },
};

function Shape({ name, size, color }: { name: keyof typeof shapes; size: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox={shapes[name].box} fill={color ?? "currentColor"} aria-hidden="true" focusable="false">
      <path d={shapes[name].d} />
    </svg>
  );
}

const at = (left: number, top: number): React.CSSProperties => ({ left, top });

type StopProps = { unload?: boolean; code: string; done?: boolean; place: string[]; time: string; part?: string };

function Stop({ unload, code, done, place, time, part }: StopProps) {
  return (
    <>
      <div className={styles.stopHead}>
        <Shape name={unload ? "down" : "up"} size={12} color="#285aff" />
        <span className={styles.code} data-part={part} data-status={done ? "done" : undefined}>{code}</span>
        <span className={styles.info}>i</span>
      </div>
      {place[0]}
      <br />
      {place[1]}
      <div className={styles.time}>
        <Shape name="clock" size={17} color={time.startsWith("FIX") ? "#f15642" : "#9ea2c2"} />
        {time}
      </div>
    </>
  );
}

function Day({ column, row, moving, part, children }: { column: number; row: number; moving?: boolean; part?: string; children?: React.ReactNode }) {
  return (
    <div className={styles.day} data-moving={moving || undefined} data-part={part} style={at(columns[column] + 5, rows[row])}>
      {children}
    </div>
  );
}

function Order({ order, part, style }: { order: (typeof orders)[number]; part?: string; style?: React.CSSProperties }) {
  return (
    <div className={styles.order} data-part={part} style={style}>
      <span>
        {order.place[0]}
        <br />
        {order.place[1]}
      </span>
      <span>
        {order.date}
        <br />
        {order.time}
      </span>
      <Shape name="grip" size={14} color="#9ea2c2" />
    </div>
  );
}

function Calendar() {
  return (
    <div className={styles.world} data-part="world">
      <div className={styles.menu}>
        <span>Pagrindinis</span>
        {menu.map((item) => <span key={item}>{item}</span>)}
      </div>
      <div className={styles.orders}>
        <div className={styles.ordersTitle}>Nauji užsakymai</div>
        <div className={styles.ordersHead}>
          <span>Pakrovimo vieta</span>
          <span>Pakrovimo data</span>
        </div>
        {orders.map((order, i) => (
          <Order key={order.date} order={order} part={i ? undefined : "source"} style={{ top: 92 + i * 68 }} />
        ))}
      </div>
      <div className={styles.sheet} />
      <div className={styles.head} style={{ ...at(340, 88), width: 245 }}>Transportas</div>
      {days.map((day, i) => (
        <div key={day} className={styles.head} style={at(columns[i] + 5, 88)}>
          {day}
          <span className={styles.info}>i</span>
        </div>
      ))}
      {trucks.map((truck, i) => (
        <div key={truck.number} className={styles.truck} style={at(340, rows[i])}>
          <div className={styles.truckHead}>
            <Shape name="truck" size={20} />
            <span className={styles.code}>{truck.number}</span>
            <Shape name="wheel" size={18} color="#e59c46" />
            <Shape name="gps" size={19} color="#29c581" />
          </div>
          <div className={styles.truckRows}>
            <div><span>Vairuotojas:</span>{truck.driver}</div>
            <div><span>Vežėjas:</span>Demo vežėjas, UAB</div>
            <div><span>Vadybininkas:</span>Rasa Demaitė</div>
          </div>
          Tentinė
        </div>
      ))}

      <Day column={0} row={0}><Stop unload code="R27010010" done place={vilnius} time="10:00 - 14:00" /></Day>
      <Day column={1} row={0} />
      <Day column={2} row={0} />
      <Day column={3} row={0} />
      <Day column={0} row={1}><Stop code="R27010013" done place={kaunas} time="08:00 - 12:00" /></Day>
      <Day column={1} row={1} moving />
      <Day column={2} row={1}><Stop unload code="R27010013" place={["Skladová 3, 198 00", "Praha, Čekija"]} time="10:00 - 14:00" /></Day>
      <Day column={3} row={1} />
      <Day column={0} row={2} />
      <Day column={1} row={2}><Stop code="R27010012" done place={vilnius} time="08:00 - 12:00" /></Day>
      <Day column={2} row={2} moving />
      <Day column={3} row={2}><Stop unload code="R27010012" place={["Lagerstraße 7, 85748", "München, Vokietija"]} time="10:00 - 14:00" /></Day>

      <div className={styles.planned} data-part="planned">
        <Day column={1} row={0} part="cell">
          <Stop code="R27010020" place={vilnius} time="FIX 08:00" part="code" />
          <div className={styles.confirm} data-part="confirm">
            <span data-part="button">Patvirtinti ir nusiųsti vairuotojui</span>
            Atšaukti
          </div>
        </Day>
        <Day column={2} row={0} moving />
        <Day column={3} row={0}><Stop unload code="R27010020" place={["Hafenweg 10, 21129", "Hamburg, Vokietija"]} time="FIX 08:00" /></Day>
      </div>

      <div className={styles.veil} data-part="veil" />
      <div className={styles.assign} data-part="assign">
        <span>Priskirti vilkikui</span>
        <strong>{trucks[0].number}</strong>
        <span>
          <Shape name="wheel" size={17} color="#e59c46" />
          {trucks[0].driver}
        </span>
        <div>
          Pakrovimas
          <br />
          {orders[0].date}
        </div>
      </div>
      <Order order={orders[0]} part="dragged" />
    </div>
  );
}

function Tablet() {
  return (
    <div className={styles.tablet} data-part="tablet">
      <div className={styles.screen}>
        <div className={styles.tabletHead}>
          <div><span>14:20</span><span>DEM103</span></div>
          <div><span>Pranešimai</span><span>Užduotys</span><span>Skeneris</span><span>Navigacija</span></div>
        </div>
        <div className={styles.tasks}>
          <div data-part="taskTitle">{taskTitles[0]}</div>
          <div data-part="task">
            <strong>Logistikos g. 1, LT-02241 Vilnius</strong>
            Pakrovimas
            <br />
            <span>Data ir laikas:</span> 2027-01-13, FIX 08:00
          </div>
          <div>Kita užduotis</div>
          <div>
            <strong>Hafenweg 10, 21129 Hamburg</strong>
            Iškrovimas
            <br />
            <span>Data ir laikas:</span> 2027-01-15, FIX 08:00
          </div>
        </div>
        <div className={styles.keys}><i /><i /><i /></div>
      </div>
    </div>
  );
}

type Scene = { seek: (time: number) => void; play: (on: boolean) => void };

export function SystemScene({ scene }: { scene: HomeContent["hero"]["scene"] }) {
  const frame = useRef<HTMLDivElement>(null);
  const control = useRef<Scene>(null);
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    const root = frame.current;
    if (!root) return;
    const parts: Record<string, HTMLElement> = {};
    for (const element of root.querySelectorAll<HTMLElement>("[data-part]")) parts[element.dataset.part!] = element;
    const statusItems = [...parts.statuses.children] as HTMLElement[];
    const phone = matchMedia("(max-width: 767px)");
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let layout = phone.matches ? compactLayout : wideLayout;
    let time = reduced ? stillTime : 0;
    let running = !reduced;
    let visible = false;
    let last = 0;
    let request = 0;

    const show = (part: string, on: boolean) => parts[part].toggleAttribute("data-on", on);

    const draw = () => {
      const [zoom, x, y] = valuesAt(layout.camera, time);
      const [cursorX, cursorY] = valuesAt(layout.cursor, time);
      const dragging = time > 3.5 && time < 6.3;
      const pressed = time > 8.7 && time < 8.95;
      const sent = time > 9;
      const status = time > 15 ? 3 : time > 13.5 ? 2 : time > 12 ? 1 : 0;
      const driverView = time > 9.5 && time < 16.1;

      parts.world.style.transform = `scale(${zoom}) translate(${-x}px, ${-y}px)`;
      parts.cursor.style.transform = `translate(${(cursorX - x) * zoom - 3}px, ${(cursorY - y) * zoom - 2}px) scale(${pressed || dragging ? 0.88 : 1})`;
      show("cursor", time > 1.6 && time < 9.9);

      const shrink = 1 - 0.45 * progress(time, 5.9, 6.3);
      parts.dragged.style.transform = `translate(${cursorX - 256}px, ${cursorY - 34}px) rotate(${time < layout.assignFrom + 0.5 ? -2 : 0}deg) scale(${shrink})`;
      show("dragged", dragging);
      parts.source.style.opacity = time < 3.5 ? "1" : time < 6.3 ? "0.35" : "0";
      const assigning = time > layout.assignFrom && time < 6.3;
      show("assign", assigning);
      show("veil", assigning);
      show("planned", time > 6.3);

      show("cell", sent);
      show("confirm", !sent);
      show("button", pressed);
      parts.code.dataset.status = statusKeys[status];
      statusItems.forEach((item, i) => item.toggleAttribute("data-on", i === status - 1));
      show("statuses", time > 11.6 && time < 16.1);
      show("wash", driverView);
      show("tablet", driverView);
      parts.taskTitle.textContent = taskTitles[status];
      parts.taskTitle.toggleAttribute("data-done", status === 3);
      parts.task.toggleAttribute("data-done", status === 3);

      const p = progress(time, 9.05, 9.8);
      const [fromX, fromY, byX, byY] = layout.signal;
      parts.signal.style.transform = `translate(${fromX + byX * p}px, ${fromY + byY * p - Math.sin(p * Math.PI) * 20}px)`;
      show("signal", p > 0 && p < 1);
      show("stage", time < duration - 0.45);

      setStep(stepStarts.findLastIndex((start) => time >= start));
    };

    const tick = (now: number) => {
      // Pirmo kadro laikas gali būti ankstesnis už paleidimo akimirką.
      time += Math.min(0.05, Math.max(0, (now - last) / 1000));
      if (time > duration) time = 0;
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
      layout = phone.matches ? compactLayout : wideLayout;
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
  }, []);

  return (
    <div className={styles.frame} ref={frame} data-scene="">
      <div role="img" aria-label={scene.label} data-nosnippet="">
        <div className={styles.view} data-part="view" aria-hidden="true">
          <div className={styles.stage} data-part="stage" data-on="">
            <Calendar />
            <div className={styles.wash} data-part="wash" />
            <div className={styles.statuses} data-part="statuses">
              {statuses.map((status) => <span key={status}>{status}</span>)}
            </div>
            <div className={styles.signal} data-part="signal" />
            <Tablet />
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
              onClick={() => control.current?.seek(stepStarts[i] + 0.01)}
            />
          ))}
        </div>
        <button
          type="button"
          className={styles.toggle}
          aria-label={playing ? "Sustabdyti vaizdą" : "Leisti vaizdą"}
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
}
