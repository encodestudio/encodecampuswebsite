-- Encode Campus website — D1 schema (replaces the Django/MySQL tables).
-- Apply:  npm run db:migrate:local   |   npm run db:migrate:remote

CREATE TABLE IF NOT EXISTS demo_requests (
  id                INTEGER PRIMARY KEY AUTOINCREMENT,
  created_at        TEXT    NOT NULL DEFAULT (datetime('now')),
  name              TEXT    NOT NULL,
  organisation      TEXT    NOT NULL,
  designation       TEXT,
  institution_type  TEXT    NOT NULL DEFAULT 'school',   -- school | college | coaching | group
  student_strength  INTEGER NOT NULL DEFAULT 0,
  city              TEXT,
  phone             TEXT    NOT NULL,
  email             TEXT    NOT NULL,
  current_system    TEXT,
  primary_challenge TEXT,
  message           TEXT,
  plan_interest     TEXT,
  estimated_monthly REAL,
  source            TEXT,
  segment           TEXT    NOT NULL DEFAULT 'smb',      -- smb | mid_market | high_value
  status            TEXT    NOT NULL DEFAULT 'new',      -- new | contacted | qualified | demo_scheduled | closed
  email_status      TEXT,                                -- sent | partial | failed | unconfigured
  ip_hash           TEXT
);
CREATE INDEX IF NOT EXISTS idx_demo_created ON demo_requests (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_demo_status  ON demo_requests (status);

CREATE TABLE IF NOT EXISTS contact_messages (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  created_at    TEXT NOT NULL DEFAULT (datetime('now')),
  name          TEXT NOT NULL,
  email         TEXT NOT NULL,
  phone         TEXT,
  organisation  TEXT,
  subject       TEXT,
  message       TEXT NOT NULL,
  is_handled    INTEGER NOT NULL DEFAULT 0,
  email_status  TEXT,
  ip_hash       TEXT
);
CREATE INDEX IF NOT EXISTS idx_contact_created ON contact_messages (created_at DESC);

CREATE TABLE IF NOT EXISTS newsletter_subscribers (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  email      TEXT NOT NULL UNIQUE,
  is_active  INTEGER NOT NULL DEFAULT 1
);

-- short-lived, used only for per-IP rate limiting (rows older than 24h are pruned)
CREATE TABLE IF NOT EXISTS rate_events (
  ip_hash    TEXT NOT NULL,
  created_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_rate_ip ON rate_events (ip_hash, created_at);
