const http = require("http");
const fs = require("fs");
const path = require("path");
const { DatabaseSync } = require("node:sqlite");

const root = path.resolve(__dirname, "dist");
const dataDir = path.resolve(__dirname, "data");
const uploadDir = path.join(dataDir, "uploads");
const port = 5173;
fs.mkdirSync(uploadDir, { recursive: true });

const db = new DatabaseSync(path.join(dataDir, "digititan.db"));
db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE COLLATE NOCASE,
    platforms TEXT NOT NULL,
    audiences TEXT NOT NULL,
    unsubscribed INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL
  )
`);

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
const count = db.prepare("SELECT COUNT(*) AS count FROM users").get().count;
if (count === 0) {
  const insert = db.prepare(`
    INSERT INTO users (id, name, email, platforms, audiences, unsubscribed, created_at, updated_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `);
  const now = new Date().toISOString();
  for (const row of seeds) insert.run(row[0], row[1], row[2], JSON.stringify(row[3]), JSON.stringify(row[4]), row[5], now, now);
}

const listUsers = db.prepare("SELECT * FROM users ORDER BY created_at DESC, name COLLATE NOCASE");
const findByEmail = db.prepare("SELECT * FROM users WHERE email = ? COLLATE NOCASE");
const findById = db.prepare("SELECT * FROM users WHERE id = ?");
const insertUser = db.prepare(`
  INSERT INTO users (id, name, email, platforms, audiences, unsubscribed, created_at, updated_at)
  VALUES (?, ?, ?, ?, ?, 0, ?, ?)
`);
const updateUser = db.prepare(`
  UPDATE users
  SET name = ?, platforms = ?, audiences = ?, unsubscribed = ?, updated_at = ?
  WHERE id = ?
`);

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
    platforms: JSON.parse(row.platforms),
    audiences: JSON.parse(row.audiences),
    unsubscribed: Boolean(row.unsubscribed),
    createdAt: row.created_at,
    updatedAt: row.updated_at
  };
}

function validEmail(email) {
  return typeof email === "string" && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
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
      const nextPlatforms = [...new Set([...JSON.parse(existing.platforms), ...(platforms.length ? platforms : ["website"])])];
      const nextAudiences = [...new Set([...JSON.parse(existing.audiences), ...(audiences.length ? audiences : ["subscriber"])])];
      updateUser.run(name || existing.name, JSON.stringify(nextPlatforms), JSON.stringify(nextAudiences), 0, now, existing.id);
      return sendJson(res, 200, toUser(findById.get(existing.id)));
    }
    const id = "user-" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
    insertUser.run(id, name, email, JSON.stringify(platforms.length ? platforms : ["website"]), JSON.stringify(audiences.length ? audiences : ["subscriber"]), now, now);
    return sendJson(res, 201, toUser(findById.get(id)));
  }

  const match = url.pathname.match(/^\/api\/users\/([^/]+)$/);
  if (req.method === "PATCH" && match) {
    const existing = findById.get(decodeURIComponent(match[1]));
    if (!existing) return sendJson(res, 404, { error: "User not found." });
    const body = await readBody(req);
    const name = body.name === undefined ? existing.name : String(body.name).trim();
    if (name.length < 2) return sendJson(res, 400, { error: "Name must be at least 2 characters." });
    const platforms = body.platforms === undefined ? JSON.parse(existing.platforms) : asList(body.platforms, ["website", "training", "store"]);
    const audiences = body.audiences === undefined ? JSON.parse(existing.audiences) : asList(body.audiences, ["learner", "client", "subscriber"]);
    const unsubscribed = body.unsubscribed === undefined ? existing.unsubscribed : body.unsubscribed ? 1 : 0;
    updateUser.run(name, JSON.stringify(platforms), JSON.stringify(audiences), unsubscribed, new Date().toISOString(), existing.id);
    return sendJson(res, 200, toUser(findById.get(existing.id)));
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

server.listen(port, "127.0.0.1", () => {
  console.log(`Digititan site and user database listening on http://127.0.0.1:${port}`);
});
