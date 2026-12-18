import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Check, Section } from "../components/ui.jsx";
import Icon from "../components/Icon.jsx";
import DemoForm from "../components/forms/DemoForm.jsx";
import { PageHero } from "../components/sections/Common.jsx";
import { estimate, PRICES } from "../lib/pricing.js";

const BULLETS = [
  "A walkthrough of the connected platform on realistic data",
  "The governance dashboard leadership actually uses",
  "A pricing estimate for your student strength",
  "Answers on migration, integrations and onboarding",
];

/** Reads ?type=&plan=&n= (set by the pricing calculator) to pre-fill the form.
 *  Applied after mount so server-rendered and first client markup are identical. */
function computePrefill(q) {
  const type = q.get("type");
  const plan = q.get("plan");
  const n = Number(q.get("n")) || 0;
  if (!type || !PRICES[type] || !plan || !(plan in PRICES[type])) return { defaults: {}, extra: {} };
  const e = estimate({ institution: type, plan, learners: n });
  return {
    defaults: { institution_type: type, student_strength: n ? String(n) : "" },
    extra: { plan_interest: plan, ...(n ? { estimated_monthly: e.monthly[0] } : {}) },
  };
}

export default function Demo() {
  const [q] = useSearchParams();
  const [{ defaults, extra }, setPre] = useState({ defaults: {}, extra: {} });
  useEffect(() => setPre(computePrefill(q)), [q]);
  return (
    <>
      <PageHero eyebrow="Book a demo" title="See Encode Campus on your institution's data." lead="A 30-minute session with an education specialist — no obligation." />
      <Section tight>
        <div className="formlayout">
          <aside className="formaside">
            <h2 className="h3-lg">In your demo</h2>
            <ul className="checks mt-16">{BULLETS.map((b) => <Check key={b}>{b}</Check>)}</ul>
            <ul className="steps3 mt-32">
              <li><span className="icontile"><Icon name="clipboard" size={20} /></span><div><b>1 · Tell us about your institution</b><p>A short form — not fifteen fields.</p></div></li>
              <li><span className="icontile"><Icon name="mail" size={20} /></span><div><b>2 · We confirm by email</b><p>An acknowledgement lands in your inbox.</p></div></li>
              <li><span className="icontile"><Icon name="calendar" size={20} /></span><div><b>3 · We schedule your walkthrough</b><p>At a time that suits you.</p></div></li>
            </ul>
          </aside>
          <DemoForm key={JSON.stringify(defaults)} defaults={defaults} extra={extra} />
        </div>
      </Section>
    </>
  );
}
