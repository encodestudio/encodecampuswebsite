import { useState } from "react";
import Icon from "../Icon.jsx";
import { Honeypot } from "./fields.jsx";
import { isEmail, useFormSubmit } from "../../lib/forms.js";

export default function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [trap, setTrap] = useState("");
  const { status, errors, message, submit } = useFormSubmit("/api/newsletter");

  const onSubmit = (e) => {
    e.preventDefault();
    submit({ email, company_website: trap }, (v) => (isEmail(v.email) ? {} : { email: "Enter a valid email address." }));
  };

  if (status === "done") {
    return <p className="newsletter__done" role="status"><Icon name="tick" size={16} stroke={2.4} /> You're subscribed. Thank you!</p>;
  }

  return (
    <form className="newsletter" onSubmit={onSubmit} noValidate>
      <label htmlFor="nl-email" className="sr-only">Email address</label>
      <div className="newsletter__row">
        <input id="nl-email" type="email" autoComplete="email" placeholder="Your work email" value={email} onChange={(e) => setEmail(e.target.value)} aria-invalid={Boolean(errors.email)} />
        <button type="submit" disabled={status === "sending"} aria-label="Subscribe"><Icon name="arrow-right" size={18} /></button>
      </div>
      <Honeypot value={trap} onChange={(e) => setTrap(e.target.value)} />
      {(errors.email || (status === "error" && message)) && <p className="newsletter__err" role="alert">{errors.email || message}</p>}
      <p className="newsletter__note">Occasional product and leadership notes. Unsubscribe anytime.</p>
    </form>
  );
}
