const http = require("http");
const fs = require("fs");
const path = require("path");
const { DatabaseSync } = require("node:sqlite");

const root = path.resolve(__dirname, "dist");
const dataDir = path.resolve(__dirname, "data");
const databaseDir = path.join(dataDir, "database");
const uploadDir = path.join(dataDir, "uploads");
const port = 5173;
fs.mkdirSync(databaseDir, { recursive: true });
fs.mkdirSync(uploadDir, { recursive: true });

const db = new DatabaseSync(path.join(databaseDir, "digititan.db"));
db.exec("PRAGMA foreign_keys = ON");

function tableColumns(table) {
  const exists = db.prepare("SELECT name FROM sqlite_master WHERE type = 'table' AND name = ?").get(table);
  if (!exists) return [];
  return db.prepare("PRAGMA table_info(" + table + ")").all().map((column) => column.name);
}

const legacy = tableColumns("users").includes("platforms");
const legacyRows = legacy ? db.prepare("SELECT * FROM users").all() : [];
if (legacy) db.exec("ALTER TABLE users RENAME TO users_legacy");

db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE COLLATE NOCASE,
    unsubscribed INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL
  );
  CREATE TABLE IF NOT EXISTS platforms (
    id TEXT PRIMARY KEY,
    label TEXT NOT NULL
  );
  CREATE TABLE IF NOT EXISTS audiences (
    id TEXT PRIMARY KEY,
    label TEXT NOT NULL
  );
  CREATE TABLE IF NOT EXISTS user_platforms (
    user_id TEXT NOT NULL,
    platform_id TEXT NOT NULL,
    PRIMARY KEY (user_id, platform_id),
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (platform_id) REFERENCES platforms(id)
  );
  CREATE TABLE IF NOT EXISTS user_audiences (
    user_id TEXT NOT NULL,
    audience_id TEXT NOT NULL,
    PRIMARY KEY (user_id, audience_id),
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (audience_id) REFERENCES audiences(id)
  );
`);

const insertPlatform = db.prepare("INSERT OR IGNORE INTO platforms (id, label) VALUES (?, ?)");
const insertAudience = db.prepare("INSERT OR IGNORE INTO audiences (id, label) VALUES (?, ?)");
for (const [id, label] of [["website", "Website"], ["training", "Training"], ["store", "Online Store"]]) insertPlatform.run(id, label);
for (const [id, label] of [["learner", "Learners"], ["client", "Clients"], ["subscriber", "Subscribers"]]) insertAudience.run(id, label);

const listUsers = db.prepare("SELECT * FROM users ORDER BY created_at DESC, name COLLATE NOCASE");
const findByEmail = db.prepare("SELECT * FROM users WHERE email = ? COLLATE NOCASE");
const findById = db.prepare("SELECT * FROM users WHERE id = ?");
const platformIds = db.prepare("SELECT platform_id FROM user_platforms WHERE user_id = ? ORDER BY platform_id");
const audienceIds = db.prepare("SELECT audience_id FROM user_audiences WHERE user_id = ? ORDER BY audience_id");
const insertUser = db.prepare(`
  INSERT INTO users (id, name, email, unsubscribed, created_at, updated_at)
  VALUES (?, ?, ?, ?, ?, ?)
`);
const updateUser = db.prepare("UPDATE users SET name = ?, unsubscribed = ?, updated_at = ? WHERE id = ?");
const clearPlatforms = db.prepare("DELETE FROM user_platforms WHERE user_id = ?");
const clearAudiences = db.prepare("DELETE FROM user_audiences WHERE user_id = ?");
const addPlatform = db.prepare("INSERT INTO user_platforms (user_id, platform_id) VALUES (?, ?)");
const addAudience = db.prepare("INSERT INTO user_audiences (user_id, audience_id) VALUES (?, ?)");

function replaceLinks(userId, platforms, audiences) {
  clearPlatforms.run(userId);
  clearAudiences.run(userId);
  for (const platformId of platforms) addPlatform.run(userId, platformId);
  for (const audienceId of audiences) addAudience.run(userId, audienceId);
}

function saveUser(id, name, email, unsubscribed, platforms, audiences, createdAt, updatedAt) {
  insertUser.run(id, name, email, unsubscribed, createdAt, updatedAt);
  replaceLinks(id, platforms, audiences);
}

for (const row of legacyRows) {
  saveUser(row.id, row.name, row.email, row.unsubscribed, JSON.parse(row.platforms), JSON.parse(row.audiences), row.created_at, row.updated_at);
}
if (legacy) db.exec("DROP TABLE users_legacy");

const seeds = [
  ["c1", "Amahle Dlamini", "amahle@example.com", ["website"], ["subscriber"], 0],
  ["c2", "Thabo Nkosi", "thabo@example.com", ["training"], ["learner"], 0],
  ["c3", "Lerato Mokoena", "lerato@example.com", ["store"], ["client"], 0],
  ["c4", "Sipho Khumalo", "sipho@example.com", ["website", "training"], ["subscriber", "learner"], 0],
  ["c5", "Nomsa Pillay", "nomsa@example.com", ["store", "website"], ["client", "subscriber"], 0],
  ["c6", "Johan Venter", "johan@example.com", ["training", "store"], ["learner", "client"], 0],
  ["c7", "Zanele Mthembu", "zanele@example.com", ["website", "training", "store"], ["subscriber", "learner", "client"], 0],
  ["c8", "Peter Naidoo", "peter@example.com", ["training"], ["learner"], 1],
  ["c9", "Fatima Essop", "fatima@example.com", ["store"], ["client"], 1],
  ["c10", "Karabo Molefe", "karabo@example.com", ["website"], ["subscriber"], 1]
];
if (db.prepare("SELECT COUNT(*) AS count FROM users").get().count === 0) {
  const now = new Date().toISOString();
  for (const row of seeds) saveUser(row[0], row[1], row[2], row[5], row[3], row[4], now, now);
}

db.exec(`
  CREATE TABLE IF NOT EXISTS newsletters (
    id TEXT PRIMARY KEY,
    subject TEXT NOT NULL DEFAULT '',
    preheader TEXT NOT NULL DEFAULT '',
    body TEXT NOT NULL DEFAULT '',
    pdf_name TEXT NOT NULL DEFAULT '',
    pdf_url TEXT NOT NULL DEFAULT '',
    exclude_unsubscribed INTEGER NOT NULL DEFAULT 1,
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL
  );
  CREATE TABLE IF NOT EXISTS newsletter_platforms (
    newsletter_id TEXT NOT NULL,
    platform_id TEXT NOT NULL,
    PRIMARY KEY (newsletter_id, platform_id),
    FOREIGN KEY (newsletter_id) REFERENCES newsletters(id) ON DELETE CASCADE,
    FOREIGN KEY (platform_id) REFERENCES platforms(id)
  );
  CREATE TABLE IF NOT EXISTS newsletter_audiences (
    newsletter_id TEXT NOT NULL,
    audience_id TEXT NOT NULL,
    PRIMARY KEY (newsletter_id, audience_id),
    FOREIGN KEY (newsletter_id) REFERENCES newsletters(id) ON DELETE CASCADE,
    FOREIGN KEY (audience_id) REFERENCES audiences(id)
  );
  CREATE TABLE IF NOT EXISTS sends (
    id TEXT PRIMARY KEY,
    newsletter_id TEXT NOT NULL,
    type TEXT NOT NULL,
    sent_at TEXT NOT NULL,
    FOREIGN KEY (newsletter_id) REFERENCES newsletters(id) ON DELETE CASCADE
  );
  CREATE TABLE IF NOT EXISTS send_recipients (
    send_id TEXT NOT NULL,
    email TEXT NOT NULL,
    name TEXT NOT NULL,
    user_id TEXT,
    delivered INTEGER,
    bounced INTEGER,
    opened INTEGER,
    PRIMARY KEY (send_id, email),
    FOREIGN KEY (send_id) REFERENCES sends(id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES users(id)
  );
`);

const listNewsletters = db.prepare("SELECT * FROM newsletters ORDER BY updated_at DESC, subject COLLATE NOCASE");
const findNewsletter = db.prepare("SELECT * FROM newsletters WHERE id = ?");
const nlPlatforms = db.prepare("SELECT platform_id FROM newsletter_platforms WHERE newsletter_id = ? ORDER BY platform_id");
const nlAudiences = db.prepare("SELECT audience_id FROM newsletter_audiences WHERE newsletter_id = ? ORDER BY audience_id");
const listSends = db.prepare("SELECT * FROM sends WHERE newsletter_id = ? ORDER BY sent_at DESC");
const listRecipients = db.prepare("SELECT * FROM send_recipients WHERE send_id = ? ORDER BY name COLLATE NOCASE");
const insertNewsletter = db.prepare(`
  INSERT INTO newsletters (id, subject, preheader, body, pdf_name, pdf_url, exclude_unsubscribed, created_at, updated_at)
  VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
`);
const updateNewsletter = db.prepare(`
  UPDATE newsletters
  SET subject = ?, preheader = ?, body = ?, pdf_name = ?, pdf_url = ?, exclude_unsubscribed = ?, updated_at = ?
  WHERE id = ?
`);
const clearNewsletterPlatforms = db.prepare("DELETE FROM newsletter_platforms WHERE newsletter_id = ?");
const clearNewsletterAudiences = db.prepare("DELETE FROM newsletter_audiences WHERE newsletter_id = ?");
const addNewsletterPlatform = db.prepare("INSERT INTO newsletter_platforms (newsletter_id, platform_id) VALUES (?, ?)");
const addNewsletterAudience = db.prepare("INSERT INTO newsletter_audiences (newsletter_id, audience_id) VALUES (?, ?)");
const deleteRecipients = db.prepare("DELETE FROM send_recipients WHERE send_id = ?");
const deleteSends = db.prepare("DELETE FROM sends WHERE newsletter_id = ?");
const insertSend = db.prepare("INSERT INTO sends (id, newsletter_id, type, sent_at) VALUES (?, ?, ?, ?)");
const insertRecipient = db.prepare(`
  INSERT INTO send_recipients (send_id, email, name, user_id, delivered, bounced, opened)
  VALUES (?, ?, ?, ?, ?, ?, ?)
`);
const deleteNewsletterRow = db.prepare("DELETE FROM newsletters WHERE id = ?");

const types = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".txt": "text/plain; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".pdf": "application/pdf"
};

function sendJson(res, status, body) {
  res.writeHead(status, { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" });
  res.end(JSON.stringify(body));
}

function readRaw(req, limit) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let size = 0;
    req.on("data", (chunk) => {
      size += chunk.length;
      if (size > limit) {
        reject(new Error("PDF must be 8 MB or smaller."));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on("end", () => resolve(Buffer.concat(chunks)));
    req.on("error", reject);
  });
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    req.on("data", (chunk) => chunks.push(chunk));
    req.on("end", () => {
      if (!chunks.length) return resolve({});
      try { resolve(JSON.parse(Buffer.concat(chunks).toString("utf8"))); }
      catch { reject(new Error("Invalid JSON")); }
    });
    req.on("error", reject);
  });
}

function asList(value, allowed) {
  if (!Array.isArray(value)) return [];
  return [...new Set(value.map(String))].filter((item) => allowed.includes(item));
}

function toUser(row) {
  return {
    id: row.id,
    name: row.name,
    email: row.email,
    platforms: platformIds.all(row.id).map((item) => item.platform_id),
    audiences: audienceIds.all(row.id).map((item) => item.audience_id),
    unsubscribed: Boolean(row.unsubscribed),
    createdAt: row.created_at,
    updatedAt: row.updated_at
  };
}

function validEmail(email) {
  return typeof email === "string" && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

function flag(value) {
  if (value === true || value === 1) return 1;
  if (value === false || value === 0) return 0;
  return null;
}

function toNewsletter(row) {
  return {
    id: row.id,
    subject: row.subject,
    preheader: row.preheader,
    body: row.body,
    platforms: nlPlatforms.all(row.id).map((item) => item.platform_id),
    audiences: nlAudiences.all(row.id).map((item) => item.audience_id),
    excludeUnsubscribed: Boolean(row.exclude_unsubscribed),
    pdfName: row.pdf_name,
    pdfUrl: row.pdf_url,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
    sends: listSends.all(row.id).map((send) => ({
      id: send.id,
      type: send.type,
      at: send.sent_at,
      recipients: listRecipients.all(send.id).map((person) => ({
        name: person.name,
        email: person.email,
        userId: person.user_id,
        delivered: person.delivered === null ? null : Boolean(person.delivered),
        bounced: person.bounced === null ? null : Boolean(person.bounced),
        opened: person.opened === null ? null : Boolean(person.opened)
      }))
    }))
  };
}

function storeNewsletter(id, body) {
  const now = new Date().toISOString();
  const existing = findNewsletter.get(id);
  const subject = String(body.subject || "");
  const preheader = String(body.preheader || "");
  const message = String(body.body || "");
  const pdfName = String(body.pdfName || "");
  const pdfUrl = String(body.pdfUrl || "");
  const platforms = asList(body.platforms, ["website", "training", "store"]);
  const audiences = asList(body.audiences, ["learner", "client", "subscriber"]);
  const exclude = body.excludeUnsubscribed === false ? 0 : 1;
  const sends = Array.isArray(body.sends) ? body.sends : [];
  db.exec("BEGIN");
  try {
    if (existing) updateNewsletter.run(subject, preheader, message, pdfName, pdfUrl, exclude, now, id);
    else insertNewsletter.run(id, subject, preheader, message, pdfName, pdfUrl, exclude, body.createdAt || now, now);
    clearNewsletterPlatforms.run(id);
    clearNewsletterAudiences.run(id);
    for (const platformId of platforms) addNewsletterPlatform.run(id, platformId);
    for (const audienceId of audiences) addNewsletterAudience.run(id, audienceId);
    for (const send of listSends.all(id)) deleteRecipients.run(send.id);
    deleteSends.run(id);
    for (const send of sends) {
      if (!send || (send.type !== "test" && send.type !== "campaign")) continue;
      const sendId = String(send.id || "send-" + Date.now().toString(36));
      insertSend.run(sendId, id, send.type, send.at || now);
      for (const person of Array.isArray(send.recipients) ? send.recipients : []) {
        const email = String(person.email || "").trim();
        if (!validEmail(email)) continue;
        const userId = person.userId && findById.get(String(person.userId)) ? String(person.userId) : null;
        insertRecipient.run(sendId, email, String(person.name || "").trim() || email, userId, flag(person.delivered), flag(person.bounced), flag(person.opened));
      }
    }
    db.exec("COMMIT");
  } catch (error) {
    db.exec("ROLLBACK");
    throw error;
  }
  return toNewsletter(findNewsletter.get(id));
}

function sqlText(value) {
  return "'" + String(value).replace(/\\/g, "\\\\").replace(/'/g, "''") + "'";
}

function sqlValue(value) {
  return value === null || value === undefined ? "NULL" : sqlText(value);
}

function writeSqlExport() {
  const lines = [
    "-- Digititan newsletter database for phpMyAdmin / MySQL",
    "-- users: name, email, and whether the person has unsubscribed",
    "-- platforms: Website, Training, and Online Store",
    "-- audiences: Learners, Clients, and Subscribers",
    "-- user_platforms and user_audiences: which platforms and audiences each person belongs to",
    "-- newsletters: subject, preheader, message, and uploaded PDF",
    "-- newsletter_platforms and newsletter_audiences: who each newsletter is aimed at",
    "-- sends: each test email or campaign send",
    "-- send_recipients: people included in a send; delivered, bounced, and opened stay empty until a mail provider reports them",
    "SET NAMES utf8mb4;",
    "SET FOREIGN_KEY_CHECKS = 0;",
    "DROP TABLE IF EXISTS send_recipients;",
    "DROP TABLE IF EXISTS sends;",
    "DROP TABLE IF EXISTS newsletter_audiences;",
    "DROP TABLE IF EXISTS newsletter_platforms;",
    "DROP TABLE IF EXISTS newsletters;",
    "DROP TABLE IF EXISTS user_audiences;",
    "DROP TABLE IF EXISTS user_platforms;",
    "DROP TABLE IF EXISTS users;",
    "DROP TABLE IF EXISTS audiences;",
    "DROP TABLE IF EXISTS platforms;",
    "",
    `CREATE TABLE platforms (
  id VARCHAR(32) NOT NULL,
  label VARCHAR(64) NOT NULL,
  PRIMARY KEY (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;`,
    `CREATE TABLE audiences (
  id VARCHAR(32) NOT NULL,
  label VARCHAR(64) NOT NULL,
  PRIMARY KEY (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;`,
    `CREATE TABLE users (
  id VARCHAR(64) NOT NULL,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  unsubscribed TINYINT(1) NOT NULL DEFAULT 0,
  created_at VARCHAR(40) NOT NULL,
  updated_at VARCHAR(40) NOT NULL,
  PRIMARY KEY (id),
  UNIQUE KEY users_email (email)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;`,
    `CREATE TABLE user_platforms (
  user_id VARCHAR(64) NOT NULL,
  platform_id VARCHAR(32) NOT NULL,
  PRIMARY KEY (user_id, platform_id),
  CONSTRAINT fk_user_platforms_user FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE,
  CONSTRAINT fk_user_platforms_platform FOREIGN KEY (platform_id) REFERENCES platforms (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;`,
    `CREATE TABLE user_audiences (
  user_id VARCHAR(64) NOT NULL,
  audience_id VARCHAR(32) NOT NULL,
  PRIMARY KEY (user_id, audience_id),
  CONSTRAINT fk_user_audiences_user FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE,
  CONSTRAINT fk_user_audiences_audience FOREIGN KEY (audience_id) REFERENCES audiences (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;`,
    `CREATE TABLE newsletters (
  id VARCHAR(64) NOT NULL,
  subject VARCHAR(255) NOT NULL DEFAULT '',
  preheader VARCHAR(255) NOT NULL DEFAULT '',
  body TEXT NOT NULL,
  pdf_name VARCHAR(255) NOT NULL DEFAULT '',
  pdf_url VARCHAR(255) NOT NULL DEFAULT '',
  exclude_unsubscribed TINYINT(1) NOT NULL DEFAULT 1,
  created_at VARCHAR(40) NOT NULL,
  updated_at VARCHAR(40) NOT NULL,
  PRIMARY KEY (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;`,
    `CREATE TABLE newsletter_platforms (
  newsletter_id VARCHAR(64) NOT NULL,
  platform_id VARCHAR(32) NOT NULL,
  PRIMARY KEY (newsletter_id, platform_id),
  CONSTRAINT fk_newsletter_platforms_newsletter FOREIGN KEY (newsletter_id) REFERENCES newsletters (id) ON DELETE CASCADE,
  CONSTRAINT fk_newsletter_platforms_platform FOREIGN KEY (platform_id) REFERENCES platforms (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;`,
    `CREATE TABLE newsletter_audiences (
  newsletter_id VARCHAR(64) NOT NULL,
  audience_id VARCHAR(32) NOT NULL,
  PRIMARY KEY (newsletter_id, audience_id),
  CONSTRAINT fk_newsletter_audiences_newsletter FOREIGN KEY (newsletter_id) REFERENCES newsletters (id) ON DELETE CASCADE,
  CONSTRAINT fk_newsletter_audiences_audience FOREIGN KEY (audience_id) REFERENCES audiences (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;`,
    `CREATE TABLE sends (
  id VARCHAR(64) NOT NULL,
  newsletter_id VARCHAR(64) NOT NULL,
  type VARCHAR(16) NOT NULL,
  sent_at VARCHAR(40) NOT NULL,
  PRIMARY KEY (id),
  CONSTRAINT fk_sends_newsletter FOREIGN KEY (newsletter_id) REFERENCES newsletters (id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;`,
    `CREATE TABLE send_recipients (
  send_id VARCHAR(64) NOT NULL,
  email VARCHAR(255) NOT NULL,
  name VARCHAR(255) NOT NULL,
  user_id VARCHAR(64) NULL,
  delivered TINYINT(1) NULL,
  bounced TINYINT(1) NULL,
  opened TINYINT(1) NULL,
  PRIMARY KEY (send_id, email),
  CONSTRAINT fk_send_recipients_send FOREIGN KEY (send_id) REFERENCES sends (id) ON DELETE CASCADE,
  CONSTRAINT fk_send_recipients_user FOREIGN KEY (user_id) REFERENCES users (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;`,
    ""
  ];
  const insert = (sql, values) => lines.push("INSERT INTO " + sql + " VALUES (" + values.map(sqlValue).join(", ") + ");");
  for (const row of db.prepare("SELECT id, label FROM platforms ORDER BY id").all()) insert("platforms (id, label)", [row.id, row.label]);
  for (const row of db.prepare("SELECT id, label FROM audiences ORDER BY id").all()) insert("audiences (id, label)", [row.id, row.label]);
  for (const row of db.prepare("SELECT id, name, email, unsubscribed, created_at, updated_at FROM users ORDER BY name").all()) {
    insert("users (id, name, email, unsubscribed, created_at, updated_at)", [row.id, row.name, row.email, Number(row.unsubscribed), row.created_at, row.updated_at]);
  }
  for (const row of db.prepare("SELECT user_id, platform_id FROM user_platforms ORDER BY user_id, platform_id").all()) insert("user_platforms (user_id, platform_id)", [row.user_id, row.platform_id]);
  for (const row of db.prepare("SELECT user_id, audience_id FROM user_audiences ORDER BY user_id, audience_id").all()) insert("user_audiences (user_id, audience_id)", [row.user_id, row.audience_id]);
  for (const row of db.prepare("SELECT * FROM newsletters ORDER BY created_at").all()) {
    insert("newsletters (id, subject, preheader, body, pdf_name, pdf_url, exclude_unsubscribed, created_at, updated_at)", [row.id, row.subject, row.preheader, row.body, row.pdf_name, row.pdf_url, Number(row.exclude_unsubscribed), row.created_at, row.updated_at]);
  }
  for (const row of db.prepare("SELECT newsletter_id, platform_id FROM newsletter_platforms ORDER BY newsletter_id, platform_id").all()) insert("newsletter_platforms (newsletter_id, platform_id)", [row.newsletter_id, row.platform_id]);
  for (const row of db.prepare("SELECT newsletter_id, audience_id FROM newsletter_audiences ORDER BY newsletter_id, audience_id").all()) insert("newsletter_audiences (newsletter_id, audience_id)", [row.newsletter_id, row.audience_id]);
  for (const row of db.prepare("SELECT id, newsletter_id, type, sent_at FROM sends ORDER BY sent_at").all()) insert("sends (id, newsletter_id, type, sent_at)", [row.id, row.newsletter_id, row.type, row.sent_at]);
  for (const row of db.prepare("SELECT send_id, email, name, user_id, delivered, bounced, opened FROM send_recipients ORDER BY send_id, email").all()) {
    insert("send_recipients (send_id, email, name, user_id, delivered, bounced, opened)", [row.send_id, row.email, row.name, row.user_id, row.delivered, row.bounced, row.opened]);
  }
  lines.push("", "SET FOREIGN_KEY_CHECKS = 1;", "");
  fs.writeFileSync(path.join(databaseDir, "digititan.sql"), lines.join("\n"));
}

async function handleApi(req, res, url) {
  if (req.method === "POST" && url.pathname === "/api/newsletter-pdf") {
    const type = String(req.headers["content-type"] || "");
    if (!type.includes("application/pdf")) return sendJson(res, 400, { error: "Upload a PDF file." });
    const original = path.basename(String(req.headers["x-file-name"] || "newsletter.pdf")).replace(/[^\w.\- ]+/g, "");
    const file = await readRaw(req, 8 * 1024 * 1024);
    if (file.length < 5 || file.subarray(0, 4).toString("utf8") !== "%PDF") return sendJson(res, 400, { error: "That file is not a PDF." });
    const stored = Date.now().toString(36) + "-" + (original.toLowerCase().endsWith(".pdf") ? original : original + ".pdf");
    fs.writeFileSync(path.join(uploadDir, stored), file);
    return sendJson(res, 201, { name: original || "newsletter.pdf", url: "/uploads/" + encodeURIComponent(stored) });
  }

  if (req.method === "GET" && url.pathname === "/api/users") {
    return sendJson(res, 200, listUsers.all().map(toUser));
  }

  if (req.method === "POST" && url.pathname === "/api/users") {
    const body = await readBody(req);
    const name = String(body.name || "").trim();
    const email = String(body.email || "").trim();
    if (name.length < 2) return sendJson(res, 400, { error: "Name must be at least 2 characters." });
    if (!validEmail(email)) return sendJson(res, 400, { error: "Please enter a valid email address." });
    const platforms = asList(body.platforms, ["website", "training", "store"]);
    const audiences = asList(body.audiences, ["learner", "client", "subscriber"]);
    const now = new Date().toISOString();
    const existing = findByEmail.get(email);
    if (existing) {
      const current = toUser(existing);
      const nextPlatforms = [...new Set([...current.platforms, ...(platforms.length ? platforms : ["website"])])];
      const nextAudiences = [...new Set([...current.audiences, ...(audiences.length ? audiences : ["subscriber"])])];
      updateUser.run(name || existing.name, 0, now, existing.id);
      replaceLinks(existing.id, nextPlatforms, nextAudiences);
      writeSqlExport();
      return sendJson(res, 200, toUser(findById.get(existing.id)));
    }
    const id = "user-" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
    saveUser(id, name, email, 0, platforms.length ? platforms : ["website"], audiences.length ? audiences : ["subscriber"], now, now);
    writeSqlExport();
    return sendJson(res, 201, toUser(findById.get(id)));
  }

  const match = url.pathname.match(/^\/api\/users\/([^/]+)$/);
  if (req.method === "PATCH" && match) {
    const existing = findById.get(decodeURIComponent(match[1]));
    if (!existing) return sendJson(res, 404, { error: "User not found." });
    const body = await readBody(req);
    const current = toUser(existing);
    const name = body.name === undefined ? existing.name : String(body.name).trim();
    if (name.length < 2) return sendJson(res, 400, { error: "Name must be at least 2 characters." });
    const platforms = body.platforms === undefined ? current.platforms : asList(body.platforms, ["website", "training", "store"]);
    const audiences = body.audiences === undefined ? current.audiences : asList(body.audiences, ["learner", "client", "subscriber"]);
    const unsubscribed = body.unsubscribed === undefined ? existing.unsubscribed : body.unsubscribed ? 1 : 0;
    updateUser.run(name, unsubscribed, new Date().toISOString(), existing.id);
    replaceLinks(existing.id, platforms, audiences);
    writeSqlExport();
    return sendJson(res, 200, toUser(findById.get(existing.id)));
  }

  if (req.method === "GET" && url.pathname === "/api/newsletters") {
    return sendJson(res, 200, listNewsletters.all().map(toNewsletter));
  }

  if (req.method === "POST" && url.pathname === "/api/newsletters") {
    const body = await readBody(req);
    const id = "nl-" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
    const saved = storeNewsletter(id, body);
    writeSqlExport();
    return sendJson(res, 201, saved);
  }

  const newsletterMatch = url.pathname.match(/^\/api\/newsletters\/([^/]+)$/);
  if (newsletterMatch && (req.method === "PUT" || req.method === "POST")) {
    const body = await readBody(req);
    const saved = storeNewsletter(decodeURIComponent(newsletterMatch[1]), body);
    writeSqlExport();
    return sendJson(res, 200, saved);
  }

  if (req.method === "DELETE" && newsletterMatch) {
    const id = decodeURIComponent(newsletterMatch[1]);
    if (!findNewsletter.get(id)) return sendJson(res, 404, { error: "Newsletter not found." });
    for (const send of listSends.all(id)) deleteRecipients.run(send.id);
    deleteSends.run(id);
    clearNewsletterPlatforms.run(id);
    clearNewsletterAudiences.run(id);
    deleteNewsletterRow.run(id);
    writeSqlExport();
    return sendJson(res, 200, { ok: true });
  }

  sendJson(res, 404, { error: "Not found." });
}

function serveStatic(req, res, url) {
  const requested = path.resolve(root, "." + decodeURIComponent(url.pathname));
  if (requested !== root && !requested.startsWith(root + path.sep)) {
    res.writeHead(403);
    res.end("Forbidden");
    return;
  }
  let file = requested;
  if (!fs.existsSync(file) || fs.statSync(file).isDirectory()) {
    const index = path.join(file, "index.html");
    file = fs.existsSync(index) ? index : path.join(root, "index.html");
  }
  const ext = path.extname(file).toLowerCase();
  res.writeHead(200, {
    "Content-Type": types[ext] || "application/octet-stream",
    "Cache-Control": ext === ".html" ? "no-cache" : "public, max-age=3600"
  });
  fs.createReadStream(file).pipe(res);
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host || "127.0.0.1"}`);
  try {
    if (url.pathname.startsWith("/api/")) return await handleApi(req, res, url);
    if (url.pathname.startsWith("/uploads/")) {
      const stored = path.basename(decodeURIComponent(url.pathname.slice("/uploads/".length)));
      const file = path.resolve(uploadDir, stored);
      if (file !== path.join(uploadDir, stored) || !fs.existsSync(file)) {
        res.writeHead(404);
        res.end("Not found");
        return;
      }
      res.writeHead(200, { "Content-Type": "application/pdf", "Content-Disposition": "inline" });
      fs.createReadStream(file).pipe(res);
      return;
    }
    if (req.method !== "GET" && req.method !== "HEAD") {
      res.writeHead(405);
      res.end("Method not allowed");
      return;
    }
    serveStatic(req, res, url);
  } catch (error) {
    sendJson(res, error.message === "Invalid JSON" ? 400 : 500, { error: error.message || "Server error" });
  }
});

writeSqlExport();
server.listen(port, "127.0.0.1", () => {
  console.log(`Digititan site and user database listening on http://127.0.0.1:${port}`);
});
