import { Button } from "../ui.jsx";
import Icon from "../Icon.jsx";
import { DashboardMock, MockWindow, ParentApp, Phone } from "../mocks/index.jsx";
import { Gauge } from "../charts.jsx";
import { SITE } from "../../data/site.js";

/** Home hero — dark, dot-matrix texture, layered product composition. */
export default function Hero() {
  return (
    <section className="hero section--dark">
      <div className="dots" />
      <div className="container hero__grid">
        <div className="hero__copy">
          <span className="hero__pill rise">
            <i aria-hidden="true" />
            {SITE.category}
          </span>
          <h1 className="hero__h1 rise" style={{ "--d": "80ms" }}>
            The Operating System for <span className="hl">Modern Education.</span>
          </h1>
          <p className="hero__lead rise" style={{ "--d": "160ms" }}>{SITE.supporting}</p>
          <div className="hero__cta rise" style={{ "--d": "240ms" }}>
            <Button to="/demo" size="lg" arrow>Book a demo</Button>
            <Button to="/platform" size="lg" variant="outline-light">Explore the platform</Button>
          </div>
          <ul className="hero__facts rise" style={{ "--d": "320ms" }}>
            <li><Icon name="tick" size={16} stroke={2.4} />16 connected modules</li>
            <li><Icon name="tick" size={16} stroke={2.4} />One student record</li>
            <li><Icon name="tick" size={16} stroke={2.4} />Unlimited staff &amp; parent access</li>
          </ul>
        </div>

        <div className="hero__stage" aria-label="Encode Campus product preview">
          <div className="hero__win rise" style={{ "--d": "180ms" }}>
            <MockWindow title="Encode Campus · Overview">
              <DashboardMock compact />
            </MockWindow>
          </div>
          <div className="hero__phone rise" style={{ "--d": "380ms" }}>
            <Phone><ParentApp /></Phone>
          </div>
          <div className="hero__float hero__toast rise" style={{ "--d": "560ms" }}>
            <span className="icontile icontile--navy"><Icon name="bell" size={18} /></span>
            <div>
              <strong>Attendance below threshold</strong>
              <span>Parents of 6 students notified</span>
            </div>
            <span className="status status--ok status--live"><i /></span>
          </div>
          <div className="hero__float hero__health rise" style={{ "--d": "700ms" }}>
            <Gauge value={94} size={64} stroke={12} color="var(--blue)" track="var(--line)" className="gauge--light" />
            <div>
              <strong>Institution health</strong>
              <span>Healthy · 3 alerts</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
