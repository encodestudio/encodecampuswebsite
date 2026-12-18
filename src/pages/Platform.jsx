import { Link } from "react-router-dom";
import { Section, SectionHead, Reveal, Button, TextLink } from "../components/ui.jsx";
import Icon from "../components/Icon.jsx";
import { CTABand, PageHero } from "../components/sections/Common.jsx";
import { DataModel } from "../components/sections/Diagrams.jsx";
import Roles from "../components/sections/Roles.jsx";
import { DashboardMock, MockWindow } from "../components/mocks/index.jsx";
import { PILLARS } from "../data/site.js";
import { modulesByPillar } from "../data/modules.js";

export default function Platform() {
  return (
    <>
      <PageHero
        eyebrow="Platform overview"
        title="One platform. Every part of your institution."
        lead="Encode Campus brings student management, academics, administration, finance, communication, people, operations, data and governance together in one connected education platform."
        actions={<><Button to="/demo" size="lg" arrow>Book a demo</Button><Button to="/features" size="lg" variant="secondary">Browse all modules</Button></>}
        visual={<MockWindow title="Encode Campus · Overview"><DashboardMock compact /></MockWindow>}
      />

      <Section>
        <SectionHead eyebrow="Seven pillars" title="Connected by design." lead="Rather than thirty-odd modules in a list, Encode Campus is organised into seven pillars that share one data model." />
        <div className="pillarlist">
          {PILLARS.map((p, i) => {
            const mods = modulesByPillar(p.key);
            return (
              <Reveal key={p.key} delay={(i % 2) * 60} className="pillarrow">
                <span className="icontile"><Icon name={p.icon} size={24} /></span>
                <div>
                  <h3>{p.title}</h3>
                  <p>{p.blurb}</p>
                  <ul className="pillarrow__mods">
                    {mods.length
                      ? mods.map((m) => <li key={m.slug}><Link to={`/features/${m.slug}`}>{m.name}</Link></li>)
                      : p.items.map((x) => <li key={x}><span>{x}</span></li>)}
                  </ul>
                </div>
              </Reveal>
            );
          })}
        </div>
      </Section>

      <Section tone="soft">
        <div className="split split--top">
          <div>
            <SectionHead eyebrow="Education data platform" title="One education data model. Every module connected." lead="Every module consumes the same student and staff identity instead of creating disconnected records — so what finance sees, what the teacher sees and what the parent sees always agree." />
            <ul className="checks">
              <li className="check"><Icon name="tick" size={16} stroke={2.2} /><span>Validation, duplicate detection and completeness checks</span></li>
              <li className="check"><Icon name="tick" size={16} stroke={2.2} /><span>Data provenance — manual entry, import, device, parent or system</span></li>
              <li className="check"><Icon name="tick" size={16} stroke={2.2} /><span>Role-based access over the same records</span></li>
            </ul>
            <div className="mt-24"><TextLink to="/governance">See data quality &amp; governance</TextLink></div>
          </div>
          <DataModel />
        </div>
      </Section>

      <Section>
        <SectionHead align="center" eyebrow="Every role" title="One platform, the right view for everyone." />
        <Roles />
      </Section>

      <CTABand title="See the platform on your institution's data." accent="Book a walkthrough." secondary={{ to: "/product-tour", label: "Take the product tour" }} />
    </>
  );
}
