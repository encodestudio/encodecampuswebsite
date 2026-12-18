import { Link } from "react-router-dom";
import { Section, SectionHead, Reveal, TextLink, Button } from "../components/ui.jsx";
import Icon from "../components/Icon.jsx";
import Hero from "../components/sections/Hero.jsx";
import ConnectedSystems from "../components/sections/ConnectedSystems.jsx";
import Bento from "../components/sections/Bento.jsx";
import Explorer from "../components/sections/Explorer.jsx";
import Story from "../components/sections/Story.jsx";
import Automation from "../components/sections/Automation.jsx";
import Roles from "../components/sections/Roles.jsx";
import { Accordion, CTABand, OldVsNew, Timeline } from "../components/sections/Common.jsx";
import { PricingCalculator } from "../components/sections/Pricing.jsx";
import { GovernanceMock } from "../components/mocks/index.jsx";
import { PROBLEMS, DIFFERENTIATORS } from "../data/site.js";
import { SOLUTIONS } from "../data/solutions.js";
import { HOME_FAQS } from "../data/faqs.js";
import { MODULES } from "../data/modules.js";
import { PRICES } from "../lib/pricing.js";

const FACTS = [
  [String(MODULES.length), "connected modules"],
  ["7", "platform pillars"],
  ["1", "student record, everywhere"],
  ["0", "per-user licences"],
];

export default function Home() {
  return (
    <>
      <Hero />

      {/* proof strip: facts about the product, not invented metrics */}
      <div className="facts">
        <div className="container facts__grid">
          {FACTS.map(([n, l]) => (
            <Reveal key={l} className="facts__item"><strong className="mono-num">{n}</strong><span>{l}</span></Reveal>
          ))}
        </div>
      </div>

      <Section>
        <SectionHead
          align="center"
          eyebrow="One institution. One connected platform."
          title="Your institution already has the data it needs."
          lead="The challenge is that it lives across spreadsheets, registers, disconnected applications and departments. Encode Campus brings it together."
        />
        <ConnectedSystems />
      </Section>

      <Section tone="soft">
        <SectionHead eyebrow="The problem" title="Your institution shouldn't run on disconnected systems." />
        <div className="grid cols-3 problems">
          {PROBLEMS.map((p, i) => (
            <Reveal key={p.title} delay={(i % 3) * 70} className="card card--hover problem">
              <span className="problem__n">{String(i + 1).padStart(2, "0")}</span>
              <h3>{p.title}</h3>
              <p>{p.body}</p>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHead
          eyebrow="Platform ecosystem"
          title="Everything your institution needs. Connected by design."
          lead="Seven pillars built on one education data model — so every department works from the same institutional data."
        />
        <Bento />
      </Section>

      <Section tone="soft">
        <SectionHead
          align="center"
          eyebrow="See it work"
          title="Pick a module. Watch it connect."
          lead="Each module is a real working screen, built on the same student, staff and institution records."
        />
        <Explorer />
      </Section>

      <Section>
        <SectionHead
          eyebrow="Manage → Connect → Automate → Understand → Govern"
          title="From running the institution to governing it."
          lead="Encode Campus isn't just software for managing a school — it's the operating and governance layer for the whole institution."
        />
        <Story />
      </Section>

      <section className="section section--dark gov">
        <div className="dots" />
        <div className="container split">
          <Reveal>
            <span className="eyebrow">Governance</span>
            <h2 className="gov__title">Don't just manage your institution. <span className="hl">Govern it.</span></h2>
            <p className="lead">
              Give leadership a real-time view of institutional health, exceptions, data quality and critical operational indicators — with approvals, SLAs and an audit trail behind them.
            </p>
            <ul className="checks gov__list">
              <li className="check"><Icon name="tick" size={16} stroke={2.2} /><span>One health score, backed by the indicators that move it</span></li>
              <li className="check"><Icon name="tick" size={16} stroke={2.2} /><span>Exceptions escalate automatically when they stall</span></li>
              <li className="check"><Icon name="tick" size={16} stroke={2.2} /><span>Central control with institutional independence</span></li>
            </ul>
            <div className="gov__cta">
              <Button to="/governance" variant="light" arrow>Explore governance</Button>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <div className="gov__card"><GovernanceMock /></div>
            <p className="gov__note">Illustrative data</p>
          </Reveal>
        </div>
      </section>

      <Section>
        <SectionHead
          eyebrow="Automation & alerts"
          title="Let Encode Campus watch the institution for you."
          lead="Rules turn everyday exceptions into the right notification, workflow or escalation — automatically."
        />
        <Automation />
      </Section>

      <Section tone="soft">
        <SectionHead
          align="center"
          eyebrow="For everyone in the institution"
          title="One platform. Every role, aligned."
        />
        <Roles />
      </Section>

      <Section>
        <SectionHead eyebrow="Built for the way education works" title="One platform, every type of institution." />
        <div className="grid cols-4">
          {SOLUTIONS.map((s, i) => (
            <Reveal key={s.slug} delay={i * 70}>
              <Link to={`/solutions/${s.slug}`} className="card itype">
                <span className="icontile"><Icon name={s.icon} /></span>
                <h3>{s.title}</h3>
                <p>{s.short}</p>
                <span className="itype__go">Learn more <Icon name="arrow-right" size={16} /></span>
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section tone="soft">
        <div className="split split--top">
          <div>
            <SectionHead eyebrow="Why Encode Campus" title="More than an ERP." lead="Our modules work together because they are built on a connected education data architecture." />
            <div className="diffs">
              {DIFFERENTIATORS.map((d, i) => (
                <Reveal key={d.title} delay={(i % 2) * 70} className="diff">
                  <span className="icontile"><Icon name={d.icon} size={20} /></span>
                  <div><h3>{d.title}</h3><p>{d.body}</p></div>
                </Reveal>
              ))}
            </div>
          </div>
          <OldVsNew />
        </div>
      </Section>

      <Section>
        <SectionHead
          align="center"
          eyebrow="Pricing"
          title="Simple pricing. Built around your learners."
          lead="Pay based on active students or learners — not individual users. Teachers, staff, administrators and parents are never separately licensed."
        />
        <div className="home-price">
          <Reveal className="card home-price__from">
            <span className="eyebrow">Schools, from</span>
            <p className="home-price__n mono-num">₹{PRICES.school.core}<small>per active student / month</small></p>
            <p className="muted">Core · Professional ₹{PRICES.school.professional} · Enterprise ₹{PRICES.school.enterprise}</p>
            <TextLink to="/pricing">See all plans</TextLink>
          </Reveal>
          <Reveal delay={100}><PricingCalculator /></Reveal>
        </div>
      </Section>

      <Section tone="soft">
        <SectionHead align="center" eyebrow="From setup to go-live" title="We're with you, every step." />
        <Timeline />
      </Section>

      <Section>
        <div className="split split--top">
          <SectionHead eyebrow="FAQ" title="Answers before you ask.">
            <div className="faq-aside"><TextLink to="/faq">See all questions</TextLink></div>
          </SectionHead>
          <Accordion items={HOME_FAQS} />
        </div>
      </Section>

      <CTABand />
    </>
  );
}

