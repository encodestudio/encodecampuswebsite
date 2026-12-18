import { Link } from "react-router-dom";
import { Chip, Reveal, Section } from "../components/ui.jsx";
import Icon from "../components/Icon.jsx";
import { CTABand, PageHero } from "../components/sections/Common.jsx";
import { SOLUTIONS } from "../data/solutions.js";

export default function Solutions() {
  return (
    <>
      <PageHero
        eyebrow="Solutions"
        title="Built for the way education works."
        lead="The same connected platform and governance layer, tuned to how each type of institution actually operates."
      />
      <Section tight>
        <div className="grid cols-2">
          {SOLUTIONS.map((s, i) => (
            <Reveal key={s.slug} delay={(i % 2) * 80}>
              <Link to={`/solutions/${s.slug}`} className="card scard">
                <span className="icontile"><Icon name={s.icon} size={24} /></span>
                <h2>{s.title}</h2>
                <p className="scard__head">{s.headline}</p>
                <p>{s.description}</p>
                <ul className="chips">{s.highlights.slice(0, 3).map((h) => <li key={h}><Chip tone="blue">{h}</Chip></li>)}</ul>
                <span className="scard__go">Explore {s.title} <Icon name="arrow-right" size={16} /></span>
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>
      <CTABand title="Talk to an education specialist." accent="We'll map Encode Campus to your institution." secondary={{ to: "/pricing", label: "See pricing" }} />
    </>
  );
}
