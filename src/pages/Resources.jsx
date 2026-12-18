import { useState } from "react";
import { Link } from "react-router-dom";
import { Chip, Reveal, Section } from "../components/ui.jsx";
import Icon from "../components/Icon.jsx";
import { CTABand, PageHero } from "../components/sections/Common.jsx";
import { ARTICLES, ARTICLE_CATEGORIES } from "../data/resources.js";

export const fmtDate = (iso) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });

export default function Resources() {
  const [cat, setCat] = useState("All");
  const shown = cat === "All" ? ARTICLES : ARTICLES.filter((a) => a.category === cat);
  return (
    <>
      <PageHero eyebrow="Resources" title="Guides for building a connected institution." lead="Practical writing for school leadership, administrators and education groups." />
      <Section tight>
        <div className="seg seg--wrap" role="tablist" aria-label="Category">
          {ARTICLE_CATEGORIES.map((c) => <button key={c} role="tab" type="button" aria-selected={cat === c} className={cat === c ? "is-active" : ""} onClick={() => setCat(c)}>{c}</button>)}
        </div>
        <div className="grid cols-3 mt-32">
          {shown.map((a, i) => (
            <Reveal key={a.slug} delay={(i % 3) * 60}>
              <Link to={`/resources/${a.slug}`} className="card acard">
                <Chip tone="blue">{a.category}</Chip>
                <h3>{a.title}</h3>
                <p>{a.excerpt}</p>
                <span className="acard__meta">{fmtDate(a.date)} · {a.readMinutes} min read <Icon name="arrow-up-right" size={16} /></span>
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>
      <CTABand title="Want a walkthrough instead of an article?" accent="Book a demo with an education specialist." />
    </>
  );
}
