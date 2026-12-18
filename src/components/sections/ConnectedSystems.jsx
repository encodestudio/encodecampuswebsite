import { useEffect, useRef, useState } from "react";
import Icon from "../Icon.jsx";
import { Reveal } from "../ui.jsx";

/* Before/after: scattered tools snap into one connected platform. */
const NODES = [
  { id: "students", before: "Excel sheet", after: "Students", icon: "user" },
  { id: "admissions", before: "Paper forms", after: "Admissions", icon: "clipboard" },
  { id: "attendance", before: "Class registers", after: "Attendance", icon: "check" },
  { id: "fees", before: "Fee software", after: "Fees", icon: "receipt" },
  { id: "exams", before: "Marks sheets", after: "Exams", icon: "award" },
  { id: "comms", before: "WhatsApp groups", after: "Communication", icon: "message" },
  { id: "hr", before: "Payroll files", after: "HR & Staff", icon: "users" },
  { id: "transport", before: "Route notebooks", after: "Transport", icon: "bus" },
  { id: "library", before: "Library ledger", after: "Library", icon: "library" },
  { id: "timetable", before: "Printed timetable", after: "Timetable", icon: "calendar" },
];

// hand-placed "mess" (percent of the stage) — deliberately uneven
const SCATTER = [
  [14, 18, -7], [41, 10, 4], [72, 20, -3], [88, 44, 6], [66, 62, -5],
  [34, 70, 5], [10, 58, -4], [50, 40, 3], [80, 82, -6], [22, 88, 4],
];

const ring = (i, n) => {
  const a = (i / n) * Math.PI * 2 - Math.PI / 2;
  return [50 + Math.cos(a) * 38, 50 + Math.sin(a) * 37];
};

export default function ConnectedSystems() {
  const [connected, setConnected] = useState(true); // SSR/no-JS shows the connected state
  const stage = useRef(null);

  useEffect(() => {
    const el = stage.current;
    if (!el || !("IntersectionObserver" in window)) return undefined;
    const r = el.getBoundingClientRect();
    const onScreen = r.top < window.innerHeight * 0.7 && r.bottom > 0;
    if (!onScreen) setConnected(false);
    let t;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          t = setTimeout(() => setConnected(true), 650);
          obs.disconnect();
        }
      },
      { threshold: 0.55 },
    );
    obs.observe(el);
    return () => { obs.disconnect(); clearTimeout(t); };
  }, []);

  return (
    <Reveal className="csys">
      <div className="csys__switch" role="group" aria-label="View">
        <button type="button" aria-pressed={!connected} onClick={() => setConnected(false)}>Today</button>
        <button type="button" aria-pressed={connected} onClick={() => setConnected(true)}>With Encode Campus</button>
        <i className={connected ? "is-right" : ""} aria-hidden="true" />
      </div>

      <div ref={stage} className={`csys__stage ${connected ? "is-connected" : ""}`}>
        <svg className="csys__lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          {NODES.map((n, i) => {
            const [x, y] = ring(i, NODES.length);
            return <line key={n.id} x1="50" y1="50" x2={x} y2={y} style={{ "--i": i }} />;
          })}
        </svg>

        <div className="csys__hub">
          <span className="csys__hubmark" aria-hidden="true" />
          <strong>Encode Campus</strong>
          <small>One source of truth</small>
        </div>

        {NODES.map((n, i) => {
          const [rx, ry] = ring(i, NODES.length);
          const [sx, sy, sr] = SCATTER[i];
          return (
            <div
              key={n.id}
              className="csys__node"
              style={{ "--rx": `${rx}%`, "--ry": `${ry}%`, "--sx": `${sx}%`, "--sy": `${sy}%`, "--sr": `${sr}deg`, "--i": i }}
            >
              <Icon name={n.icon} size={18} />
              <span className="csys__lbl">
                <em>{n.before}</em>
                <b>{n.after}</b>
              </span>
            </div>
          );
        })}
      </div>

      <p className="csys__caption" aria-live="polite">
        {connected
          ? "One connected data model — every team works from the same records."
          : "Ten tools, ten versions of the truth — reconciled by hand."}
      </p>
    </Reveal>
  );
}
