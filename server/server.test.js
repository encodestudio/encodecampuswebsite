import test from "node:test";
import assert from "node:assert/strict";

import { clean, isEmail, oneLine, segmentFor, validateContact, validateDemo, validateNewsletter } from "./validate.js";
import { contactEmails, demoEmails, mailConfig, sendEmail } from "./emails.js";
import { SPECS, handleSubmission } from "./handler.js";

/* ---------------------------------------------------------------- validation */
test("clean strips control characters, trims and caps length", () => {
  assert.equal(clean("  hi\u0000 there  ", 50), "hi there");
  assert.equal(clean("abcdef", 3), "abc");
  assert.equal(clean(null), "");
  assert.equal(clean({ toString: () => "x" }), "x");
});

test("oneLine collapses newlines (header-injection guard)", () => {
  assert.equal(oneLine("Subject\r\nBcc: evil@x.com"), "Subject Bcc: evil@x.com");
});

test("isEmail accepts normal addresses and rejects junk", () => {
  assert.ok(isEmail("a@b.co"));
  assert.ok(isEmail("first.last+tag@school.edu.in"));
  for (const bad of ["", "a@b", "a b@c.com", "a@@b.com", "<x>@y.com", "a@b.c", "x@y.com,z@y.com"]) assert.equal(isEmail(bad), false, bad);
});

test("segmentFor follows the blueprint rules", () => {
  assert.equal(segmentFor("school", 3000), "high_value");
  assert.equal(segmentFor("group", 10), "high_value");
  assert.equal(segmentFor("school", 900), "mid_market");
  assert.equal(segmentFor("coaching", 120), "smb");
});

const goodDemo = { name: "A Principal", organisation: "Test School", phone: "+91 99999 99999", email: "Principal@Example.com", student_strength: "3000", institution_type: "school" };

test("validateDemo normalises a good submission", () => {
  const r = validateDemo(goodDemo);
  assert.equal(r.ok, true);
  assert.equal(r.data.email, "principal@example.com");
  assert.equal(r.data.student_strength, 3000);
  assert.equal(r.data.segment, "high_value");
});

test("validateDemo reports every missing required field", () => {
  const r = validateDemo({});
  assert.equal(r.ok, false);
  assert.deepEqual(Object.keys(r.errors).sort(), ["email", "name", "organisation", "phone"]);
});

test("validateDemo rejects absurd strength and unknown enums fall back safely", () => {
  assert.equal(validateDemo({ ...goodDemo, student_strength: "99999999" }).ok, false);
  const r = validateDemo({ ...goodDemo, institution_type: "alien", plan_interest: "free" });
  assert.equal(r.data.institution_type, "school");
  assert.equal(r.data.plan_interest, "");
});

test("validateContact + validateNewsletter", () => {
  assert.equal(validateContact({ name: "x", email: "x@y.com", message: "hi" }).ok, true);
  assert.equal(validateContact({ name: "x", email: "x@y.com" }).errors.message !== undefined, true);
  assert.equal(validateNewsletter({ email: "bad" }).ok, false);
  assert.equal(validateNewsletter({ email: " A@B.com " }).data.email, "a@b.com");
});

/* -------------------------------------------------------------------- emails */
const env = { CONTACT_FORM_TO: "owner@example.com", CONTACT_FORM_CC: "cc1@example.com, cc2@example.com", CUSTOMER_ACK_FROM: "owner@example.com" };

test("mailConfig needs a notification address", () => {
  assert.equal(mailConfig({}), null);
  const cfg = mailConfig(env);
  assert.deepEqual(cfg.to, ["owner@example.com"]);
  assert.deepEqual(cfg.cc, ["cc1@example.com", "cc2@example.com"]);
});

test("demo emails keep the original wording and reply-to routing", () => {
  const d = validateDemo(goodDemo).data;
  const { internal, ack } = demoEmails(d, mailConfig(env));
  assert.equal(internal.subject, "Encode Campus demo request: Test School");
  assert.deepEqual(internal.replyTo, ["principal@example.com"]);
  assert.match(internal.text, /Segment: High value/);
  assert.match(internal.text, /Institution type: School/);
  assert.equal(ack.subject, "We received your Encode Campus demo request");
  assert.deepEqual(ack.to, ["principal@example.com"]);
  assert.match(ack.text, /Thanks for requesting a walkthrough of Encode Campus\./);
  assert.match(ack.text, /Regards,\nShivam\nEncode Studio/);
});

test("contact emails use the default subject when none is given", () => {
  const d = validateContact({ name: "A", email: "a@b.com", message: "hello" }).data;
  const { internal, ack } = contactEmails(d, mailConfig(env));
  assert.equal(internal.subject, "Encode Campus contact: Website contact form query");
  assert.equal(ack.subject, "We received your Encode Campus message");
});

test("subject cannot be hijacked with newlines", () => {
  const d = validateDemo({ ...goodDemo, organisation: "Evil\r\nBcc: x@y.com" }).data;
  assert.doesNotMatch(demoEmails(d, mailConfig(env)).internal.subject, /[\r\n]/);
});

test("sendEmail: dry run, missing key, success and API failure", async () => {
  const mail = { from: "a@b.com", to: ["c@d.com"], cc: [], replyTo: ["e@f.com"], subject: "s", text: "t" };
  assert.deepEqual(await sendEmail({ EMAIL_DRY_RUN: "true" }, mail), { ok: true, skipped: true });
  assert.equal((await sendEmail({}, mail)).ok, false);

  let sent;
  const ok = await sendEmail({ RESEND_API_KEY: "k" }, mail, async (url, init) => { sent = { url, init }; return { ok: true }; });
  assert.equal(ok.ok, true);
  assert.equal(sent.url, "https://api.resend.com/emails");
  assert.equal(sent.init.headers.Authorization, "Bearer k");
  assert.deepEqual(JSON.parse(sent.init.body).reply_to, ["e@f.com"]);

  const bad = await sendEmail({ RESEND_API_KEY: "k" }, mail, async () => ({ ok: false, status: 403 }));
  assert.equal(bad.ok, false);
  const boom = await sendEmail({ RESEND_API_KEY: "k" }, mail, async () => { throw new Error("network"); });
  assert.equal(boom.ok, false);
});

/* ------------------------------------------------------------------- handler */
function fakeDb({ rateCount = 0, failInsert = false } = {}) {
  const log = [];
  let nextId = 0;
  return {
    log,
    prepare(sql) {
      const stmt = { sql, args: [] };
      return {
        bind(...a) { stmt.args = a; return this; },
        async run() { log.push(stmt); if (failInsert && /INSERT INTO (demo|contact)/.test(sql)) throw new Error("d1 down"); return { meta: { last_row_id: /INSERT INTO (demo_requests|contact_messages)/.test(sql) ? ++nextId : 0 } }; },
        async first() { log.push(stmt); return { n: rateCount }; },
      };
    },
  };
}

const req = (body, headers = {}) =>
  new Request("https://x.test/api/demo", { method: "POST", headers: { "Content-Type": "application/json", "CF-Connecting-IP": "203.0.113.7", ...headers }, body: typeof body === "string" ? body : JSON.stringify(body) });

const baseEnv = { ...env, EMAIL_DRY_RUN: "true" };
const run = (request, e = baseEnv, spec = SPECS.demo, fetchImpl) => handleSubmission({ request, env: e }, spec, fetchImpl);

test("happy path: stores the lead, emails, returns 201", async () => {
  const DB = fakeDb();
  const res = await run(req(goodDemo), { ...baseEnv, DB });
  assert.equal(res.status, 201);
  const body = await res.json();
  assert.equal(body.ok, true);
  assert.equal(body.acknowledged, true);
  assert.ok(DB.log.some((s) => /INSERT INTO demo_requests/.test(s.sql)));
  const upd = DB.log.find((s) => /UPDATE demo_requests SET email_status/.test(s.sql));
  assert.deepEqual(upd.args, ["sent", 1]);
});

test("honeypot silently succeeds without storing or emailing", async () => {
  const DB = fakeDb();
  const res = await run(req({ ...goodDemo, company_website: "http://spam" }), { ...baseEnv, DB });
  assert.equal(res.status, 201);
  assert.equal(DB.log.length, 0);
});

test("validation errors are 400 with field errors", async () => {
  const res = await run(req({ name: "x" }));
  assert.equal(res.status, 400);
  const body = await res.json();
  assert.ok(body.errors.email && body.errors.phone && body.errors.organisation);
});

test("rejects wrong content type, bad JSON and oversized bodies", async () => {
  assert.equal((await run(req(goodDemo, { "Content-Type": "text/plain" }))).status, 415);
  assert.equal((await run(req("{nope"))).status, 400);
  assert.equal((await run(req("[]"))).status, 400);
  assert.equal((await run(req({ ...goodDemo, message: "x".repeat(30000) }))).status, 413);
});

test("per-IP rate limit returns 429", async () => {
  const res = await run(req(goodDemo), { ...baseEnv, DB: fakeDb({ rateCount: 8 }) });
  assert.equal(res.status, 429);
});

test("D1 write failure still succeeds when the team is notified by email", async () => {
  const res = await run(req(goodDemo), { ...baseEnv, DB: fakeDb({ failInsert: true }) });
  assert.equal(res.status, 201);
});

test("no DB and email failure -> 502 so the visitor can retry", async () => {
  const res = await run(req(goodDemo), { ...env, RESEND_API_KEY: "k" }, SPECS.demo, async () => ({ ok: false, status: 500 }));
  assert.equal(res.status, 502);
});

test("DB stored but email failing still returns 201 and flags email_status", async () => {
  const DB = fakeDb();
  const res = await run(req(goodDemo), { ...env, RESEND_API_KEY: "k", DB }, SPECS.demo, async () => ({ ok: false, status: 500 }));
  assert.equal(res.status, 201);
  const upd = DB.log.find((s) => /UPDATE demo_requests SET email_status/.test(s.sql));
  assert.equal(upd.args[0], "failed");
});

test("ack failure is reported so the UI doesn't promise an email", async () => {
  let n = 0;
  const res = await run(req(goodDemo), { ...env, RESEND_API_KEY: "k" }, SPECS.demo, async () => (++n === 1 ? { ok: true } : { ok: false, status: 422 }));
  assert.equal(res.status, 201);
  assert.equal((await res.json()).acknowledged, false);
});

test("Turnstile is enforced once a secret is configured", async () => {
  const withKey = { ...baseEnv, TURNSTILE_SECRET_KEY: "s" };
  assert.equal((await run(req(goodDemo), withKey)).status, 400); // no token
  const pass = await run(req({ ...goodDemo, turnstile_token: "t" }), withKey, SPECS.demo, async () => ({ json: async () => ({ success: true }) }));
  assert.equal(pass.status, 201);
  const fail = await run(req({ ...goodDemo, turnstile_token: "t" }), withKey, SPECS.demo, async () => ({ json: async () => ({ success: false }) }));
  assert.equal(fail.status, 400);
});

test("newsletter: stored subscribers are not re-emailed; without DB the owner is notified", async () => {
  const sends = [];
  const spy = async (u, i) => { sends.push(JSON.parse(i.body)); return { ok: true }; };
  const withKey = { ...env, RESEND_API_KEY: "k" };
  let res = await run(req({ email: "a@b.com" }), { ...withKey, DB: fakeDb() }, SPECS.newsletter, spy);
  assert.equal(res.status, 201); assert.equal(sends.length, 0);
  res = await run(req({ email: "a@b.com" }), withKey, SPECS.newsletter, spy);
  assert.equal(res.status, 201); assert.equal(sends.length, 1);
  assert.match(sends[0].text, /a@b\.com/);
});

test("missing CONTACT_FORM_TO: lead is still kept in D1", async () => {
  const res = await run(req(goodDemo), { EMAIL_DRY_RUN: "true", DB: fakeDb() });
  assert.equal(res.status, 201);
});
