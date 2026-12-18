/* Email composition + delivery.
   Wording matches the original Django implementation exactly. Delivery uses the
   Resend HTTP API (works from Cloudflare Workers, no SMTP). */

import { oneLine } from "./validate.js";

const list = (v) => String(v || "").split(",").map((s) => s.trim()).filter(Boolean);
const dash = (v) => (v === "" || v === null || v === undefined || v === 0 ? "-" : String(v));

const TYPE_LABEL = {
  school: "School",
  college: "College & University",
  coaching: "Coaching Centre",
  group: "Education Group / Multi-Campus",
};
const SEGMENT_LABEL = { smb: "SMB", mid_market: "Mid-market", high_value: "High value" };

/** Resolve addresses from environment. Returns null when the notification address isn't configured. */
export function mailConfig(env) {
  const to = list(env.CONTACT_FORM_TO);
  if (!to.length) return null;
  return {
    to,
    cc: list(env.CONTACT_FORM_CC),
    from: env.DEFAULT_FROM_EMAIL || "Encode Campus <web@encodecampus.encodestudio.in>",
    ackFrom: env.CUSTOMER_ACK_FROM || to[0],
  };
}

/* ------------------------------------------------------------------ builders */
export function demoEmails(d, cfg) {
  const body = [
    "New Encode Campus demo request",
    "",
    `Name: ${d.name}`,
    `Organisation: ${d.organisation}`,
    `Designation: ${dash(d.designation)}`,
    `Institution type: ${TYPE_LABEL[d.institution_type] || d.institution_type}`,
    `Student / learner strength: ${dash(d.student_strength)}`,
    `City: ${dash(d.city)}`,
    `Phone: ${d.phone}`,
    `Email: ${d.email}`,
    `Current system: ${dash(d.current_system)}`,
    `Primary challenge: ${dash(d.primary_challenge)}`,
    `Plan interest: ${dash(d.plan_interest)}`,
    `Estimated monthly: ${dash(d.estimated_monthly)}`,
    `Source: ${d.source}`,
    `Segment: ${SEGMENT_LABEL[d.segment] || d.segment}`,
    "",
    "Message:",
    d.message || "-",
  ].join("\n");

  return {
    internal: {
      from: cfg.from, to: cfg.to, cc: cfg.cc, replyTo: [d.email],
      subject: `Encode Campus demo request: ${oneLine(d.organisation, 120)}`,
      text: body,
    },
    ack: {
      from: cfg.ackFrom, to: [d.email], replyTo: cfg.to,
      subject: "We received your Encode Campus demo request",
      text: [
        `Hi ${oneLine(d.name, 80)},`,
        "",
        "Thanks for requesting a walkthrough of Encode Campus.",
        "We have received your details and will get back to you shortly to schedule the demo.",
        "",
        `Organisation: ${d.organisation}`,
        `Phone: ${d.phone}`,
        "",
        "Regards,",
        "Shivam",
        "Encode Studio",
      ].join("\n"),
    },
  };
}

export function contactEmails(d, cfg) {
  const subject = d.subject || "Website contact form query";
  return {
    internal: {
      from: cfg.from, to: cfg.to, cc: cfg.cc, replyTo: [d.email],
      subject: `Encode Campus contact: ${subject}`,
      text: [
        "New Encode Campus contact form query",
        "",
        `Name: ${d.name}`,
        `Email: ${d.email}`,
        `Phone: ${dash(d.phone)}`,
        `Organisation: ${dash(d.organisation)}`,
        `Subject: ${dash(d.subject)}`,
        "",
        "Message:",
        d.message,
      ].join("\n"),
    },
    ack: {
      from: cfg.ackFrom, to: [d.email], replyTo: cfg.to,
      subject: "We received your Encode Campus message",
      text: [
        `Hi ${oneLine(d.name, 80)},`,
        "",
        "Thanks for contacting Encode Campus.",
        "We have received your message and will reply shortly.",
        "",
        "Regards,",
        "Shivam",
        "Encode Studio",
      ].join("\n"),
    },
  };
}

export function newsletterEmails(d, cfg) {
  return {
    internal: {
      from: cfg.from, to: cfg.to, cc: [], replyTo: [d.email],
      subject: "Encode Campus newsletter subscriber",
      text: `New newsletter subscriber: ${d.email}`,
    },
    ack: null,
  };
}

/* ------------------------------------------------------------------ delivery */
/**
 * Send one message. Resolves { ok, skipped?, error? } — never throws.
 * EMAIL_DRY_RUN=true logs instead of sending (local development).
 */
export async function sendEmail(env, mail, fetchImpl = fetch) {
  if (String(env.EMAIL_DRY_RUN).toLowerCase() === "true") {
    console.log(`[email:dry-run] to=${mail.to.join(",")} subject="${mail.subject}"`);
    return { ok: true, skipped: true };
  }
  if (!env.RESEND_API_KEY) return { ok: false, error: "RESEND_API_KEY is not configured" };
  try {
    const res = await fetchImpl("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: mail.from,
        to: mail.to,
        ...(mail.cc?.length ? { cc: mail.cc } : {}),
        ...(mail.replyTo?.length ? { reply_to: mail.replyTo } : {}),
        subject: mail.subject,
        text: mail.text,
      }),
    });
    if (!res.ok) return { ok: false, error: `Resend responded ${res.status}` };
    return { ok: true };
  } catch (err) {
    return { ok: false, error: String(err?.message || err) };
  }
}
