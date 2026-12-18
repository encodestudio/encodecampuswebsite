import { Link } from "react-router-dom";
import { Section } from "../components/ui.jsx";
import { PageHero } from "../components/sections/Common.jsx";

const UPDATED = "18 December 2026";

function LegalPage({ title, lead, children }) {
  return (
    <>
      <PageHero eyebrow="Legal" title={title} lead={lead} />
      <Section tight>
        <div className="article">
          <p className="article__meta">Last updated {UPDATED}</p>
          <div className="prose">{children}</div>
        </div>
      </Section>
    </>
  );
}

export function Privacy() {
  return (
    <LegalPage title="Privacy policy" lead="What this website collects when you contact us, and what we do with it.">
      <h2>Who we are</h2>
      <p>This website is operated by Encode Studio for the Encode Campus product ("we", "us"). It is a marketing website: it does not host institutional or student data.</p>
      <h2>What we collect</h2>
      <p>We collect only what you choose to send us through our forms:</p>
      <ul>
        <li><b>Book a demo</b> — your name, organisation, designation, institution type, student strength, city, phone, email, current system, main challenge and message.</li>
        <li><b>Contact</b> — your name, email, phone, organisation, subject and message.</li>
        <li><b>Newsletter</b> — your email address.</li>
      </ul>
      <p>To protect our forms from abuse we may also process a one-way hash of your IP address and, where enabled, a Cloudflare Turnstile check. We do not store your raw IP address with your submission.</p>
      <h2>How we use it</h2>
      <p>We use your details to respond to your enquiry, schedule demonstrations, send you an acknowledgement, and — for newsletter subscribers — occasional product and leadership updates. We do not sell your data.</p>
      <h2>Who processes it</h2>
      <p>We use Cloudflare to host this website and store form submissions, and an email delivery provider to send notifications and acknowledgements. These providers process data on our behalf.</p>
      <h2>Cookies and analytics</h2>
      <p>This website does not set advertising or tracking cookies. If privacy-friendly, cookieless analytics are enabled, they collect aggregate page-view statistics only.</p>
      <h2>Retention and your choices</h2>
      <p>We keep enquiry details for as long as needed to follow up and for our business records. You can ask us to access, correct or delete your information, or to unsubscribe from the newsletter, by writing to us through the <Link to="/contact">contact form</Link>.</p>
      <h2>Changes</h2>
      <p>We may update this policy and will change the date above when we do.</p>
    </LegalPage>
  );
}

export function Terms() {
  return (
    <LegalPage title="Terms of use" lead="The ground rules for using this website.">
      <h2>About this site</h2>
      <p>This website provides information about Encode Campus. Product descriptions, screens and figures shown here are illustrative and may change as the product evolves.</p>
      <h2>Pricing information</h2>
      <p>Prices shown are indicative, exclude applicable GST, and do not constitute an offer. Final commercial terms are set out in a written agreement between your institution and us.</p>
      <h2>Acceptable use</h2>
      <p>Please don't misuse the website or its forms — for example by submitting unlawful, misleading or automated content, or attempting to disrupt the service.</p>
      <h2>Intellectual property</h2>
      <p>The Encode Campus name, logo, design and content are owned by Encode Studio and may not be reproduced without permission.</p>
      <h2>Liability</h2>
      <p>The website is provided "as is". To the extent permitted by law, we are not liable for losses arising from reliance on information on this website.</p>
      <h2>Contact</h2>
      <p>Questions about these terms? Reach us through the <Link to="/contact">contact form</Link>.</p>
    </LegalPage>
  );
}
