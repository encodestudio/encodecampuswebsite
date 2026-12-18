import { useId, useRef, useState } from "react";
import Icon from "../Icon.jsx";
import { TextLink } from "../ui.jsx";
import { ProductMock } from "../mocks/index.jsx";
import { MODULE_BY_SLUG } from "../../data/modules.js";

const TABS = [
  { id: "student", label: "Students", slug: "student-management", mock: "student", title: "One student. One connected record." },
  { id: "admissions", label: "Admissions", slug: "admissions", mock: "admissions", title: "From first enquiry to confirmed admission." },
  { id: "academics", label: "Academics", slug: "academics", mock: "academics", title: "From marks to meaningful insight." },
  { id: "attendance", label: "Attendance", slug: "attendance", mock: "attendance", title: "Attendance that doesn't stop at marking presence." },
  { id: "fees", label: "Fees & finance", slug: "fees-finance", mock: "fees", title: "Know what is due, collected and outstanding." },
  { id: "comms", label: "Communication", slug: "communication", mock: "comms", title: "Reach the right people at the right time." },
  { id: "governance", label: "Governance", slug: "governance-administration", mock: "governance", title: "Don't just manage your institution. Govern it." },
];

/** Tabbed product explorer: pick a module, see it working. */
export default function Explorer() {
  const [active, setActive] = useState(0);
  const base = useId().replace(/:/g, "");
  const refs = useRef([]);

  const onKey = (e) => {
    const n = TABS.length;
    const go = (i) => { setActive(i); refs.current[i]?.focus(); };
    if (e.key === "ArrowDown" || e.key === "ArrowRight") { e.preventDefault(); go((active + 1) % n); }
    if (e.key === "ArrowUp" || e.key === "ArrowLeft") { e.preventDefault(); go((active - 1 + n) % n); }
    if (e.key === "Home") { e.preventDefault(); go(0); }
    if (e.key === "End") { e.preventDefault(); go(n - 1); }
  };

  return (
    <div className="explorer">
      <div className="explorer__tabs" role="tablist" aria-orientation="vertical" aria-label="Platform modules" onKeyDown={onKey}>
        {TABS.map((t, i) => {
          const m = MODULE_BY_SLUG[t.slug];
          return (
            <button
              key={t.id}
              ref={(el) => (refs.current[i] = el)}
              role="tab"
              id={`${base}-t${i}`}
              aria-selected={active === i}
              aria-controls={`${base}-p${i}`}
              tabIndex={active === i ? 0 : -1}
              className={`explorer__tab ${active === i ? "is-active" : ""}`}
              onClick={() => setActive(i)}
              type="button"
            >
              <span className="icontile"><Icon name={m.icon} size={20} /></span>
              <span>{t.label}</span>
            </button>
          );
        })}
      </div>

      <div className="explorer__panels">
        {TABS.map((t, i) => {
          const m = MODULE_BY_SLUG[t.slug];
          return (
            <div
              key={t.id}
              id={`${base}-p${i}`}
              role="tabpanel"
              aria-labelledby={`${base}-t${i}`}
              hidden={active !== i}
              className="explorer__panel"
            >
              <div className="explorer__copy">
                <h3>{t.title}</h3>
                <p>{m.solution}</p>
                <ul className="checks">
                  {m.capabilities.slice(0, 4).map((c) => (
                    <li key={c} className="check"><Icon name="tick" size={16} stroke={2.2} /><span>{c}</span></li>
                  ))}
                </ul>
                <TextLink to={`/features/${m.slug}`}>Explore {m.name}</TextLink>
              </div>
              <ProductMock kind={t.mock} compact className="explorer__mock" />
            </div>
          );
        })}
      </div>
    </div>
  );
}

