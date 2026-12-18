import { Button, IconTile, Reveal, Section, SectionHead } from "../components/ui.jsx";
import { CTABand, PageHero } from "../components/sections/Common.jsx";
import { IsolationDiagram } from "../components/sections/Diagrams.jsx";

const CONTROLS = [
  ["Role-based access control", "key", "Every user sees only what their role permits."],
  ["Organisation-level isolation", "lock", "Each institution's data is isolated from every other institution."],
  ["Secure authentication", "shield", "Modern authentication, with SSO available on Enterprise."],
  ["Audit logs", "file", "Material actions are recorded and attributable."],
  ["Data encryption", "database", "Data protected in transit and at rest."],
  ["Backup & retention", "layers", "Regular backups with configurable data-retention controls."],
  ["Access controls & monitoring", "eye", "Granular access management and activity monitoring."],
  ["Export & privacy controls", "download", "Your institution's data remains yours — and exportable."],
];

export default function Security() {
  return (
    <>
      <PageHero
        tone="dark"
        eyebrow="Security & privacy"
        title="Your institution's data deserves institutional-grade protection."
        lead="We describe exactly what Encode Campus implements — no vague superlatives, no unsupported claims."
        actions={<><Button to="/contact" size="lg" arrow>Ask a security question</Button><Button to="/governance" size="lg" variant="outline-light">See governance</Button></>}
      />

      <Section>
        <SectionHead eyebrow="What we implement" title="Controls that protect every record." />
        <div className="grid cols-4">
          {CONTROLS.map(([t, ic, d], i) => (
            <Reveal key={t} delay={(i % 4) * 60} className="card card--hover">
              <IconTile name={ic} />
              <h3 className="mt-16">{t}</h3>
              <p>{d}</p>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section tone="soft">
        <div className="split">
          <div>
            <SectionHead eyebrow="Multi-tenant by design" title="Central control. Isolated institutions." lead="Platform administrators get central control over the education ecosystem — organisation creation, module entitlements, subscriptions and monitoring — while each institution operates independently on its own data." />
          </div>
          <IsolationDiagram />
        </div>
      </Section>

      <Section>
        <SectionHead align="center" eyebrow="Procurement & security reviews" title="Have a security questionnaire or a specific requirement?" lead="Tell us what your institution or group needs and we'll respond with specifics." />
        <div className="center-row"><Button to="/contact" size="lg" arrow>Contact us</Button></div>
      </Section>

      <CTABand title="Your institution already generates the data." accent="Keep it protected — and put it to work." />
    </>
  );
}
