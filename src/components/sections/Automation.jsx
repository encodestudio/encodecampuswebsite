import Icon from "../Icon.jsx";
import { Reveal } from "../ui.jsx";
import { AUTOMATIONS } from "../../data/site.js";

/** Rule rows: WHEN something happens → THEN the platform acts. */
export default function Automation() {
  return (
    <div className="auto">
      {AUTOMATIONS.map((a, i) => (
        <Reveal key={a.tag} delay={i * 70} className="auto__row">
          <span className="auto__tag"><Icon name={a.icon} size={18} />{a.tag}</span>
          <div className="auto__when"><small>When</small><b>{a.when}</b></div>
          <span className="auto__wire" aria-hidden="true"><i /></span>
          <div className="auto__then"><small>Then</small><b>{a.then}</b></div>
        </Reveal>
      ))}
    </div>
  );
}
