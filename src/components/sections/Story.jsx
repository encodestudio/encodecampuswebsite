import Icon from "../Icon.jsx";
import { useActiveSection } from "../../lib/hooks.jsx";
import { Gauge, LineChart } from "../charts.jsx";
import { MODULES } from "../../data/modules.js";
import { STORY, AUTOMATIONS } from "../../data/site.js";
import { DASH } from "../../data/product.js";

/* The five-beat product story, one sticky step list and a scrolling stack of visuals. */
function StepVisual({ k }) {
  switch (k) {
    case "manage":
      return (
        <div className="story__mods">
          {MODULES.slice(0, 12).map((m) => (
            <span key={m.slug} className="story__mod"><Icon name={m.icon} size={16} />{m.name.split(" & ")[0]}</span>
          ))}
        </div>
      );
    case "connect":
      return (
        <div className="story__link">
          <div className="story__rec"><Icon name="user" size={20} /><b>Student</b><small>EC-2026-01824</small></div>
          <ul>
            {["Admission", "Attendance", "Exams", "Fees", "Transport", "Documents"].map((x) => <li key={x}>{x}</li>)}
          </ul>
        </div>
      );
    case "automate": {
      const a = AUTOMATIONS[0];
      return (
        <div className="story__rule">
          <div><span>When</span><b>{a.when}</b></div>
          <Icon name="arrow-right" size={20} />
          <div><span>Then</span><b>{a.then}</b></div>
        </div>
      );
    }
    case "understand":
      return <LineChart data={DASH.attendance.data} labels={DASH.attendance.labels} min={90} max={96} unit="%" w={460} h={200} ticks={3} name="Attendance" interactive />;
    case "govern":
      return (
        <div className="story__gov on-dark">
          <Gauge value={94} size={150} sub="Healthy" />
          <ul>
            <li><i className="dot dot--crit" />3 critical alerts</li>
            <li><i className="dot dot--warn" />12 pending approvals</li>
            <li><i className="dot dot--ok" />Audit trail on</li>
          </ul>
        </div>
      );
    default:
      return null;
  }
}

export default function Story() {
  const [refs, active] = useActiveSection(STORY.length);
  return (
    <div className="story">
      <div className="story__rail">
        <ol>
          {STORY.map((s, i) => (
            <li key={s.key} className={i === active ? "is-active" : i < active ? "is-done" : ""}>
              <a href={`#story-${s.key}`}>
                <span className="story__n">{String(i + 1).padStart(2, "0")}</span>
                <span>{s.title}</span>
              </a>
            </li>
          ))}
        </ol>
      </div>
      <div className="story__steps">
        {STORY.map((s, i) => (
          <article
            key={s.key}
            id={`story-${s.key}`}
            ref={(el) => (refs.current[i] = el)}
            data-idx={i}
            className={`story__step ${i === active ? "is-active" : ""}`}
          >
            <span className="eyebrow">Step {i + 1}</span>
            <h3>{s.title}</h3>
            <p>{s.body}</p>
            <div className="story__visual"><StepVisual k={s.key} /></div>
          </article>
        ))}
      </div>
    </div>
  );
}

