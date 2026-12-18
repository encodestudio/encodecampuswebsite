import { Button, Check, Reveal, Section, SectionHead, IconTile } from "../components/ui.jsx";
import { CTABand, PageHero } from "../components/sections/Common.jsx";
import Automation from "../components/sections/Automation.jsx";
import { GovernanceMock } from "../components/mocks/index.jsx";
import { GOVERNANCE } from "../data/product.js";

const CAPS = [
  ["Central administration", "landmark", "Organisation and multi-campus management, module entitlements and subscription control."],
  ["Roles & permissions", "key", "Role-based access, configuration and approval workflows per institution."],
  ["Audit trails", "file", "Every material action recorded and attributable."],
  ["Data quality", "shield", "Validation, duplicate detection, completeness, consistency and accuracy indicators."],
  ["Data provenance", "database", "Know whether a value came from manual entry, import, a device, a parent or the system."],
  ["Exception monitoring", "bell", "Institutional KPIs, alerts, compliance tracking and operational oversight."],
];

const PLATFORM = ["Organisation creation & profile", "Organisation identifiers", "Module entitlements", "Subscription management", "User administration", "Organisation status & configuration", "Platform-level monitoring"];
const INSTITUTION = ["Institution settings", "Roles & permissions", "Academic structure", "Users", "Modules", "Workflows", "Data"];

export default function Governance() {
  return (
    <>
      <PageHero
        tone="dark"
        eyebrow="Governance & administration"
        title={<>Don't just manage your institution. <span className="hl">Govern it.</span></>}
        lead="Encode Campus gives leadership a real-time view of institutional health, exceptions, data quality and critical operational indicators — and gives platform administrators central control across the education ecosystem."
        actions={<><Button to="/demo" size="lg" arrow>Book a demo</Button><Button to="/analytics" size="lg" variant="outline-light">See analytics</Button></>}
        visual={<div className="gov__card"><GovernanceMock /></div>}
      />

      <Section>
        <SectionHead eyebrow="Capabilities" title="Governance, end to end." />
        <div className="grid cols-3">
          {CAPS.map(([t, ic, d], i) => (
            <Reveal key={t} delay={(i % 3) * 70} className="card card--hover">
              <IconTile name={ic} />
              <h3 className="mt-16">{t}</h3>
              <p>{d}</p>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section tone="soft">
        <SectionHead eyebrow="Data quality & provenance" title="Can you trust your institutional data?" lead="Quality is measured, not assumed — and every record can be traced back to where it came from." />
        <div className="grid cols-4">
          {GOVERNANCE.quality.map(([l, v], i) => (
            <Reveal key={l} delay={i * 60} className="card stat"><strong className="mono-num">{v}</strong><span>{l}</span></Reveal>
          ))}
        </div>
        <Reveal className="card prov mt-24">
          <div>
            <span className="eyebrow">Student record · provenance</span>
            <p className="muted mt-8">The platform knows where each value came from — and when it last changed.</p>
          </div>
          <ol>{GOVERNANCE.provenance.map((p) => <li key={p}><i />{p}</li>)}</ol>
        </Reveal>
      </Section>

      <Section>
        <SectionHead eyebrow="Two levels of control" title="Central control. Institutional independence." lead="Platform administrators govern the ecosystem while each institution operates on its own." />
        <div className="grid cols-2">
          <Reveal className="card">
            <span className="chip chip--blue">Platform level</span>
            <ul className="checks mt-16">{PLATFORM.map((x) => <Check key={x}>{x}</Check>)}</ul>
          </Reveal>
          <Reveal delay={100} className="card">
            <span className="chip chip--blue">Institution level</span>
            <ul className="checks mt-16">{INSTITUTION.map((x) => <Check key={x}>{x}</Check>)}</ul>
          </Reveal>
        </div>
      </Section>

      <Section tone="soft">
        <SectionHead eyebrow="Exceptions & escalation" title="Problems found early, not after they've grown." />
        <Automation />
      </Section>

      <CTABand title="Give leadership the view it's been missing." accent="Book a governance-focused walkthrough." />
    </>
  );
}

