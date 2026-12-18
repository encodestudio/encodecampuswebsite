import { useState } from "react";
import { Link } from "react-router-dom";
import { Section, SectionHead, Reveal, Check } from "../components/ui.jsx";
import { Accordion, CTABand, PageHero } from "../components/sections/Common.jsx";
import { InstitutionTabs, PlanMatrix, PricingCalculator, PricingCards } from "../components/sections/Pricing.jsx";
import { PRICING_RULES } from "../data/pricing.js";
import { FAQS } from "../data/faqs.js";

const EXAMPLES = [
  ["250 students · Professional", "250 × ₹25 = ₹6,250 / month"],
  ["1,000 students · Professional", "1,000 × ₹25 = ₹25,000 / month · ₹3,00,000 / year"],
  ["80 students · Professional", "₹2,000 calculated → billed at the ₹3,000 / month minimum"],
];

export default function Pricing() {
  const [inst, setInst] = useState("school");
  const pricingFaqs = FAQS.filter((f) => f.category === "pricing");

  return (
    <>
      <PageHero
        eyebrow="Pricing"
        title="Simple pricing that scales with your institution."
        lead="Encode Campus is priced around the learners you serve — not the number of people who need access. One institution. One subscription. Unlimited operational users."
      />

      <Section tight>
        <div className="center-row"><InstitutionTabs value={inst} onChange={setInst} /></div>
        <div className="mt-32"><PricingCards institution={inst} /></div>
        <p className="center-note">
          Running an education group or multi-campus institution? <Link to="/solutions/education-groups" className="text-link">Education groups run on Enterprise</Link> — <Link to="/contact" className="text-link">talk to sales</Link> for a quote.
        </p>
      </Section>

      <Section tone="soft">
        <SectionHead align="center" eyebrow="Compare plans" title="Everything, side by side." />
        <PlanMatrix />
      </Section>

      <Section>
        <SectionHead align="center" eyebrow="Calculate your cost" title="See what Encode Campus could cost your institution." lead="The estimate updates as you change the inputs." />
        <PricingCalculator />
      </Section>

      <Section tone="soft">
        <div className="split split--top">
          <div>
            <SectionHead eyebrow="Pricing rules" title="No surprises." />
            <ul className="checks checks--lg">{PRICING_RULES.map((r) => <Check key={r}>{r}</Check>)}</ul>
          </div>
          <Reveal className="card">
            <span className="eyebrow">Worked examples</span>
            <ul className="examples">
              {EXAMPLES.map(([a, b]) => <li key={a}><b>{a}</b><span>{b}</span></li>)}
            </ul>
            <p className="form-note">Prices exclude applicable GST.</p>
          </Reveal>
        </div>
      </Section>

      <Section>
        <div className="split split--top">
          <SectionHead eyebrow="Pricing FAQ" title="Common pricing questions" />
          <Accordion items={pricingFaqs} />
        </div>
      </Section>

      <CTABand title="Calculate your cost, then see it live." accent="Book a demo and we'll tailor a plan." secondary={{ to: "/contact", label: "Talk to sales" }} />
    </>
  );
}
