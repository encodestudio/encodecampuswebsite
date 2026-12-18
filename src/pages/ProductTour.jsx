import { useState } from "react";
import { Button, Section } from "../components/ui.jsx";
import { PageHero } from "../components/sections/Common.jsx";
import { ParentApp, Phone, ProductMock, TeacherApp } from "../components/mocks/index.jsx";
import { MODULE_BY_SLUG } from "../data/modules.js";

const EXAM = MODULE_BY_SLUG["examination-assessment"].table;
const CERT = MODULE_BY_SLUG["certificates-documents"].table;

/* role -> ordered steps; each step shows a screen and a one-line explanation */
const TOUR = {
  Management: [
    { label: "Dashboard", kind: "dashboard", note: "Student strength, attendance, fee collection and institutional health at a glance." },
    { label: "Attendance", kind: "attendance", note: "Which classes are slipping — before it becomes an academic problem." },
    { label: "Fees", kind: "fees", note: "What is due, collected, outstanding and overdue, with ageing." },
    { label: "Academics", kind: "academics", note: "Class and subject performance, and students at risk." },
    { label: "Staff", kind: "hr", note: "Headcount, leave and approvals across departments." },
    { label: "Alerts", kind: "governance", note: "Institution health, exceptions and pending approvals." },
  ],
  Administrator: [
    { label: "Admissions", kind: "admissions", note: "The funnel from enquiry to confirmed admission." },
    { label: "Students", kind: "student", note: "One connected record for every student." },
    { label: "Certificates", kind: "table", table: CERT, note: "Approval workflow and digital issuance." },
    { label: "Fees", kind: "fees", note: "Collections, receipts and dues in one ledger." },
    { label: "Communication", kind: "comms", note: "Targeted circulars with delivery and read tracking." },
  ],
  Teacher: [
    { label: "Timetable", kind: "timetable", note: "Your week, conflict-free." },
    { label: "Attendance", app: "teacher", note: "Mark attendance in seconds from your phone." },
    { label: "Marks", kind: "table", table: EXAM, note: "Enter marks and let grading and weightage do the rest." },
    { label: "Students", kind: "student", note: "Everything about a student, in one place." },
  ],
  Parent: [
    { label: "Home", app: "parent", note: "Attendance, fees, homework and notices at a glance." },
    { label: "Fees", kind: "fees", note: "Clear dues, instant receipts." },
    { label: "Results", kind: "academics", note: "Subject-wise progress and trends." },
    { label: "Transport", kind: "transport", note: "Where is my bus? — live, with alerts." },
  ],
  Student: [
    { label: "Timetable", kind: "timetable", note: "Today's classes and the week ahead." },
    { label: "Homework", app: "parent", note: "Assignments and learning material, organised." },
    { label: "Results", kind: "academics", note: "Marks, grades and progress." },
    { label: "Notices", kind: "comms", note: "Circulars and announcements from the institution." },
  ],
};

export default function ProductTour() {
  const roles = Object.keys(TOUR);
  const [role, setRole] = useState(roles[0]);
  const [step, setStep] = useState(0);
  const steps = TOUR[role];
  const cur = steps[Math.min(step, steps.length - 1)];

  const pick = (r) => { setRole(r); setStep(0); };

  return (
    <>
      <PageHero eyebrow="Product tour" title="See Encode Campus in action." lead="Choose a role and walk through the screens that person actually uses." />
      <Section tight>
        <div className="seg seg--wrap" role="tablist" aria-label="Role">
          {roles.map((r) => <button key={r} role="tab" type="button" aria-selected={role === r} className={role === r ? "is-active" : ""} onClick={() => pick(r)}>{r}</button>)}
        </div>

        <div className="tour mt-32">
          <ol className="tour__steps" aria-label={`${role} walkthrough`}>
            {steps.map((s, i) => (
              <li key={s.label}>
                <button type="button" className={i === step ? "is-active" : ""} aria-current={i === step ? "step" : undefined} onClick={() => setStep(i)}>
                  <span className="tour__n">{i + 1}</span>{s.label}
                </button>
              </li>
            ))}
          </ol>
          <div className="tour__stage">
            <p className="tour__note"><b>{role} · {cur.label}</b>{cur.note}</p>
            <div className="tour__screen" key={`${role}-${step}`}>
              {cur.app === "parent" && <Phone><ParentApp /></Phone>}
              {cur.app === "teacher" && <Phone><TeacherApp /></Phone>}
              {cur.kind && <ProductMock kind={cur.kind} table={cur.table} compact={false} />}
            </div>
          </div>
        </div>
        <div className="center-row mt-48"><Button to="/demo" size="lg" arrow>Book a guided walkthrough</Button></div>
      </Section>
    </>
  );
}

