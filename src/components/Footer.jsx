import { Link } from "react-router-dom";
import Logo from "./Logo.jsx";
import NewsletterForm from "./forms/NewsletterForm.jsx";
import { FOOTER, LEGAL_LINKS, SITE } from "../data/site.js";

export default function Footer() {
  return (
    <footer className="footer on-dark">
      <div className="dots dots--left" />
      <div className="container footer__top">
        <div className="footer__brand">
          <Logo light height={40} />
          <p className="footer__cat">{SITE.category}</p>
          <p className="footer__blurb">
            Bring your people, academics, operations, finance and governance together on one connected platform.
          </p>
          <NewsletterForm />
        </div>
        <div className="footer__cols">
          {FOOTER.map((col) => (
            <div key={col.title}>
              <p className="footer__h">{col.title}</p>
              <ul>
                {col.links.map((l) => (
                  <li key={l.to}><Link to={l.to}>{l.label}</Link></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="container footer__bottom">
        <span>© {SITE.year} {SITE.name}. All rights reserved. An {SITE.parent} product.</span>
        <nav aria-label="Legal">
          {LEGAL_LINKS.map((l) => <Link key={l.label} to={l.to}>{l.label}</Link>)}
        </nav>
      </div>
    </footer>
  );
}
