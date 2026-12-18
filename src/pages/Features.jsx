import { useState } from "react";
import { Section } from "../components/ui.jsx";
import { CTABand, ModuleCard, PageHero } from "../components/sections/Common.jsx";
import { MODULES, PILLAR_LABELS } from "../data/modules.js";

export default function Features() {
  const [pillar, setPillar] = useState("all");
  const shown = pillar === "all" ? MODULES : MODULES.filter((m) => m.pillar === pillar);
  const pillars = ["all", ...Object.keys(PILLAR_LABELS).filter((k) => MODULES.some((m) => m.pillar === k))];

  return (
    <>
      <PageHero
        eyebrow="Product"
        title="Every module. One connected platform."
        lead="Each module works on the same institutional data, so a student, a staff member or a fee is never entered twice."
      />
      <Section tight>
        <div className="seg seg--wrap" role="tablist" aria-label="Filter by pillar">
          {pillars.map((p) => (
            <button key={p} role="tab" type="button" aria-selected={pillar === p} className={pillar === p ? "is-active" : ""} onClick={() => setPillar(p)}>
              {p === "all" ? `All ${MODULES.length}` : PILLAR_LABELS[p]}
            </button>
          ))}
        </div>
        <div className="grid cols-3 mt-32">
          {shown.map((m, i) => <ModuleCard key={m.slug} m={m} delay={(i % 3) * 60} />)}
        </div>
      </Section>
      <CTABand />
    </>
  );
}
