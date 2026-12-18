import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import Logo from "./Logo.jsx";
import Icon from "./Icon.jsx";
import { Button } from "./ui.jsx";
import { NAV } from "../data/site.js";

/** Pages whose first section is dark: the header starts transparent with white text. */
const DARK_TOP = new Set(["/", "/governance", "/security"]);

export default function Navbar() {
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(null);
  const [drawer, setDrawer] = useState(false);
  const timer = useRef();

  const openNow = (label) => { clearTimeout(timer.current); setOpen(label); };
  const closeSoon = () => { clearTimeout(timer.current); timer.current = setTimeout(() => setOpen(null), 160); };
  const closeNow = () => { clearTimeout(timer.current); setOpen(null); };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && (closeNow(), setDrawer(false));
    window.addEventListener("keydown", onKey);
    return () => { window.removeEventListener("keydown", onKey); clearTimeout(timer.current); };
  }, []);

  useEffect(() => { closeNow(); setDrawer(false); }, [pathname]);

  useEffect(() => {
    document.documentElement.style.overflow = drawer ? "hidden" : "";
    return () => { document.documentElement.style.overflow = ""; };
  }, [drawer]);

  const dark = DARK_TOP.has(pathname) && !scrolled && !drawer;

  return (
    <>
    <header className={`nav ${dark ? "nav--dark" : ""} ${scrolled || drawer ? "nav--solid" : ""}`}>
      <a href="#main" className="skip-link">Skip to content</a>
      <div className="container nav__inner">
        <Logo light={dark} height={36} />

        <nav className="nav__links" aria-label="Primary">
          {NAV.map((item) => (
            <div
              key={item.label}
              className={`nav__item ${open === item.label ? "is-open" : ""}`}
              onMouseEnter={() => (item.columns ? openNow(item.label) : closeNow())}
              onMouseLeave={() => item.columns && closeSoon()}
            >
              <NavLink
                to={item.to}
                end={item.to === "/"}
                className={({ isActive }) => `nav__link ${isActive ? "is-active" : ""}`}
                aria-haspopup={item.columns ? "true" : undefined}
                aria-expanded={item.columns ? open === item.label : undefined}
                onFocus={() => item.columns && openNow(item.label)}
              >
                {item.label}
                {item.columns && <Icon name="chevron" size={14} stroke={2.2} className="nav__caret" />}
              </NavLink>

              {item.columns && open === item.label && (
                <div className="mega" onMouseEnter={() => openNow(item.label)}>
                  <div className="mega__panel">
                    <div className="mega__cols" style={{ "--n": item.columns.length }}>
                      {item.columns.map((col) => (
                        <div key={col.title} className="mega__col">
                          <p className="mega__title">{col.title}</p>
                          <ul>
                            {col.links.map((l) => (
                              <li key={l.to}>
                                <Link to={l.to} className="mega__link" onClick={closeNow}>
                                  <span className="icontile"><Icon name={l.icon} size={18} /></span>
                                  <span>
                                    <strong>{l.label}</strong>
                                    <small>{l.desc}</small>
                                  </span>
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                    {item.feature && (
                      <Link to={item.feature.to} className="mega__feature" onClick={closeNow}>
                        <span className="eyebrow">{item.feature.eyebrow}</span>
                        <strong>{item.feature.title}</strong>
                        <span>{item.feature.body}</span>
                        <span className="mega__go">Explore <Icon name="arrow-right" size={16} /></span>
                      </Link>
                    )}
                  </div>
                </div>
              )}
            </div>
          ))}
        </nav>

        <div className="nav__cta">
          <Button to="/contact" variant={dark ? "ghost" : "ghost"} size="sm" className="nav__contact">Contact</Button>
          <Button to="/demo" size="sm" arrow>Book a demo</Button>
        </div>

        <button
          type="button"
          className="nav__burger"
          aria-label={drawer ? "Close menu" : "Open menu"}
          aria-expanded={drawer}
          onClick={() => setDrawer((v) => !v)}
        >
          <Icon name={drawer ? "close" : "menu"} size={24} />
        </button>
      </div>

    </header>

    {drawer && (
        <div className="drawer" role="dialog" aria-label="Menu">
          <nav aria-label="Mobile">
            {NAV.map((item) =>
              item.columns ? (
                <details key={item.label} className="drawer__group">
                  <summary>{item.label}<Icon name="chevron" size={18} /></summary>
                  {item.columns.flatMap((c) => c.links).map((l) => (
                    <Link key={l.to} to={l.to} className="drawer__link">{l.label}</Link>
                  ))}
                </details>
              ) : (
                <Link key={item.to} to={item.to} className="drawer__top">{item.label}</Link>
              ),
            )}
            <Link to="/contact" className="drawer__top">Contact</Link>
          </nav>
          <div className="drawer__cta">
            <Button to="/demo" size="lg" arrow>Book a demo</Button>
          </div>
        </div>
      )}
    </>
  );
}
