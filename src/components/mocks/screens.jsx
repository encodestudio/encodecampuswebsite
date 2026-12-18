import Icon from "../Icon.jsx";
import { CountUp } from "../../lib/hooks.jsx";
import { BarChart, Donut, Funnel, Gauge, HBars, Heatmap, LineChart, Sparkline } from "../charts.jsx";
import { Avatar, MockTitle } from "./frame.jsx";
import {
  ACADEMICS, ADMISSIONS, ATTENDANCE, DASH, FINANCE, GOVERNANCE, HR, TIMETABLE, TRANSPORT,
} from "../../data/product.js";

const SIDE = ["Overview", "Students", "Admissions", "Academics", "Attendance", "Examinations", "Fees", "HR", "Operations", "Reports", "Governance"];

/* ------------------------------------------------------------------ dashboard */
export function DashboardMock({ compact = false, active = "Overview" }) {
  return (
    <div className="mk mk-dash">
      <aside className="mk-side" aria-hidden="true">
        <div className="mk-brand"><span className="mk-logo" />Encode Campus</div>
        <ul>{SIDE.map((s) => <li key={s} className={s === active ? "is-active" : ""}>{s}</li>)}</ul>
      </aside>
      <div className="mk-main">
        <header className="mk-head">
          <div>
            <h4>Good morning, Principal</h4>
            <p>Institution overview · Academic year 2026–27</p>
          </div>
          <span className="mk-bell"><Icon name="bell" size={16} /><b>3</b></span>
        </header>
        <div className="mk-kpis">
          {DASH.kpis.map((k) => (
            <div className="mk-kpi" key={k.label}>
              <span>{k.label}</span>
              <strong><CountUp value={k.value} decimals={k.decimals || 0} suffix={k.suffix || ""} /></strong>
              <em className={k.up ? "up" : "down"}>{k.delta}</em>
              {!compact && <Sparkline data={k.spark} w={90} h={26} />}
            </div>
          ))}
        </div>
        <div className="mk-row">
          <div className="mk-card">
            <MockTitle>Attendance trend</MockTitle>
            <LineChart data={DASH.attendance.data} labels={DASH.attendance.labels} min={90} max={96} unit="%" w={420} h={compact ? 150 : 180} ticks={3} name="Attendance" />
          </div>
          <div className="mk-card">
            <MockTitle>Fee collection</MockTitle>
            <BarChart data={DASH.fees} max={100} unit="%" w={420} h={compact ? 150 : 180} ticks={2} highlight={5} name="Fee collection" />
          </div>
        </div>
        {!compact && (
          <div className="mk-row">
            <div className="mk-card">
              <MockTitle>Institutional health</MockTitle>
              <ul className="mk-health">
                {DASH.health.map((h) => (
                  <li key={h.label}>
                    <span className={`dot dot--${h.tone}`} />{h.label}<b className="mono-num">{h.value}%</b>
                  </li>
                ))}
              </ul>
            </div>
            <div className="mk-card mk-card--alerts">
              <MockTitle>Needs attention</MockTitle>
              <div className="mk-counters">
                <div><b>03</b><span>Critical alerts</span></div>
                <div><b>12</b><span>Pending approvals</span></div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------- student */
export function StudentMock() {
  const tabs = ["Overview", "Academics", "Attendance", "Fees", "Exams", "Documents", "Transport"];
  const steps = ["Admission", "Student", "Academics", "Attendance", "Examination", "Alumni"];
  return (
    <div className="mk mk-pad">
      <div className="mk-student">
        <Avatar name="Aarav Sharma" size={56} />
        <div>
          <h4>Aarav Sharma <span className="chip chip--ok">Active</span></h4>
          <p>Class VIII · Section A · ID EC-2026-01824</p>
        </div>
      </div>
      <div className="mk-stats">
        <div><span>Attendance</span><strong>96%</strong></div>
        <div><span>Fees</span><strong className="ok">Paid</strong></div>
        <div><span>GPA</span><strong>8.7</strong></div>
        <div><span>Transport</span><strong>Route 4</strong></div>
      </div>
      <div className="mk-tabs" aria-hidden="true">{tabs.map((t, i) => <span key={t} className={i === 0 ? "is-active" : ""}>{t}</span>)}</div>
      <ol className="mk-steps" aria-label="Student lifecycle">
        {steps.map((s, i) => <li key={s} className={i <= 4 ? "done" : ""}><i />{s}</li>)}
      </ol>
      <div className="mk-card">
        <MockTitle icon="clock">Recent activity</MockTitle>
        <ul className="mk-feed">
          <li><b>Guardian details updated</b><span className="chip chip--blue">Parent submitted</span></li>
          <li><b>Birth certificate verified</b><span className="chip chip--ok">Admin verified</span></li>
          <li><b>Term 1 marks published</b><span className="chip chip--outline">System</span></li>
        </ul>
      </div>
    </div>
  );
}

/* ----------------------------------------------------------------- admissions */
export function AdmissionsMock() {
  return (
    <div className="mk mk-pad">
      <div className="mk-kpis mk-kpis--3">
        <div className="mk-kpi"><span>Applications</span><strong><CountUp value={1210} /></strong></div>
        <div className="mk-kpi"><span>Conversion</span><strong><CountUp value={25.4} decimals={1} suffix="%" /></strong></div>
        <div className="mk-kpi"><span>Seats available</span><strong>62</strong></div>
      </div>
      <div className="mk-card">
        <MockTitle>Admission funnel · this session</MockTitle>
        <Funnel stages={ADMISSIONS.funnel} />
      </div>
      <div className="mk-card">
        <MockTitle>Applications by source</MockTitle>
        <HBars rows={ADMISSIONS.sources} />
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ academics */
export function AcademicsMock() {
  return (
    <div className="mk mk-pad">
      <div className="mk-kpis">
        {ACADEMICS.cards.map(([l, v]) => (
          <div className="mk-kpi" key={l}><span>{l}</span><strong>{v}</strong></div>
        ))}
      </div>
      <div className="mk-card">
        <MockTitle>Subject performance · Class VIII</MockTitle>
        <HBars rows={ACADEMICS.subjects} />
      </div>
      <p className="mk-insight"><Icon name="spark" size={16} />{ACADEMICS.insight}</p>
    </div>
  );
}

/* ----------------------------------------------------------------- attendance */
export function AttendanceMock() {
  return (
    <div className="mk mk-pad">
      <div className="mk-kpis mk-kpis--3">
        <div className="mk-kpi"><span>Present</span><strong><CountUp value={11758} /></strong></div>
        <div className="mk-kpi"><span>Absent</span><strong><CountUp value={604} /></strong></div>
        <div className="mk-kpi"><span>Late</span><strong><CountUp value={118} /></strong></div>
      </div>
      <div className="mk-card">
        <MockTitle>Attendance by class · this week</MockTitle>
        <Heatmap rows={ATTENDANCE.rows} cols={ATTENDANCE.cols} values={ATTENDANCE.values} />
      </div>
      <p className="mk-alert"><Icon name="alert" size={16} />IX-B has been below 85% for 3 days — parents notified.</p>
    </div>
  );
}

/* ----------------------------------------------------------------------- fees */
export function FeesMock() {
  return (
    <div className="mk mk-pad">
      <div className="mk-kpis">
        <div className="mk-kpi"><span>Demand</span><strong>{FINANCE.demand}</strong></div>
        <div className="mk-kpi"><span>Collected</span><strong>{FINANCE.collected}</strong></div>
        <div className="mk-kpi"><span>Outstanding</span><strong>{FINANCE.outstanding}</strong></div>
        <div className="mk-kpi"><span>Overdue</span><strong className="crit">{FINANCE.overdue}</strong></div>
      </div>
      <div className="mk-card">
        <MockTitle right={<b className="mono-num">{FINANCE.rate}%</b>}>Collection rate</MockTitle>
        <HBars rows={[{ label: "Collected vs demand", value: FINANCE.rate }]} />
      </div>
      <div className="mk-row">
        <div className="mk-card">
          <MockTitle>Outstanding by age (₹ L)</MockTitle>
          <BarChart data={FINANCE.ageing.map((a) => ({ label: a.label.split(" ")[0], value: a.value }))} w={300} h={150} ticks={2} name="Ageing" />
        </div>
        <div className="mk-card">
          <MockTitle>Recent payments</MockTitle>
          <ul className="mk-feed">
            {FINANCE.payments.map(([who, amt, via]) => (
              <li key={who}><b>{who}</b><span className="mono-num">{amt} · {via}</span></li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ comms */
export function CommsMock() {
  return (
    <div className="mk mk-pad">
      <div className="mk-card">
        <MockTitle icon="message">New announcement</MockTitle>
        <div className="mk-field"><span>Audience</span><b><i className="chip chip--blue">Class VIII · Parents</i></b></div>
        <div className="mk-field">
          <span>Channels</span>
          <b className="mk-chans">
            {["App", "Email", "WhatsApp", "SMS"].map((c, i) => <i key={c} className={i < 3 ? "on" : ""}><Icon name="tick" size={12} stroke={3} />{c}</i>)}
          </b>
        </div>
        <p className="mk-msg">Parent–Teacher meeting on Saturday at 10:00 AM in the school auditorium. Please confirm attendance in the app.</p>
        <div className="mk-actions"><span className="mk-btn">Schedule</span><span className="mk-btn mk-btn--p">Send now</span></div>
      </div>
      <div className="mk-card">
        <MockTitle>Delivery</MockTitle>
        <Funnel stages={[{ label: "Sent", value: 1248 }, { label: "Delivered", value: 1239 }, { label: "Read", value: 1182 }]} />
      </div>
    </div>
  );
}

/* ----------------------------------------------------------------- governance */
export function GovernanceMock() {
  return (
    <div className="mk mk-gov on-dark">
      <div className="mk-gov__top">
        <Gauge value={GOVERNANCE.score} size={132} sub="Healthy" />
        <div>
          <span className="chip chip--cyan">Institution health</span>
          <p className="mk-gov__hint">Weighted across data quality, compliance, collection and completion.</p>
        </div>
      </div>
      <ul className="mk-gov__bars">
        {GOVERNANCE.bars.map((b, i) => (
          <li key={b.label}>
            <span>{b.label}</span>
            <i className="mk-gov__track"><u style={{ "--w": `${b.value}%`, "--i": i }} /></i>
            <b className="mono-num">{b.value}%</b>
          </li>
        ))}
      </ul>
      <div className="mk-gov__counters">
        {GOVERNANCE.counters.map(([l, v]) => <div key={l}><b>{v}</b><span>{l}</span></div>)}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ timetable */
export function TimetableMock() {
  const subj = { Maths: "a", Science: "b", English: "c", Social: "d", Hindi: "e", Art: "f", PE: "g" };
  return (
    <div className="mk mk-pad">
      <MockTitle icon="calendar" right={<span className="chip chip--ok">No conflicts</span>}>Class VIII-A · Weekly timetable</MockTitle>
      <div className="mk-tt">
        <span />
        {TIMETABLE.days.map((d) => <b key={d}>{d}</b>)}
        {TIMETABLE.periods.map((row, pi) => (
          <div className="mk-tt__row" key={pi}>
            <b className="mk-tt__p">P{pi + 1}</b>
            {row.map((s, di) => (
              <i key={di} className={`mk-tt__cell c-${subj[s]} ${pi === TIMETABLE.conflict[0] && di === TIMETABLE.conflict[1] ? "is-conflict" : ""}`}>{s}</i>
            ))}
          </div>
        ))}
      </div>
      <p className="mk-alert mk-alert--warn"><Icon name="alert" size={16} />Conflict detected: Ms. Rao is double-booked in P3 on Tuesday.</p>
    </div>
  );
}

/* ------------------------------------------------------------------ transport */
export function TransportMock() {
  return (
    <div className="mk mk-pad">
      <div className="mk-card mk-map">
        <svg viewBox="0 0 400 170" role="img" aria-label="Route map">
          <path d="M20 140 C 90 140, 80 60, 150 70 S 250 130, 300 80 S 360 40, 380 30" pathLength="1" className="draw route" />
          {[[20, 140], [150, 70], [300, 80], [380, 30]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={i === 3 ? 8 : 5} className={i === 3 ? "stop stop--end" : "stop"} />)}
          <g transform="translate(212 108)">
            <circle r="13" className="bus" />
            <rect x="-6.5" y="-5" width="13" height="9" rx="2" fill="#fff" />
            <rect x="-4.5" y="-3" width="9" height="3" rx="1" className="bus__win" />
            <circle cx="-3" cy="5" r="1.4" fill="#fff" /><circle cx="3" cy="5" r="1.4" fill="#fff" />
          </g>
        </svg>
        <span className="chip chip--ok map-eta">Arriving 07:42</span>
      </div>
      <ul className="mk-routes">
        {TRANSPORT.routes.map((r) => (
          <li key={r.name}>
            <Icon name="bus" size={18} />
            <span><b>{r.name}</b><small>{r.students} students</small></span>
            <span className={`status status--${r.tone}`}><i />{r.status}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ------------------------------------------------------------------------- hr */
export function HRMock() {
  return (
    <div className="mk mk-pad">
      <div className="mk-kpis mk-kpis--3">
        <div className="mk-kpi"><span>Headcount</span><strong>186</strong></div>
        <div className="mk-kpi"><span>Present today</span><strong>96%</strong></div>
        <div className="mk-kpi"><span>On leave</span><strong>7</strong></div>
      </div>
      <div className="mk-row">
        <div className="mk-card mk-donutcard">
          <MockTitle>By department</MockTitle>
          <Donut segments={HR.headcount} size={120} center={<><strong>186</strong><span>staff</span></>} />
          <ul className="mk-legend">{HR.headcount.map((s) => <li key={s.label}><i style={{ background: s.color }} />{s.label}<b>{s.value}%</b></li>)}</ul>
        </div>
        <div className="mk-card">
          <MockTitle>Leave requests</MockTitle>
          <ul className="mk-feed">
            {HR.leave.map(([who, what, st]) => (
              <li key={who}><span><b>{who}</b><small>{what}</small></span><span className={`chip chip--${st === "Approved" ? "ok" : "warn"}`}>{st}</span></li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

/* --------------------------------------------------------------------- table */
export function TableMock({ table }) {
  const badge = (v) => {
    const t = { Issued: "ok", Returned: "ok", OK: "ok", Inside: "warn", Left: "outline", Pending: "warn", Low: "crit", Overdue: "crit" }[v] || "outline";
    return <span className={`chip chip--${t}`}>{v}</span>;
  };
  return (
    <div className="mk mk-pad">
      <MockTitle>{table.title}</MockTitle>
      <div className="mk-kpis mk-kpis--3">
        {table.kpis.map(([l, v]) => <div className="mk-kpi" key={l}><span>{l}</span><strong>{v}</strong></div>)}
      </div>
      <div className="mk-card mk-table">
        <table>
          <thead><tr>{table.columns.map((c) => <th key={c}>{c}</th>)}</tr></thead>
          <tbody>
            {table.rows.map((r, ri) => (
              <tr key={ri}>{r.map((c, ci) => <td key={ci}>{ci === table.badgeColumn ? badge(c) : c}</td>)}</tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ----------------------------------------------------------------- phones */
export function ParentApp() {
  return (
    <div className="app">
      <header className="app__head">
        <div><small>Good evening</small><strong>Anita</strong></div>
        <span className="app__child"><Avatar name="Aarav Sharma" size={28} />Aarav · VIII-A</span>
      </header>
      <div className="app__ring">
        <Gauge value={96} size={92} stroke={11} color="var(--blue)" track="var(--line)" sub="" className="gauge--light" />
        <div><b>Attendance</b><small>96% this term</small></div>
      </div>
      <div className="app__card">
        <small>Fee due</small>
        <strong>₹12,500</strong>
        <span>Due 10 Jan · Term 2</span>
        <i className="app__pay">Pay now</i>
      </div>
      <ul className="app__list">
        <li><Icon name="book" size={16} /><span><b>Homework</b><small>Maths ex. 7.2 · due tomorrow</small></span></li>
        <li><Icon name="bus" size={16} /><span><b>Bus 4</b><small>Arriving in 8 min</small></span></li>
        <li><Icon name="message" size={16} /><span><b>Notice</b><small>PTM on Saturday, 10:00 AM</small></span></li>
      </ul>
    </div>
  );
}

export function TeacherApp() {
  const kids = ["AS", "DM", "KS", "MN", "RD", "PT", "SG", "NK"];
  return (
    <div className="app">
      <header className="app__head">
        <div><small>Today</small><strong>Class VIII-A</strong></div>
        <span className="chip chip--blue">P3 · Maths</span>
      </header>
      <div className="app__card app__card--flat">
        <small>Mark attendance · 34 students</small>
        <div className="app__kids">
          {kids.map((k, i) => <i key={k} className={i === 3 ? "absent" : "present"}>{k}</i>)}
        </div>
        <i className="app__pay">Submit attendance</i>
      </div>
      <ul className="app__list">
        <li><Icon name="calendar" size={16} /><span><b>Next: P4 · VIII-B</b><small>Science · Room 12</small></span></li>
        <li><Icon name="award" size={16} /><span><b>Marks entry</b><small>Unit test 2 · 12 pending</small></span></li>
        <li><Icon name="book" size={16} /><span><b>Homework</b><small>Publish for tomorrow</small></span></li>
      </ul>
    </div>
  );
}
