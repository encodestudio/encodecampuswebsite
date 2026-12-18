import { useState } from "react";
import { Button, Reveal, Section, SectionHead } from "../components/ui.jsx";
import Icon from "../components/Icon.jsx";
import { CTABand, PageHero } from "../components/sections/Common.jsx";
import { BarChart, Funnel, HBars, LineChart } from "../components/charts.jsx";
import { MockWindow, DashboardMock } from "../components/mocks/index.jsx";
import { AcademicsMock, FeesMock, HRMock } from "../components/mocks/screens.jsx";
import { ACADEMICS, ADMISSIONS, DASH } from "../data/product.js";

const VIEWS = [
  { id: "management", label: "Management", title: "Management dashboard", body: "Student strength, admissions, fees, attendance, academic performance, staff and operations — in one view.", el: <DashboardMock compact /> },
  { id: "academic", label: "Academic", title: "Academic dashboard", body: "Attendance, results, subject performance, class performance and students at risk.", el: <AcademicsMock /> },
  { id: "finance", label: "Finance", title: "Finance dashboard", body: "Demand, collection, outstanding, ageing and payment trends.", el: <FeesMock /> },
  { id: "hr", label: "HR", title: "HR dashboard", body: "Headcount, attendance, leave, payroll and department distribution.", el: <HRMock /> },
];

export default function Analytics() {
  const [view, setView] = useState("management");
  const v = VIEWS.find((x) => x.id === view);

  return (
    <>
      <PageHero
        eyebrow="Reports & analytics"
        title="Turn institutional data into decisions."
        lead="Encode Campus turns everyday activity into meaningful insight for administrators, academic leaders and management — without waiting for someone to build a report."
        actions={<><Button to="/demo" size="lg" arrow>Book a demo</Button><Button to="/product-tour" size="lg" variant="secondary">Take the product tour</Button></>}
      />

      <Section tight>
        <div className="grid cols-2 charts2">
          <Reveal className="card chartcard">
            <div className="chartcard__h"><h3>Attendance trend</h3><span className="chip chip--ok">+1.8%</span></div>
            <p className="muted">Hover to read each day.</p>
            <LineChart data={DASH.attendance.data} labels={DASH.attendance.labels} min={90} max={96} unit="%" interactive name="Attendance" ticks={3} />
          </Reveal>
          <Reveal delay={90} className="card chartcard">
            <div className="chartcard__h"><h3>Fee collection by month</h3><span className="chip chip--blue">86% this month</span></div>
            <p className="muted">Share of demand collected.</p>
            <BarChart data={DASH.fees} max={100} unit="%" highlight={5} name="Fee collection" ticks={4} />
          </Reveal>
          <Reveal className="card chartcard">
            <div className="chartcard__h"><h3>Subject performance</h3></div>
            <p className="muted">Class VIII, current term.</p>
            <HBars rows={ACADEMICS.subjects} />
            <p className="mk-insight mt-16"><Icon name="spark" size={16} />{ACADEMICS.insight}</p>
          </Reveal>
          <Reveal delay={90} className="card chartcard">
            <div className="chartcard__h"><h3>Admissions funnel</h3></div>
            <p className="muted">Enquiry to admission, this session.</p>
            <Funnel stages={ADMISSIONS.funnel} />
          </Reveal>
        </div>
        <p className="form-note center-note">Charts show illustrative sample data.</p>
      </Section>

      <Section tone="soft">
        <SectionHead eyebrow="A view for every leader" title="Role-based dashboards." />
        <div className="seg" role="tablist" aria-label="Dashboard">
          {VIEWS.map((x) => <button key={x.id} role="tab" type="button" aria-selected={view === x.id} className={view === x.id ? "is-active" : ""} onClick={() => setView(x.id)}>{x.label}</button>)}
        </div>
        <div className="split mt-32">
          <div>
            <h3 className="h3-lg">{v.title}</h3>
            <p className="lead mt-16">{v.body}</p>
          </div>
          <MockWindow title={`Encode Campus · ${v.label}`}>{v.el}</MockWindow>
        </div>
      </Section>

      <CTABand title="See these dashboards on your institution's data." accent="Book a walkthrough." />
    </>
  );
}
