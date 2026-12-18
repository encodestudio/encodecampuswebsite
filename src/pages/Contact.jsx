import { Link } from "react-router-dom";
import { Section } from "../components/ui.jsx";
import Icon from "../components/Icon.jsx";
import ContactForm from "../components/forms/ContactForm.jsx";
import { PageHero } from "../components/sections/Common.jsx";

export default function Contact() {
  return (
    <>
      <PageHero eyebrow="Contact" title="Talk to the Encode Campus team." lead="Questions about the platform, pricing, security or implementation — send us a note and we'll get back to you." />
      <Section tight>
        <div className="formlayout">
          <aside className="formaside">
            <ul className="steps3">
              <li><span className="icontile"><Icon name="message" size={20} /></span><div><b>Tell us what you need</b><p>The more specific, the better the answer.</p></div></li>
              <li><span className="icontile"><Icon name="mail" size={20} /></span><div><b>We acknowledge by email</b><p>You'll get a confirmation straight away.</p></div></li>
              <li><span className="icontile"><Icon name="user" size={20} /></span><div><b>A specialist replies</b><p>Directly from our team — no ticket maze.</p></div></li>
            </ul>
            <p className="muted">Want a guided walkthrough instead? <Link to="/demo" className="text-link"><span>Book a demo</span><Icon name="arrow-right" size={16} /></Link></p>
          </aside>
          <ContactForm />
        </div>
      </Section>
    </>
  );
}
