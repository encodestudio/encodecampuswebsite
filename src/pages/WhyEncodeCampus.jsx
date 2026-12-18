import { Reveal, Section, SectionHead } from "../components/ui.jsx";
import Icon from "../components/Icon.jsx";
import { CTABand, OldVsNew, PageHero } from "../components/sections/Common.jsx";
import { DifferenceDiagram } from "../components/sections/Diagrams.jsx";
import { COMPARISON, DIFFERENTIATORS } from "../data/site.js";

const MESSAGES = [
  ["Everything connected.", "Encode Campus eliminates institutional silos."],
  ["One source of truth.", "Institutional information lives in a connected data model."],
  ["Intelligence from data.", "Data becomes dashboards, insights and alerts."],
  ["Governance by design.", "Management gets visibility and control."],
  ["Built to scale.", "One institution today. Multiple campuses and institution types tomorrow."],
];

export default function WhyEncodeCampus() {
  return (
    <>
      <PageHero
        eyebrow="Why Encode Campus"
        title="More than an ERP."
        lead="A traditional ERP gives you modules and reports. Encode Campus gives you a connected platform, live intelligence, automation and institutional governance."
      />

      <Section tight>
        <SectionHead eyebrow="The Encode Campus difference" title="Not more modules. A different foundation." />
        <DifferenceDiagram />
        <div className="cmp mt-48">
          <div className="cmp__head"><span>Traditional ERP</span><span>Encode Campus</span></div>
          {COMPARISON.map(([a, b]) => (
            <Reveal key={a} className="cmp__row"><span>{a}</span><b><Icon name="arrow-right" size={16} />{b}</b></Reveal>
          ))}
        </div>
      </Section>

      <Section tone="soft">
        <SectionHead eyebrow="Compared with the old way of working" title="Instead of comparing vendors, compare ways of working." />
        <OldVsNew />
      </Section>

      <Section>
        <SectionHead eyebrow="Six differentiators" title="What sets the platform apart." />
        <div className="grid cols-3">
          {DIFFERENTIATORS.map((d, i) => (
            <Reveal key={d.title} delay={(i % 3) * 60} className="card card--hover">
              <span className="icontile"><Icon name={d.icon} /></span>
              <h3 className="mt-16">{d.title}</h3>
              <p>{d.body}</p>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section tone="soft">
        <SectionHead eyebrow="What we keep saying" title="Five ideas, repeated on purpose." />
        <div className="msgs">
          {MESSAGES.map(([t, d], i) => (
            <Reveal key={t} delay={i * 60} className="msg">
              <span className="msg__n mono-num">{String(i + 1).padStart(2, "0")}</span>
              <h3>{t}</h3>
              <p>{d}</p>
            </Reveal>
          ))}
        </div>
      </Section>

      <CTABand title="Built for schools today." accent="Designed for the entire education ecosystem." />
    </>
  );
}
