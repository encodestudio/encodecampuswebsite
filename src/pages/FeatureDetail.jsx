import { useParams } from "react-router-dom";
import { Chip, Button, Check, Reveal, Section, SectionHead } from "../components/ui.jsx";
import Icon from "../components/Icon.jsx";
import { CTABand, ModuleCard, PageHero } from "../components/sections/Common.jsx";
import { WorkflowSteps } from "../components/sections/Diagrams.jsx";
import { ProductMock } from "../components/mocks/index.jsx";
import { MODULE_BY_SLUG } from "../data/modules.js";
import NotFound from "./NotFound.jsx";

export default function FeatureDetail() {
  const { slug } = useParams();
  const m = MODULE_BY_SLUG[slug];
  if (!m) return <NotFound />;

  return (
    <>
      <PageHero
        crumbs={[{ label: "Modules", to: "/features" }, { label: m.name }]}
        eyebrow={m.pillarLabel}
        title={m.name}
        lead={m.tagline}
        actions={<><Button to="/demo" size="lg" arrow>See it in action</Button><Button to="/features" size="lg" variant="secondary">All modules</Button></>}
        visual={<ProductMock kind={m.mock} table={m.table} compact />}
      />

      <Section>
        <div className="grid cols-2 ps">
          <Reveal className="card ps__card">
            <Chip tone="outline" icon="alert">The problem</Chip>
            <p>{m.problem}</p>
          </Reveal>
          <Reveal delay={100} className="card ps__card ps__card--sol">
            <Chip tone="blue" icon="tick">How Encode Campus solves it</Chip>
            <p>{m.solution}</p>
          </Reveal>
        </div>
      </Section>

      <Section tone="soft">
        <SectionHead eyebrow="Key capabilities" title={`What ${m.name} covers`} />
        <ul className="grid cols-3 caps">
          {m.capabilities.map((c, i) => (
            <Reveal as="li" key={c} delay={(i % 3) * 50} className="cap"><Icon name="tick" size={16} stroke={2.4} /><span>{c}</span></Reveal>
          ))}
        </ul>
      </Section>

      <Section>
        <SectionHead eyebrow="Workflow" title="From start to finish, in one flow." />
        <WorkflowSteps steps={m.workflow} />
      </Section>

      <Section tone="soft">
        <div className="split split--top">
          <div>
            <SectionHead eyebrow="Outcomes" title="What changes for your institution" />
            <ul className="checks checks--lg">{m.benefits.map((b) => <Check key={b}>{b}</Check>)}</ul>
          </div>
          {m.integrations?.length > 0 && (
            <Reveal className="card">
              <span className="eyebrow">Works with</span>
              <ul className="chips mt-16">{m.integrations.map((i) => <li key={i}><Chip tone="outline">{i}</Chip></li>)}</ul>
              <p className="muted mt-16">Connected to the rest of the platform through the same student and institution records.</p>
            </Reveal>
          )}
        </div>
      </Section>

      <Section>
        <SectionHead eyebrow="Connected modules" title={`${m.name} works with`} />
        <div className="grid cols-3">
          {m.connects.map((s, i) => MODULE_BY_SLUG[s] && <ModuleCard key={s} m={MODULE_BY_SLUG[s]} delay={i * 70} />)}
        </div>
      </Section>

      <CTABand title={`See ${m.name.toLowerCase()} on your institution's data.`} accent="Book a demo with an education specialist." />
    </>
  );
}
