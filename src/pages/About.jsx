import { Reveal, Section, SectionHead } from "../components/ui.jsx";
import { CTABand, PageHero } from "../components/sections/Common.jsx";
import { SITE } from "../data/site.js";

const LADDER = [
  "Manage your institution.",
  "Connect every department.",
  "Connect every piece of institutional data.",
  "Automate repetitive operations.",
  "See what's happening in real time.",
  "Govern your institution using data.",
];

export default function About() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title="The digital operating and governance layer for education."
        lead="Encode Campus isn't just software for managing a school. It's the connected platform that brings people, academics, operations, finance, communication and governance together — and turns institutional data into decisions."
      />

      <Section>
        <div className="split split--top">
          <div>
            <SectionHead eyebrow="Positioning" title="A category, not just a product." />
            <p className="lead">
              We position Encode Campus as an <strong>Education Operating &amp; Governance Platform</strong> — not another school ERP. The product story is simple: Manage → Connect → Automate → Understand → Govern.
            </p>
            <p className="lead mt-16">{SITE.tagline}</p>
          </div>
          <ol className="ladder">
            {LADDER.map((l, i) => (
              <Reveal as="li" key={l} delay={i * 60} className="ladder__step"><span className="mono-num">{i + 1}</span><b>{l}</b></Reveal>
            ))}
          </ol>
        </div>
      </Section>

      <Section tone="soft">
        <SectionHead eyebrow="Built for schools today" title="Designed for the entire education ecosystem." lead="Encode Campus is a connected digital platform that helps educational institutions manage their people, academics, administration, finance, operations and communication — while giving leadership the data, intelligence and governance capabilities needed to make better decisions. Start with your school. Grow to colleges, universities, coaching institutions and multi-campus groups." />
      </Section>

      <Section>
        <SectionHead eyebrow="Company" title={`An ${SITE.parent} product.`} lead={`Encode Campus is designed and built by ${SITE.parent}.`} />
      </Section>

      <CTABand />
    </>
  );
}
