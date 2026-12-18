import { useCallback, useState } from "react";
import { Link } from "react-router-dom";
import { Field, Honeypot, Turnstile } from "./fields.jsx";
import Icon from "../Icon.jsx";
import { Button } from "../ui.jsx";
import { INSTITUTION_TYPES } from "../../data/site.js";
import { isEmail, useFormSubmit } from "../../lib/forms.js";

const EMPTY = {
  name: "", organisation: "", designation: "", institution_type: "school", student_strength: "",
  city: "", phone: "", email: "", current_system: "", primary_challenge: "", message: "",
};

const validate = (v) => {
  const e = {};
  if (!v.name.trim()) e.name = "Please enter your name.";
  if (!v.organisation.trim()) e.organisation = "Please enter your organisation.";
  if (!v.phone.trim()) e.phone = "Please enter a phone number we can reach you on.";
  if (!v.email.trim()) e.email = "Please enter your email.";
  else if (!isEmail(v.email)) e.email = "That email address doesn't look right.";
  return e;
};

export default function DemoForm({ defaults = {}, extra = {}, source = "website-demo" }) {
  const [form, setForm] = useState({ ...EMPTY, ...defaults });
  const [trap, setTrap] = useState("");
  const [token, setToken] = useState("");
  const { status, errors, message, result, submit } = useFormSubmit("/api/demo");
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));
  const onToken = useCallback((t) => setToken(t), []);

  const onSubmit = (e) => {
    e.preventDefault();
    submit(
      {
        ...form,
        student_strength: Number(form.student_strength) || 0,
        ...extra,
        source,
        company_website: trap,
        turnstile_token: token,
      },
      () => validate(form),
    );
  };

  if (status === "done") {
    return (
      <div className="card formdone" role="status">
        <span className="formdone__icon"><Icon name="tick" size={28} stroke={2.4} /></span>
        <h2>Thanks — we've got your request.</h2>
        <p>
          {result?.acknowledged === false
            ? "We've received your details and an education specialist will be in touch shortly to schedule your walkthrough."
            : "An acknowledgement email is on its way to your inbox. An education specialist will be in touch shortly to schedule your walkthrough."}
        </p>
        <Link to="/" className="text-link"><span>Back to home</span><Icon name="arrow-right" size={16} /></Link>
      </div>
    );
  }

  return (
    <form className="card form" onSubmit={onSubmit} noValidate>
      <div className="form-grid">
        <Field id="d-name" label="Your name" error={errors.name}>
          <input id="d-name" name="name" autoComplete="name" value={form.name} onChange={set("name")} required />
        </Field>
        <Field id="d-org" label="Organisation" error={errors.organisation}>
          <input id="d-org" name="organisation" autoComplete="organization" value={form.organisation} onChange={set("organisation")} required />
        </Field>
        <Field id="d-desig" label="Designation" optional>
          <input id="d-desig" name="designation" autoComplete="organization-title" value={form.designation} onChange={set("designation")} />
        </Field>
        <Field id="d-type" label="Institution type">
          <select id="d-type" name="institution_type" value={form.institution_type} onChange={set("institution_type")}>
            {INSTITUTION_TYPES.map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}
          </select>
        </Field>
        <Field id="d-strength" label="Student / learner strength" optional>
          <input id="d-strength" name="student_strength" type="number" inputMode="numeric" min="0" value={form.student_strength} onChange={set("student_strength")} />
        </Field>
        <Field id="d-city" label="City" optional>
          <input id="d-city" name="city" autoComplete="address-level2" value={form.city} onChange={set("city")} />
        </Field>
        <Field id="d-phone" label="Phone" error={errors.phone}>
          <input id="d-phone" name="phone" type="tel" autoComplete="tel" value={form.phone} onChange={set("phone")} required />
        </Field>
        <Field id="d-email" label="Work email" error={errors.email}>
          <input id="d-email" name="email" type="email" autoComplete="email" value={form.email} onChange={set("email")} required />
        </Field>
        <Field id="d-sys" label="Current system" optional>
          <input id="d-sys" name="current_system" placeholder="Spreadsheets, another ERP…" value={form.current_system} onChange={set("current_system")} />
        </Field>
        <Field id="d-chal" label="Biggest challenge" optional>
          <input id="d-chal" name="primary_challenge" placeholder="Fee collection, reporting…" value={form.primary_challenge} onChange={set("primary_challenge")} />
        </Field>
        <Field id="d-msg" label="Anything else we should know?" optional full>
          <textarea id="d-msg" name="message" value={form.message} onChange={set("message")} />
        </Field>
      </div>
      <Honeypot value={trap} onChange={(e) => setTrap(e.target.value)} />
      <Turnstile onToken={onToken} />
      {status === "error" && <p className="alert alert--error" role="alert">{message}</p>}
      <Button type="submit" size="lg" arrow disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Book my demo"}
      </Button>
      <p className="form-note">By submitting, you agree to be contacted about Encode Campus. See our <Link to="/privacy" className="text-link">privacy policy</Link>.</p>
    </form>
  );
}
