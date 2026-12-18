import Icon from "../Icon.jsx";
import { Reveal } from "../ui.jsx";

/* ----------------------------------------------------- module workflow (steps) */
export function WorkflowSteps({ steps }) {
  return (
    <ol className="wf" style={{ "--n": steps.length }}>
      {steps.map((s, i) => (
        <Reveal as="li" key={s} delay={i * 70} className="wf__step">
          <span className="wf__n">{i + 1}</span>
          <span className="wf__t">{s}</span>
        </Reveal>
      ))}
    </ol>
  );
}

/* -------------------------------- "One education data model. Every module connected." */
const BRANCHES = [
  ["Admission", "clipboard"], ["Attendance", "check"], ["Academics", "book"], ["Exams", "award"], ["Fees", "receipt"],
  ["Transport", "bus"], ["Library", "library"], ["Communication", "message"], ["Documents", "file"],
];

export function DataModel() {
  return (
    <Reveal className="dm">
      <div className="dm__root">
        <span className="icontile icontile--navy"><Icon name="user" size={24} /></span>
        <strong>Student</strong>
        <small>One identity, consumed by every module</small>
      </div>
      <ul className="dm__branches">
        {BRANCHES.map(([l, ic]) => (
          <li key={l}><Icon name={ic} size={16} />{l}</li>
        ))}
      </ul>
    </Reveal>
  );
}

/* --------------------------------------------- traditional ERP vs connected data */
export function DifferenceDiagram() {
  return (
    <div className="diff2">
      <Reveal className="diff2__col diff2__col--old">
        <p className="diff2__h">Traditional ERP</p>
        <div className="diff2__silos">
          {["Module", "Module", "Module", "Module"].map((m, i) => <span key={i}>{m}</span>)}
        </div>
        <Icon name="arrow-right" size={18} className="diff2__arrow" />
        <span className="diff2__out">Reports</span>
      </Reveal>
      <Reveal delay={120} className="diff2__col diff2__col--new">
        <p className="diff2__h">Encode Campus</p>
        <div className="diff2__chain">
          <b>Connected data</b>
          <div className="diff2__trio"><span>People</span><span>Academics</span><span>Operations</span></div>
          <b>Intelligence</b>
          <b>Governance</b>
          <b className="is-end">Decisions</b>
        </div>
      </Reveal>
    </div>
  );
}

/* ------------------------------------------------ tenant isolation (security) */
export function IsolationDiagram() {
  return (
    <Reveal className="iso">
      <div className="iso__top"><Icon name="landmark" size={20} /><b>Platform administration</b><small>Organisations, entitlements, subscriptions</small></div>
      <div className="iso__orgs">
        {["Institution A", "Institution B", "Institution C"].map((o) => (
          <div key={o} className="iso__org">
            <Icon name="lock" size={18} />
            <b>{o}</b>
            <small>Own users, roles, data</small>
          </div>
        ))}
      </div>
    </Reveal>
  );
}
