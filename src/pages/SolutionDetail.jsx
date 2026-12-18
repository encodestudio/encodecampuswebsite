import { useParams } from "react-router-dom";
import { Button, Check, Reveal, Section, SectionHead } from "../components/ui.jsx";
import Icon from "../components/Icon.jsx";
import { CTABand, ModuleCard, PageHero } from "../components/sections/Common.jsx";
import { ProductMock } from "../components/mocks/index.jsx";
import { MODULE_BY_SLUG } from "../data/modules.js";
import { SOLUTION_BY_SLUG } from "../data/solutions.js";
import { PRICES } from "../lib/pricing.js";
import NotFound from "./NotFound.jsx";

const MOCK = { schools: "dashboard", "colleges-universities": "academics", "coaching-centres": "attendance", "education-groups": "governance" };

export default function SolutionDetail() {
  const { slug } = useParams();
  const s = SOLUTION_BY_SLUG[slug];
  if (!s) return <NotFound />;
  const from = s.pricingKey ? PRICES[s.pricingKey].core : null;

  return (
    <>
      <PageHero
        crumbs={[{ label: "Solutions", to: "/solutions" }, { label: s.title }]}
        eyebrow={`Solutions · ${s.title}`}
        title={s.headline}
        lead={s.description}
        actions={<><Button to="/demo" size="lg" arrow>Book a demo</Button><Button to="/pricing" size="lg" variant="secondary">See pricing</Button></>}
        visual={<ProductMock kind={MOCK[s.slug]} compact />}
      />

      <Section>
        <div className="grid cols-2 contrast">
          <Reveal className="card contrast__old">
            <span className="eyebrow">Today</span>
            <h2>What institutions struggle with</h2>
            <ul className="checks">{s.problems.map((p) => <li key={p} className="check check--x"><Icon name="close" size={16} stroke={2.2} /><span>{p}</span></li>)}</ul>
          </Reveal>
          <Reveal delay={100} className="card contrast__new">
            <span className="eyebrow">With Encode Campus</span>
            <h2>What changes</h2>
            <ul className="checks">{s.highlights.map((h) => <Check key={h}>{h}</Check>)}</ul>
          </Reveal>
        </div>
      </Section>

      <Section tone="soft">
        <SectionHead eyebrow="Modules" title={`A typical ${s.title.toLowerCase()} deployment`} />
        <div className="grid cols-3">
          {s.modules.map((slugm, i) => MODULE_BY_SLUG[slugm] && <ModuleCard key={slugm} m={MODULE_BY_SLUG[slugm]} delay={(i % 3) * 60} />)}
        </div>
      </Section>

      <Section>
        <div className="split">
          <div>
            <SectionHead eyebrow="Who it's for" title={`Built for ${s.title.toLowerCase()} teams.`} lead={s.audience} />
          </div>
          <Reveal className="card fit">
            <span className="eyebrow">Pricing</span>
            {from ? (
              <>
                <p className="fit__n mono-num">from ₹{from}<small>per active {s.unit} / month</small></p>
                <p className="muted">Teachers, staff, administrators and parents are never licensed separately.</p>
                <Button to="/pricing" variant="secondary" arrow>View plans</Button>
              </>
            ) : (
              <>
                <p className="fit__n">Custom<small>quoted for your group</small></p>
                <p className="muted">Education groups run on Enterprise — central administration, cross-campus analytics and advanced governance.</p>
                <Button to="/contact" variant="secondary" arrow>Talk to sales</Button>
              </>
            )}
          </Reveal>
        </div>
      </Section>

      <CTABand title={`See Encode Campus for ${s.title.toLowerCase()}.`} accent="Book a walkthrough with an education specialist." />
    </>
  );
}
