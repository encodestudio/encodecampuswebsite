/* Pure, dependency-free validation for the public forms.
   Runs inside Cloudflare Pages Functions and under `node --test`. */

const EMAIL_RE = /^[^\s@<>()[\]\\,;:"]+@[^\s@<>()[\]\\,;:"]+\.[A-Za-z]{2,}$/;
const CONTROL_RE = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g;

export const INSTITUTION_TYPES = ["school", "college", "coaching", "group"];
export const PLANS = ["core", "professional", "enterprise"];

/** Trim, strip control characters, cap length. Never returns non-strings. */
export function clean(value, max = 200) {
  if (value === null || value === undefined) return "";
  return String(value).replace(CONTROL_RE, "").trim().slice(0, max);
}

/** Single-line variant for anything that ends up in an email subject/header. */
export const oneLine = (value, max = 200) =>
  clean(value, max * 2).replace(/[\r\n\u2028\u2029]+/g, " ").replace(/\s+/g, " ").slice(0, max);

export const isEmail = (v) => typeof v === "string" && v.length <= 254 && EMAIL_RE.test(v);

/** Lead priority for the sales team (blueprint §12.5). */
export function segmentFor(institutionType, strength) {
  if (institutionType === "group" || strength >= 2500) return "high_value";
  if (strength >= 500) return "mid_market";
  return "smb";
}

function result(errors, data) {
  return Object.keys(errors).length ? { ok: false, errors } : { ok: true, data };
}

export function validateDemo(body = {}) {
  const errors = {};
  const d = {
    name: clean(body.name, 120),
    organisation: clean(body.organisation, 160),
    designation: clean(body.designation, 120),
    institution_type: INSTITUTION_TYPES.includes(body.institution_type) ? body.institution_type : "school",
    student_strength: 0,
    city: clean(body.city, 120),
    phone: clean(body.phone, 32),
    email: clean(body.email, 254).toLowerCase(),
    current_system: clean(body.current_system, 160),
    primary_challenge: clean(body.primary_challenge, 200),
    message: clean(body.message, 4000),
    plan_interest: PLANS.includes(body.plan_interest) ? body.plan_interest : "",
    estimated_monthly: null,
    source: oneLine(body.source || "website", 80),
  };

  const strength = Number(body.student_strength);
  if (body.student_strength !== undefined && body.student_strength !== "" && (!Number.isFinite(strength) || strength < 0 || strength > 5_000_000)) {
    errors.student_strength = "Please enter a realistic number of students.";
  } else if (Number.isFinite(strength)) d.student_strength = Math.floor(strength);

  const est = Number(body.estimated_monthly);
  if (Number.isFinite(est) && est > 0 && est < 1e9) d.estimated_monthly = Math.round(est);

  if (!d.name) errors.name = "Please enter your name.";
  if (!d.organisation) errors.organisation = "Please enter your organisation.";
  if (!d.phone) errors.phone = "Please enter a phone number.";
  if (!d.email) errors.email = "Please enter your email.";
  else if (!isEmail(d.email)) errors.email = "That email address doesn't look right.";

  d.segment = segmentFor(d.institution_type, d.student_strength);
  return result(errors, d);
}

export function validateContact(body = {}) {
  const errors = {};
  const d = {
    name: clean(body.name, 120),
    email: clean(body.email, 254).toLowerCase(),
    phone: clean(body.phone, 32),
    organisation: clean(body.organisation, 160),
    subject: oneLine(body.subject, 160),
    message: clean(body.message, 4000),
  };
  if (!d.name) errors.name = "Please enter your name.";
  if (!d.email) errors.email = "Please enter your email.";
  else if (!isEmail(d.email)) errors.email = "That email address doesn't look right.";
  if (!d.message) errors.message = "Please tell us how we can help.";
  return result(errors, d);
}

export function validateNewsletter(body = {}) {
  const email = clean(body.email, 254).toLowerCase();
  if (!email) return result({ email: "Please enter your email." });
  if (!isEmail(email)) return result({ email: "That email address doesn't look right." });
  return result({}, { email });
}
