/* Shared request pipeline for the public form endpoints:
   parse -> honeypot -> validate -> Turnstile -> rate-limit -> store (D1) -> email -> respond. */

import { hashIp, insertContact, insertDemo, insertSubscriber, markEmailStatus, overRateLimit } from "./db.js";
import { contactEmails, demoEmails, mailConfig, newsletterEmails, sendEmail } from "./emails.js";
import { validateContact, validateDemo, validateNewsletter } from "./validate.js";

const MAX_BODY = 20 * 1024;

const json = (status, body, headers = {}) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store", ...headers },
  });

async function verifyTurnstile(env, token, ip, fetchImpl) {
  if (!env.TURNSTILE_SECRET_KEY) return true; // not enforced until configured
  if (!token) return false;
  try {
    const res = await fetchImpl("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      body: new URLSearchParams({ secret: env.TURNSTILE_SECRET_KEY, response: token, ...(ip ? { remoteip: ip } : {}) }),
    });
    const out = await res.json();
    return out.success === true;
  } catch {
    return false;
  }
}

/** What each endpoint does differently. */
export const SPECS = {
  demo: {
    validate: validateDemo,
    store: (db, d, ip) => insertDemo(db, d, ip),
    table: "demo_requests",
    emails: demoEmails,
    rateLimited: true,
  },
  contact: {
    validate: validateContact,
    store: (db, d, ip) => insertContact(db, d, ip),
    table: "contact_messages",
    emails: contactEmails,
    rateLimited: true,
  },
  newsletter: {
    validate: validateNewsletter,
    store: (db, d) => insertSubscriber(db, d),
    table: null,
    emails: newsletterEmails,
    rateLimited: true,
    // newsletter is only emailed to the owner when there is no database to hold it
    notifyOnlyWithoutDb: true,
  },
};

export async function handleSubmission({ request, env }, spec, fetchImpl = fetch) {
  const ct = request.headers.get("Content-Type") || "";
  if (!ct.includes("application/json")) return json(415, { message: "Unsupported content type." });

  let raw;
  try {
    raw = await request.text();
  } catch {
    return json(400, { message: "Could not read the request." });
  }
  if (raw.length > MAX_BODY) return json(413, { message: "That submission is too large." });

  let body;
  try {
    body = JSON.parse(raw);
    if (!body || typeof body !== "object" || Array.isArray(body)) throw new Error("not an object");
  } catch {
    return json(400, { message: "That submission wasn't valid." });
  }

  // Honeypot: real users never fill this. Pretend success so bots learn nothing.
  if (typeof body.company_website === "string" && body.company_website.trim() !== "") {
    return json(201, { ok: true });
  }

  const v = spec.validate(body);
  if (!v.ok) return json(400, { errors: v.errors, message: "Please check the highlighted fields." });
  const data = v.data;

  const ip = request.headers.get("CF-Connecting-IP") || "";
  if (!(await verifyTurnstile(env, body.turnstile_token, ip, fetchImpl))) {
    return json(400, { message: "We couldn't verify you're human. Please refresh and try again." });
  }

  const db = env.DB || null;
  const ipHash = await hashIp(ip, env.IP_HASH_SALT || "");
  try {
    if (spec.rateLimited && (await overRateLimit(db, ipHash))) {
      return json(429, { message: "Too many requests. Please try again later." });
    }
  } catch (err) {
    console.error("rate-limit check failed", String(err?.message || err));
  }

  // 1) persist first so a lead is never lost to an email outage
  let id = null;
  let stored = false;
  try {
    const r = await spec.store(db, data, ipHash);
    stored = Boolean(db) && r !== undefined;
    id = typeof r === "number" ? r : null;
  } catch (err) {
    console.error("D1 write failed", String(err?.message || err));
  }

  // 2) emails
  const cfg = mailConfig(env);
  let internalOk = false;
  let ackOk = null;
  if (!cfg) {
    console.error("CONTACT_FORM_TO is not configured; no notification email was sent");
  } else if (!(spec.notifyOnlyWithoutDb && stored)) {
    const mails = spec.emails(data, cfg);
    const [internal, ack] = await Promise.all([
      sendEmail(env, mails.internal, fetchImpl),
      mails.ack ? sendEmail(env, mails.ack, fetchImpl) : Promise.resolve(null),
    ]);
    internalOk = internal.ok;
    ackOk = ack ? ack.ok : null;
    if (!internal.ok) console.error("internal email failed:", internal.error);
    if (ack && !ack.ok) console.error("acknowledgement email failed:", ack.error);
  } else {
    internalOk = true; // stored, no notification needed
  }

  if (spec.table) {
    const status = !cfg ? "unconfigured" : internalOk && ackOk !== false ? "sent" : internalOk || ackOk ? "partial" : "failed";
    try { await markEmailStatus(db, spec.table, id, status); } catch { /* non-fatal */ }
  }

  // 3) respond — success if we kept the lead (D1) or reached the team (email)
  if (!stored && !internalOk) {
    return json(502, { message: "We couldn't send that right now. Please try again in a moment." });
  }
  return json(201, { ok: true, acknowledged: ackOk });
}

export const methodNotAllowed = () => json(405, { message: "Method not allowed." }, { Allow: "POST" });
