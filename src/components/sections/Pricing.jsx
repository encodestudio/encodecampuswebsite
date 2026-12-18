import { useEffect, useRef, useState } from "react";
import Icon from "../Icon.jsx";
import { Button, Check, Reveal } from "../ui.jsx";
import { MATRIX, PRICING_TABS, TIERS } from "../../data/pricing.js";
import { MIN_MONTHLY, PLAN_IDS, PRICES, estimate, inr } from "../../lib/pricing.js";

const unitLabel = (inst) => (inst === "school" ? "student" : "learner");

function priceText(v) {
  return Array.isArray(v) ? `₹${v[0]}–${v[1]}` : `₹${v}`;
}

/** Institution switcher shared by cards + calculator. */
export function InstitutionTabs({ value, onChange, short = false }) {
  return (
    <div className="seg" role="tablist" aria-label="Institution type">
      {PRICING_TABS.map((t) => (
        <button key={t.id} role="tab" type="button" aria-selected={value === t.id} className={value === t.id ? "is-active" : ""} onClick={() => onChange(t.id)}>
          {short ? t.short : t.label}
        </button>
      ))}
    </div>
  );
}

export function PricingCards({ institution = "school", compact = false }) {
  const [open, setOpen] = useState(false);
  const limit = compact ? 6 : open ? 99 : 8;
  return (
    <div className="plans">
      {TIERS.map((t, i) => (
        <Reveal key={t.id} delay={i * 80} className={`plan ${t.popular ? "plan--popular" : ""}`}>
          {t.popular && <span className="plan__badge">Most popular</span>}
          <h3>{t.name}</h3>
          <p className="plan__blurb">{t.blurb}</p>
          <p className="plan__price">
            <strong className="mono-num">{priceText(PRICES[institution][t.id])}</strong>
            <span>per active {unitLabel(institution)} / month</span>
          </p>
          <Button to={t.cta.to} variant={t.popular ? "primary" : "secondary"} className="plan__cta">{t.cta.label}</Button>
          <ul className="checks plan__list">
            {t.features.slice(0, limit).map((f) => <Check key={f}>{f}</Check>)}
          </ul>
          {!compact && t.features.length > 8 && (
            <button type="button" className="plan__more" onClick={() => setOpen((o) => !o)} aria-expanded={open}>
              {open ? "Show fewer" : `Show all ${t.features.length}`}
            </button>
          )}
        </Reveal>
      ))}
    </div>
  );
}

/** Smoothly tween a number to its next value (~350 ms). */
function useTween(target) {
  const [v, setV] = useState(target);
  const from = useRef(target);
  useEffect(() => {
    const start = performance.now();
    const a = from.current;
    let raf;
    const tick = (now) => {
      const t = Math.min((now - start) / 350, 1);
      const cur = a + (target - a) * (1 - Math.pow(1 - t, 3));
      setV(cur);
      from.current = cur;
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target]);
  return v;
}

export function PricingCalculator({ initial = {} }) {
  const [inst, setInst] = useState(initial.institution || "school");
  const [plan, setPlan] = useState(initial.plan || "professional");
  const [n, setN] = useState(initial.learners ?? 1000);
  const est = estimate({ institution: inst, plan, learners: n });
  const lo = useTween(est.monthly[0]);
  const hi = useTween(est.monthly[1]);

  return (
    <div className="calc">
      <div className="calc__in">
        <div>
          <p className="calc__lbl">Institution</p>
          <InstitutionTabs value={inst} onChange={setInst} short />
        </div>
        <div>
          <p className="calc__lbl">Plan</p>
          <div className="seg" role="tablist" aria-label="Plan">
            {PLAN_IDS.map((p) => (
              <button key={p} role="tab" type="button" aria-selected={plan === p} className={plan === p ? "is-active" : ""} onClick={() => setPlan(p)}>
                {p[0].toUpperCase() + p.slice(1)}
              </button>
            ))}
          </div>
        </div>
        <div>
          <label className="calc__lbl" htmlFor="calc-n">Active {unitLabel(inst)}s</label>
          <input id="calc-n" className="calc__num" type="number" inputMode="numeric" min="0" max="500000" step="50" value={n}
            onChange={(e) => setN(Math.max(0, Math.min(500000, Number(e.target.value) || 0)))} />
          <input className="calc__range" type="range" min="0" max="10000" step="50" value={Math.min(n, 10000)}
            onChange={(e) => setN(Number(e.target.value))} aria-label={`Active ${unitLabel(inst)}s`} />
          <div className="calc__ticks" aria-hidden="true"><span>0</span><span>2,500</span><span>5,000</span><span>7,500</span><span>10,000+</span></div>
        </div>
      </div>

      <div className="calc__out on-dark">
        <p className="calc__lbl">Estimated subscription</p>
        <p className="calc__amt mono-num" aria-live="polite">
          ₹{inr(lo)}{est.isRange && <> – ₹{inr(hi)}</>}<span>/ month</span>
        </p>
        <p className="calc__yr mono-num">
          ₹{inr(est.yearly[0])}{est.isRange && <> – ₹{inr(est.yearly[1])}</>} / year · + applicable GST
        </p>
        <ul className="calc__facts">
          <li><Icon name="tick" size={15} stroke={2.4} />{priceText(PRICES[inst][plan])} per active {unitLabel(inst)} / month</li>
          <li><Icon name="tick" size={15} stroke={2.4} />Teachers, staff &amp; parents included</li>
          {est.minimumApplied && <li className="calc__min"><Icon name="alert" size={15} />Minimum subscription of ₹{inr(MIN_MONTHLY)}/month applies</li>}
        </ul>
        <div className="calc__cta">
          <Button to={`/demo?type=${inst}&plan=${plan}&n=${n}`} arrow>Book a demo</Button>
          <Button to="/contact" variant="outline-light">Talk to sales</Button>
        </div>
      </div>
    </div>
  );
}

const cell = (v) =>
  v === true ? <Icon name="tick" size={18} stroke={2.4} className="mx-yes" aria-label="Included" /> :
  v === false ? <span className="mx-no" aria-label="Not included">—</span> : <span className="mx-txt">{v}</span>;

export function PlanMatrix() {
  return (
    <div className="matrix-wrap">
      <table className="matrix">
        <thead>
          <tr><th scope="col"><span className="sr-only">Feature</span></th>{TIERS.map((t) => <th key={t.id} scope="col" className={t.popular ? "is-pop" : ""}>{t.name}</th>)}</tr>
        </thead>
        {MATRIX.map((g) => (
          <tbody key={g.group}>
            <tr className="matrix__group"><th colSpan={4} scope="colgroup">{g.group}</th></tr>
            {g.rows.map(([name, ...vals]) => (
              <tr key={name}>
                <th scope="row">{name}</th>
                {vals.map((v, i) => <td key={i} className={TIERS[i].popular ? "is-pop" : ""}>{cell(v)}</td>)}
              </tr>
            ))}
          </tbody>
        ))}
      </table>
    </div>
  );
}
