import { useState } from "react";
import { Link } from "react-router-dom";
import Icon from "../Icon.jsx";
import { Button, Chip, Reveal } from "../ui.jsx";
import { IMPLEMENTATION, OLD_VS_NEW } from "../../data/site.js";

/* ------------------------------------------------------------------ page hero */
export function PageHero({ eyebrow, title, lead, actions, visual, tone = "light", crumbs, className = "" }) {
  const dark = tone === "dark";
  return (
    <section className={`phero ${dark ? "section--dark" : "phero--light"} ${visual ? "phero--split" : ""} ${className}`.trim()}>
      <div className={dark ? "dots" : "phero__glow"} />
      <div className="container phero__inner">
        <div className="phero__copy">
          {crumbs && (
            <nav className="crumbs" aria-label="Breadcrumb">
              {crumbs.map((c, i) => (
                <span key={c.label}>
                  {c.to ? <Link to={c.to}>{c.label}</Link> : <span aria-current="page">{c.label}</span>}
                  {i < crumbs.length - 1 && <Icon name="chevron" size={12} className="crumbs__sep" />}
                </span>
              ))}
            </nav>
          )}
          {eyebrow && <span className="eyebrow rise">{eyebrow}</span>}
          <h1 className="phero__title rise" style={{ "--d": "70ms" }}>{title}</h1>
          {lead && <p className="phero__lead rise" style={{ "--d": "140ms" }}>{lead}</p>}
          {actions && <div className="phero__actions rise" style={{ "--d": "210ms" }}>{actions}</div>}
        </div>
        {visual && <div className="phero__visual rise" style={{ "--d": "260ms" }}>{visual}</div>}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ CTA band */
export function CTABand({
  title = "Your institution already generates the data.",
  accent = "Encode Campus turns it into action.",
  primary = { to: "/demo", label: "Book a demo" },
  secondary = { to: "/platform", label: "Explore the platform" },
}) {
  return (
    <section className="cta section--dark">
      <div className="dots" />
      <div className="container cta__inner">
        <Reveal>
          <h2 className="cta__title">{title}<br /><span className="hl">{accent}</span></h2>
          <div className="cta__actions">
            <Button to={primary.to} size="lg" arrow>{primary.label}</Button>
            {secondary && <Button to={secondary.to} size="lg" variant="outline-light">{secondary.label}</Button>}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------- accordion */
export function Accordion({ items, defaultOpen = 0 }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="acc">
      {items.map((it, i) => {
        const isOpen = open === i;
        return (
          <div key={it.question} className={`acc__item ${isOpen ? "is-open" : ""}`}>
            <h3>
              <button type="button" aria-expanded={isOpen} aria-controls={`acc-${i}`} id={`acc-h-${i}`} onClick={() => setOpen(isOpen ? -1 : i)}>
                <span>{it.question}</span>
                <Icon name={isOpen ? "minus" : "plus"} size={20} />
              </button>
            </h3>
            <div id={`acc-${i}`} role="region" aria-labelledby={`acc-h-${i}`} className="acc__panel">
              <div><p>{it.answer}</p></div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* ------------------------------------------------------------------ timeline */
export function Timeline() {
  return (
    <ol className="timeline">
      {IMPLEMENTATION.map((s, i) => (
        <Reveal as="li" key={s.title} delay={i * 80} className={`timeline__step ${s.highlight ? "is-hl" : ""}`}>
          <span className="timeline__n">{s.highlight ? <Icon name="landmark" size={18} /> : String(i + 1).padStart(2, "0")}</span>
          <h3>{s.title}</h3>
          <p>{s.body}</p>
        </Reveal>
      ))}
    </ol>
  );
}

/* ---------------------------------------------------------- old vs. connected */
export function OldVsNew({ rows = OLD_VS_NEW }) {
  return (
    <Reveal className="vs">
      <div className="vs__head"><span>The old way</span><span>Encode Campus</span></div>
      {rows.map(([a, b]) => (
        <div className="vs__row" key={a}>
          <span className="vs__old">{a}</span>
          <span className="vs__new"><Icon name="tick" size={16} stroke={2.4} />{b}</span>
        </div>
      ))}
    </Reveal>
  );
}

/* ------------------------------------------------------------- module cards */
export function ModuleCard({ m, delay = 0 }) {
  return (
    <Reveal delay={delay}>
      <Link to={`/features/${m.slug}`} className="card mcard">
        <span className="icontile"><Icon name={m.icon} /></span>
        <Chip tone="blue">{m.pillarLabel}</Chip>
        <h3>{m.name}</h3>
        <p>{m.tagline}</p>
        <span className="mcard__go">Explore <Icon name="arrow-right" size={16} /></span>
      </Link>
    </Reveal>
  );
}
