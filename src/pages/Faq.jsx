import { useState } from "react";
import { Section } from "../components/ui.jsx";
import { Accordion, CTABand, PageHero } from "../components/sections/Common.jsx";
import { FAQS, FAQ_CATEGORIES } from "../data/faqs.js";

export default function Faq() {
  const [cat, setCat] = useState("all");
  const items = cat === "all" ? FAQS : FAQS.filter((f) => f.category === cat);
  return (
    <>
      <PageHero eyebrow="FAQ" title="Frequently asked questions." lead="Product, data, pricing, operations and enterprise — the questions institutions ask us most." />
      <Section tight>
        <div className="seg seg--wrap" role="tablist" aria-label="Category">
          {["all", ...Object.keys(FAQ_CATEGORIES)].map((c) => (
            <button key={c} role="tab" type="button" aria-selected={cat === c} className={cat === c ? "is-active" : ""} onClick={() => setCat(c)}>
              {c === "all" ? "All" : FAQ_CATEGORIES[c]}
            </button>
          ))}
        </div>
        <div className="faq-wrap mt-32">
          <Accordion key={cat} items={items} />
        </div>
      </Section>
      <CTABand title="Still have a question?" accent="Talk to our team." primary={{ to: "/contact", label: "Contact us" }} secondary={{ to: "/demo", label: "Book a demo" }} />
    </>
  );
}
