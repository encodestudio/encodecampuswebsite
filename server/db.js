/* Cloudflare D1 access. Every function is a no-op when no database is bound,
   so the site still works (email-only) before D1 is set up. */

const HOUR = 3600 * 1000;
export const RATE_LIMIT_PER_HOUR = 8;

const iso = (ms) => new Date(ms).toISOString().replace("T", " ").slice(0, 19);

export async function hashIp(ip, salt = "") {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(`${salt}:${ip || "unknown"}`));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("").slice(0, 32);
}

/** Records an attempt and reports whether this IP is over the hourly limit. */
export async function overRateLimit(db, ipHash, now = Date.now()) {
  if (!db) return false;
  await db.prepare("DELETE FROM rate_events WHERE created_at < ?").bind(iso(now - 24 * HOUR)).run();
  const row = await db
    .prepare("SELECT COUNT(*) AS n FROM rate_events WHERE ip_hash = ? AND created_at > ?")
    .bind(ipHash, iso(now - HOUR))
    .first();
  if ((row?.n ?? 0) >= RATE_LIMIT_PER_HOUR) return true;
  await db.prepare("INSERT INTO rate_events (ip_hash, created_at) VALUES (?, ?)").bind(ipHash, iso(now)).run();
  return false;
}

export async function insertDemo(db, d, ipHash) {
  if (!db) return null;
  const r = await db
    .prepare(
      `INSERT INTO demo_requests
       (name, organisation, designation, institution_type, student_strength, city, phone, email,
        current_system, primary_challenge, message, plan_interest, estimated_monthly, source, segment, ip_hash)
       VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`,
    )
    .bind(d.name, d.organisation, d.designation, d.institution_type, d.student_strength, d.city, d.phone, d.email,
      d.current_system, d.primary_challenge, d.message, d.plan_interest, d.estimated_monthly, d.source, d.segment, ipHash)
    .run();
  return r.meta?.last_row_id ?? null;
}

export async function insertContact(db, d, ipHash) {
  if (!db) return null;
  const r = await db
    .prepare("INSERT INTO contact_messages (name, email, phone, organisation, subject, message, ip_hash) VALUES (?,?,?,?,?,?,?)")
    .bind(d.name, d.email, d.phone, d.organisation, d.subject, d.message, ipHash)
    .run();
  return r.meta?.last_row_id ?? null;
}

export async function insertSubscriber(db, d) {
  if (!db) return null;
  await db
    .prepare(
      `INSERT INTO newsletter_subscribers (email) VALUES (?)
       ON CONFLICT(email) DO UPDATE SET is_active = 1`,
    )
    .bind(d.email)
    .run();
  return true;
}

/** Record how email delivery went, so failed notifications can be followed up from D1. */
export async function markEmailStatus(db, table, id, status) {
  if (!db || !id) return;
  if (!["demo_requests", "contact_messages"].includes(table)) return;
  await db.prepare(`UPDATE ${table} SET email_status = ? WHERE id = ?`).bind(status, id).run();
}
