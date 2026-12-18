import { Link } from "react-router-dom";
import Icon from "../Icon.jsx";
import { Reveal } from "../ui.jsx";
import { Gauge, HBars } from "../charts.jsx";
import { Avatar } from "../mocks/frame.jsx";
import { PILLARS } from "../../data/site.js";
import { ACADEMICS } from "../../data/product.js";

const P = Object.fromEntries(PILLARS.map((p) => [p.key, p]));

function Visual({ k }) {
  switch (k) {
    case "people":
      return (
        <div className="bento__people">
          {[["Aarav S.", "Student", "blue"], ["Anita S.", "Parent", "navy"], ["Ms. Rao", "Teacher", "blue"], ["R. Iyer", "Staff", "navy"]].map(([n, r, t]) => (
            <div key={n}><Avatar name={n} tone={t} size={40} /><span>{r}</span></div>
          ))}
        </div>
      );
    case "academics":
      return <HBars rows={ACADEMICS.subjects.slice(0, 4)} />;
    case "finance":
      return (
        <div className="bento__fin">
          <Gauge value={86} size={104} stroke={11} color="var(--blue)" track="var(--line)" sub="collected" className="gauge--light" />
          <ul><li><span>Demand</span><b>₹1.25 Cr</b></li><li><span>Collected</span><b>₹1.08 Cr</b></li><li><span>Overdue</span><b className="crit">₹8.2 L</b></li></ul>
        </div>
      );
    case "administration":
      return (
        <ol className="bento__flow">
          <li>Requested</li><li>Approved</li><li className="is-on">Issued</li>
        </ol>
      );
    case "operations":
      return (
        <div className="bento__ops">
          {["bus", "library", "box", "shield"].map((i) => <span key={i} className="icontile"><Icon name={i} size={20} /></span>)}
        </div>
      );
    case "communication":
      return (
        <div className="bento__chat">
          <p>PTM this Saturday, 10 AM</p>
          <p className="me">Sent · Delivered · Read</p>
        </div>
      );
    case "governance":
      return (
        <div className="bento__gov">
          <Gauge value={94} size={112} stroke={10} sub="Healthy" />
          <ul>
            <li><i className="dot dot--crit" />3 critical alerts</li>
            <li><i className="dot dot--warn" />12 pending approvals</li>
            <li><i className="dot dot--ok" />96% data quality</li>
          </ul>
        </div>
      );
    default:
      return null;
  }
}

const ORDER = ["people", "academics", "finance", "administration", "operations", "communication", "governance"];

export default function Bento() {
  return (
    <div className="bento">
      {ORDER.map((k, i) => {
        const p = P[k];
        const dark = k === "governance";
        return (
          <Reveal key={k} delay={(i % 4) * 70} className={`bento__tile bento__tile--${k} ${dark ? "on-dark bento__tile--dark" : ""}`}>
            <div className="bento__head">
              <span className={`icontile ${dark ? "icontile--cyan" : ""}`}><Icon name={p.icon} /></span>
              <h3>{p.title}</h3>
            </div>
            <p>{p.blurb}</p>
            <ul className="bento__items">{p.items.map((it) => <li key={it}>{it}</li>)}</ul>
            <div className="bento__visual"><Visual k={k} /></div>
          </Reveal>
        );
      })}
      <Link to="/platform" className="bento__more">Explore the full platform <Icon name="arrow-right" size={16} /></Link>
    </div>
  );
}
