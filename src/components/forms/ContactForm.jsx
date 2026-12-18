import { useCallback, useState } from "react";
import { Link } from "react-router-dom";
import { Field, Honeypot, Turnstile } from "./fields.jsx";
import Icon from "../Icon.jsx";
import { Button } from "../ui.jsx";
import { isEmail, useFormSubmit } from "../../lib/forms.js";

const EMPTY = { name: "", email: "", phone: "", organisation: "", subject: "", message: "" };

const validate = (v) => {
  const e = {};
  if (!v.name.trim()) e.name = "Please enter your name.";
  if (!v.email.trim()) e.email = "Please enter your email.";
  else if (!isEmail(v.email)) e.email = "That email address doesn't look right.";
  if (!v.message.trim()) e.message = "Please tell us how we can help.";
  return e;
};

export default function ContactForm() {
  const [form, setForm] = useState(EMPTY);
  const [trap, setTrap] = useState("");
  const [token, setToken] = useState("");
  const { status, errors, message, result, submit } = useFormSubmit("/api/contact");
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));
  const onToken = useCallback((t) => setToken(t), []);

  const onSubmit = (e) => {
    e.preventDefault();
    submit({ ...form, company_website: trap, turnstile_token: token }, () => validate(form));
  };

  if (status === "done") {
    return (
      <div className="card formdone" role="status">
        <span className="formdone__icon"><Icon name="tick" size={28} stroke={2.4} /></span>
        <h2>Message sent.</h2>
        <p>
          {result?.acknowledged === false
            ? "We've received your message and will reply shortly."
            : "We've received your message and sent an acknowledgement to your inbox. We'll reply shortly."}
        </p>
        <Link to="/" className="text-link"><span>Back to home</span><Icon name="arrow-right" size={16} /></Link>
      </div>
    );
  }

  return (
    <form className="card form" onSubmit={onSubmit} noValidate>
      <div className="form-grid">
        <Field id="c-name" label="Your name" error={errors.name}>
          <input id="c-name" name="name" autoComplete="name" value={form.name} onChange={set("name")} required />
        </Field>
        <Field id="c-email" label="Email" error={errors.email}>
          <input id="c-email" name="email" type="email" autoComplete="email" value={form.email} onChange={set("email")} required />
        </Field>
        <Field id="c-phone" label="Phone" optional>
          <input id="c-phone" name="phone" type="tel" autoComplete="tel" value={form.phone} onChange={set("phone")} />
        </Field>
        <Field id="c-org" label="Organisation" optional>
          <input id="c-org" name="organisation" autoComplete="organization" value={form.organisation} onChange={set("organisation")} />
        </Field>
        <Field id="c-subject" label="Subject" optional full>
          <input id="c-subject" name="subject" value={form.subject} onChange={set("subject")} />
        </Field>
        <Field id="c-msg" label="How can we help?" error={errors.message} full>
          <textarea id="c-msg" name="message" rows={5} value={form.message} onChange={set("message")} required />
        </Field>
      </div>
      <Honeypot value={trap} onChange={(e) => setTrap(e.target.value)} />
      <Turnstile onToken={onToken} />
      {status === "error" && <p className="alert alert--error" role="alert">{message}</p>}
      <Button type="submit" size="lg" arrow disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Send message"}
      </Button>
      <p className="form-note">We use your details only to reply. See our <Link to="/privacy" className="text-link">privacy policy</Link>.</p>
    </form>
  );
}
