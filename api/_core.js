/* MasterKhata Master Admin — server core.
   md's PRIVATE dashboard, separate from client MasterKhata software.
   One endpoint (/api/master) serves two audiences:
     1. Shop software (server-to-server): heartbeat /
        password-reset-request / poll-commands, authenticated by the
        per-shop secret header x-masterkhata-shop-secret (only its
        SHA-256 hash is stored here).
     2. md's dashboard browser: login + shop/request management,
        authenticated by a signed session token issued after the
        MASTERADMIN_PASSWORD check. No dashboard data without login,
        and no default password — if the env var is unset the API
        only reports that setup is needed.
   Data: one jsonb row in Neon when DATABASE_URL (or its
   DATABASE_URL_UNPOOLED fallback) is set; otherwise in-memory demo
   state (sample shops clearly labelled Demo) that resets on cold
   start. A missing database never blocks login — only a missing
   MASTERADMIN_PASSWORD shows the setup screen.
   No client stock/customer/NID data ever reaches this server. */
import crypto from "node:crypto";

export const MASTER_VERSION = "1.0.0"; // 1.<major>.<minor> rule, same as client
const STATUSES = ["demo", "testing", "production"];
const SHOP_ACTIONS = ["heartbeat", "password-reset-request", "poll-commands",
  "device-auth-request", "device-auth-status",
  "backup-request", "backup-status", "backup-used"];
const BACKUP_APPROVAL_MS = 30 * 60 * 1000; // one-time, 30 minutes
const MAX_BODY_BYTES = 32 * 1024;
const SESSION_MS = 12 * 60 * 60 * 1000;

const isObj = v => v !== null && typeof v === "object" && !Array.isArray(v);
const clean = (v, max) => typeof v === "string" ? v.trim().slice(0, max) : "";
const validShopId = v =>
  typeof v === "string" && /^MK-[A-HJ-NP-Z2-9]{4}-[A-HJ-NP-Z2-9]{4}$/.test(v);
const validDate = v => {
  if (typeof v !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(v)) return false;
  const [y, m, d] = v.split("-").map(Number);
  const dt = new Date(y, m - 1, d);
  return dt.getFullYear() === y && dt.getMonth() === m - 1 && dt.getDate() === d;
};
const sha256 = s => crypto.createHash("sha256").update(String(s)).digest("hex");
function safeEq(a, b) {
  const ba = Buffer.from(sha256(a)), bb = Buffer.from(sha256(b));
  return crypto.timingSafeEqual(ba, bb);
}
const nowIso = () => new Date().toISOString();
const uid = p => p + crypto.randomBytes(6).toString("hex");

function generateShopId(existing) {
  const chars = "ABCDEFGHJKMNPQRSTUVWXYZ23456789"; // no 0/O/1/I/L mix-ups
  for (let tries = 0; tries < 50; tries++) {
    const pick = () => chars[crypto.randomInt(chars.length)];
    const g = () => pick() + pick() + pick() + pick();
    const id = "MK-" + g() + "-" + g();
    if (!existing.some(s => s.id === id)) return id;
  }
  throw new Error("id_generation_failed");
}
const generateSecret = () => "mks_" + crypto.randomBytes(24).toString("base64url");
/* Device-token signing key, derived from the shop secret. The client
   derives the same key from its MASTERKHATA_SHOP_SECRET env and
   verifies tokens locally; here only this derived key is stored
   (server-side Neon state, NEVER in any dashboard payload), never
   the secret itself. Shops created before device authorization have
   no signingKey — md must rotate their secret once. */
const deviceSigningKey = secret => crypto.createHmac("sha256", String(secret))
  .update("masterkhata-device-token").digest("hex");
const DEVICE_TOKEN_MS = 30 * 24 * 60 * 60 * 1000;
function issueDeviceToken(shop, dev) {
  const payload = Buffer.from(JSON.stringify({
    shopId: shop.id, role: dev.role, username: dev.username,
    deviceId: dev.deviceId, ver: dev.ver, exp: Date.now() + DEVICE_TOKEN_MS
  })).toString("base64url");
  const sig = crypto.createHmac("sha256", Buffer.from(shop.signingKey, "hex"))
    .update("v1." + payload).digest("base64url");
  return "v1." + payload + "." + sig;
}
function generateTempPassword() {
  const chars = "ABCDEFGHJKMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789";
  let out = "";
  for (let i = 0; i < 10; i++) out += chars[crypto.randomInt(chars.length)];
  return out;
}

/* ---------- state ---------- */
function emptyState() { return { shops: [], requests: [], commands: [], audit: [], devices: [], backupRequests: [] }; }
function demoState() {
  const today = new Date();
  const d = off => {
    const x = new Date(today); x.setDate(x.getDate() + off);
    return x.toISOString().slice(0, 10);
  };
  const st = emptyState();
  st.shops = [
    { id: "MK-DEMQ-AAAA", name: "Demo Mobile Shop", ownerPhone: "01XXX-XXXXXX",
      siteUrl: "https://demo-shop.example.com", secretHash: sha256("demo-secret-1"),
      status: "production", reportedStatus: "production", version: "1.0.0",
      lastPaymentDate: d(-25), nextPaymentDate: d(5),
      lastActiveAt: nowIso(), suspended: false, demo: true, createdAt: nowIso(),
      signingKey: deviceSigningKey("demo-secret-1") },
    { id: "MK-TEST-BBBB", name: "Demo Gadget House", ownerPhone: "01XXX-XXXXXX",
      siteUrl: "https://demo-gadget.example.com", secretHash: sha256("demo-secret-2"),
      status: "testing", reportedStatus: "testing", version: "1.0.0",
      lastPaymentDate: "", nextPaymentDate: d(-3),
      lastActiveAt: nowIso(), suspended: false, demo: true, createdAt: nowIso(),
      signingKey: deviceSigningKey("demo-secret-2") }
  ];
  st.devices = [
    { id: uid("dev_"), shopId: st.shops[0].id, role: "user", username: "Demo Staff",
      deviceId: "demo-device-1", label: "Demo phone", status: "pending", ver: 1,
      requestedAt: nowIso(), approvedAt: "", lastSeen: nowIso(), demo: true }
  ];
  st.requests = [
    { id: uid("req_"), shopId: st.shops[0].id, role: "user", username: "Demo Staff",
      status: "pending", createdAt: nowIso(), resolvedAt: "", demo: true }
  ];
  st.backupRequests = [
    { id: uid("bak_"), shopId: st.shops[0].id, role: "admin", username: "Admin",
      deviceId: "demo-device-1", status: "pending", createdAt: nowIso(),
      resolvedAt: "", expiresAt: "", usedAt: "", demo: true }
  ];
  return st;
}
function normaliseState(raw) {
  const st = emptyState();
  if (!isObj(raw)) return st;
  for (const k of ["shops", "requests", "commands", "audit", "devices", "backupRequests"])
    if (Array.isArray(raw[k])) st[k] = raw[k].filter(isObj);
  return st;
}
function audit(st, action, detail) {
  st.audit.unshift({ id: uid("aud_"), at: nowIso(), action, detail: clean(detail, 300) });
  st.audit = st.audit.slice(0, 200);
}
function queueCommand(st, shopId, cmd) {
  /* Dedupe: a still-queued command of the same type (and same
     role/username for resets) is replaced by the newest one. */
  st.commands = st.commands.filter(c => !(c.shopId === shopId &&
    c.status === "queued" && c.type === cmd.type &&
    (cmd.type !== "reset-password" ||
      (c.role === cmd.role && c.username === cmd.username))));
  const full = { id: uid("cmd_"), shopId, status: "queued",
    createdAt: nowIso(), deliveredAt: "", ...cmd };
  st.commands.push(full);
  return full;
}

/* ---------- sessions ---------- */
function sessionSecret(env) {
  return env.sessionSecret || (env.password ? sha256(env.password + "|masteradmin-session") : "");
}
function issueToken(env) {
  const payload = Buffer.from(JSON.stringify(
    { exp: Date.now() + SESSION_MS, v: 1 })).toString("base64url");
  const sig = crypto.createHmac("sha256", sessionSecret(env))
    .update(payload).digest("base64url");
  return payload + "." + sig;
}
function verifyToken(env, token) {
  if (!env.password || typeof token !== "string") return false;
  const [payload, sig] = token.split(".");
  if (!payload || !sig) return false;
  const expected = crypto.createHmac("sha256", sessionSecret(env))
    .update(payload).digest("base64url");
  if (!safeEq(sig, expected)) return false;
  try {
    const data = JSON.parse(Buffer.from(payload, "base64url").toString());
    return typeof data.exp === "number" && data.exp > Date.now();
  } catch (e) { return false; }
}

/* ---------- sanitised views (never leak hashes / temp passwords) ---------- */
const publicShop = s => ({
  id: s.id, name: s.name, ownerPhone: s.ownerPhone || "", siteUrl: s.siteUrl || "",
  status: s.status, reportedStatus: s.reportedStatus || "", reportedName: s.reportedName || "",
  version: s.version || "", lastPaymentDate: s.lastPaymentDate || "",
  nextPaymentDate: s.nextPaymentDate || "", lastActiveAt: s.lastActiveAt || "",
  suspended: !!s.suspended, demo: !!s.demo, createdAt: s.createdAt || "",
  lastCheckedAt: s.lastCheckedAt || "", lastCheckOk: !!s.lastCheckOk,
  deviceAuthReady: !!s.signingKey
});
const publicDevice = d => ({
  id: d.id, shopId: d.shopId, role: d.role, username: d.username,
  deviceId: d.deviceId, label: d.label || "", status: d.status, ver: d.ver,
  requestedAt: d.requestedAt || "", approvedAt: d.approvedAt || "",
  lastSeen: d.lastSeen || "", demo: !!d.demo
});
const publicBackup = b => ({
  id: b.id, shopId: b.shopId, role: b.role, username: b.username,
  deviceId: b.deviceId, status: b.status, createdAt: b.createdAt || "",
  resolvedAt: b.resolvedAt || "", expiresAt: b.expiresAt || "",
  usedAt: b.usedAt || "", demo: !!b.demo
});
const publicCommand = c => ({
  id: c.id, shopId: c.shopId, type: c.type, status: c.status,
  createdAt: c.createdAt, deliveredAt: c.deliveredAt || "",
  ...(c.type === "set-status" ? { mode: c.statusValue } : {}),
  ...(c.type === "reset-password" ? { role: c.role, username: c.username } : {})
});

/* createMasterAdminHandler({ env, getSql })
   env: { password, sessionSecret }
   getSql: () => neon sql fn, or null when no database URL is set. */
export function createMasterAdminHandler({ env, getSql }) {
  let tableReady = null;
  let memoryState = null; // demo mode only

  async function loadState() {
    let sql = null;
    try { sql = getSql ? getSql() : null; } catch (e) { sql = null; }
    if (!sql) {
      if (!memoryState) memoryState = demoState();
      return { state: memoryState, persistent: false,
        save: async () => { /* in-memory demo: already mutated */ } };
    }
    if (!tableReady) {
      tableReady = sql`CREATE TABLE IF NOT EXISTS masteradmin_state (
        id int PRIMARY KEY, data jsonb NOT NULL,
        updated_at timestamptz NOT NULL DEFAULT now())`
        .catch(err => { tableReady = null; throw err; });
    }
    await tableReady;
    const rows = await sql`SELECT data FROM masteradmin_state WHERE id = 1`;
    const state = normaliseState(rows && rows[0] ? rows[0].data : null);
    return { state, persistent: true, save: async () => {
      await sql`INSERT INTO masteradmin_state (id, data, updated_at)
        VALUES (1, ${JSON.stringify(state)}::jsonb, now())
        ON CONFLICT (id) DO UPDATE SET data = EXCLUDED.data, updated_at = now()`;
    } };
  }

  return async function handler(req, res) {
    res.setHeader("Cache-Control", "no-store");
    res.setHeader("X-Content-Type-Options", "nosniff");
    res.setHeader("Referrer-Policy", "no-referrer");
    res.setHeader("X-Frame-Options", "DENY");
    const send = (code, obj) => res.status(code).json(obj);
    if (req.method !== "POST") {
      res.setHeader("Allow", "POST");
      return send(405, { error: "method_not_allowed" });
    }
    const len = Number(req.headers && req.headers["content-length"]);
    if (Number.isFinite(len) && len > MAX_BODY_BYTES)
      return send(413, { error: "too_large" });
    let body = req.body;
    if (typeof body === "string") {
      if (body.length > MAX_BODY_BYTES) return send(413, { error: "too_large" });
      try { body = JSON.parse(body); } catch (e) { return send(400, { error: "invalid_json" }); }
    }
    if (!isObj(body)) return send(400, { error: "invalid_body" });
    const action = clean(body.action, 40);
    /* Setup lockout ONLY when the master password is missing.
       No database = login still works, demo/in-memory data with a
       warning banner (persistent:false) — never a full lockout. */
    const setupNeeded = !env.password;
    let persistent = false;
    try { persistent = !!(getSql && getSql()); } catch (e) { persistent = false; }

    try {
      /* ----- public setup/login ----- */
      if (action === "setup-status")
        return send(200, { ok: true, setupNeeded, persistent, version: MASTER_VERSION });
      if (action === "login") {
        if (setupNeeded) return send(200, { ok: false, setupNeeded: true });
        const given = typeof body.password === "string" ? body.password : "";
        if (!given || !safeEq(given, env.password))
          return send(401, { ok: false, error: "wrong_password" });
        return send(200, { ok: true, token: issueToken(env), persistent });
      }

      /* ----- shop-facing actions (per-shop secret) ----- */
      if (SHOP_ACTIONS.includes(action)) {
        if (setupNeeded) return send(503, { ok: false, error: "master_not_set_up" });
        /* Identify the shop by its per-shop secret. A brand-new
           device may not have cached shop state (hence no shopId)
           yet, so shopId is optional here; when the client does
           supply one it must belong to the shop the secret identifies. */
        const suppliedShopId = clean(body.shopId, 20);
        const { state, save } = await loadState();
        const secret = req.headers && req.headers["x-masterkhata-shop-secret"];
        const secretHash = typeof secret === "string" && secret ? sha256(secret) : "";
        let shop = null;
        if (secretHash) {
          for (const candidate of state.shops) {
            if (safeEq(secretHash, candidate.secretHash || "")) shop = candidate;
          }
        }
        if (!shop || (suppliedShopId && suppliedShopId !== shop.id))
          return send(401, { ok: false, error: "unauthorized" });

        if (action === "heartbeat") {
          shop.lastActiveAt = nowIso();
          if (clean(body.version, 20)) shop.version = clean(body.version, 20);
          if (clean(body.shopName, 120)) shop.reportedName = clean(body.shopName, 120);
          if (STATUSES.includes(body.status)) {
            shop.reportedStatus = body.status;
            /* Master is source of truth for mode: correct drift. */
            if (body.status !== shop.status)
              queueCommand(state, shop.id, { type: "set-status", statusValue: shop.status });
          }
          await save();
          return send(200, { ok: true, shopId: shop.id, suspended: !!shop.suspended, status: shop.status });
        }

        if (action === "password-reset-request") {
          const role = body.role === "user" ? "user" : body.role === "admin" ? "admin" : "";
          if (!role) return send(400, { error: "invalid_role" });
          const username = clean(body.username, 80) || (role === "admin" ? "Admin" : "");
          if (!username) return send(400, { error: "username_required" });
          shop.lastActiveAt = nowIso();
          let reqRow = state.requests.find(r => r.shopId === shop.id &&
            r.status === "pending" && r.role === role && r.username === username);
          if (!reqRow) {
            reqRow = { id: uid("req_"), shopId: shop.id, role, username,
              status: "pending", createdAt: nowIso(), resolvedAt: "" };
            state.requests.unshift(reqRow);
            audit(state, "reset-request", shop.name + " · " + role + " · " + username);
          }
          await save();
          return send(200, { ok: true, shopId: shop.id, requestId: reqRow.id });
        }

        if (action === "device-auth-request" || action === "device-auth-status") {
          const role = body.role === "user" ? "user" : body.role === "admin" ? "admin" : "";
          if (!role) return send(400, { error: "invalid_role" });
          const username = clean(body.username, 80) || (role === "admin" ? "Admin" : "");
          if (!username) return send(400, { error: "username_required" });
          const deviceId = clean(body.deviceId, 80);
          if (!deviceId) return send(400, { error: "device_id_required" });
          const label = clean(body.deviceLabel, 80);
          shop.lastActiveAt = nowIso();
          if (!Array.isArray(state.devices)) state.devices = [];
          let dev = state.devices.find(d => d.shopId === shop.id &&
            d.role === role && d.username === username && d.deviceId === deviceId);
          if (!dev) {
            if (action === "device-auth-status") {
              await save();
              return send(200, { ok: true, shopId: shop.id, status: "unknown" });
            }
            dev = { id: uid("dev_"), shopId: shop.id, role, username, deviceId,
              label, status: "pending", ver: 1, requestedAt: nowIso(),
              approvedAt: "", lastSeen: nowIso() };
            state.devices.unshift(dev);
            audit(state, "device-request",
              shop.name + " · " + role + " · " + username + " · " + (label || deviceId));
          } else {
            dev.lastSeen = nowIso();
            if (label) dev.label = label;
            /* A revoked or rejected device logging in again sends a
               FRESH authorization request (md spec): it goes back to
               pending so md can Accept/Reject again in the dashboard.
               Status polls alone never resurrect it. */
            if (action === "device-auth-request" &&
                (dev.status === "rejected" || dev.status === "revoked")) {
              dev.status = "pending"; dev.requestedAt = nowIso();
              audit(state, "device-re-request",
                shop.name + " · " + role + " · " + username + " · " +
                (label || deviceId));
            }
          }
          await save();
          if (dev.status === "approved") {
            if (!shop.signingKey)
              return send(200, { ok: true, shopId: shop.id, status: "approved", deviceToken: "",
                note: "rotate_secret_for_device_auth" });
            return send(200, { ok: true, shopId: shop.id, status: "approved",
              deviceToken: issueDeviceToken(shop, dev) });
          }
          return send(200, { ok: true, shopId: shop.id, status: dev.status });
        }

        if (action === "backup-request" || action === "backup-status" ||
            action === "backup-used") {
          const role = body.role === "user" ? "user" : body.role === "admin" ? "admin" : "";
          if (!role) return send(400, { error: "invalid_role" });
          const username = clean(body.username, 80) || (role === "admin" ? "Admin" : "");
          if (!username) return send(400, { error: "username_required" });
          const deviceId = clean(body.deviceId, 80);
          if (!deviceId) return send(400, { error: "device_id_required" });
          shop.lastActiveAt = nowIso();
          if (!Array.isArray(state.backupRequests)) state.backupRequests = [];
          const same = b => b.shopId === shop.id && b.role === role &&
            b.username === username && b.deviceId === deviceId;
          const expire = b => {
            if (b && b.status === "approved" && b.expiresAt &&
                Date.parse(b.expiresAt) <= Date.now()) {
              b.status = "expired"; b.resolvedAt = nowIso();
            }
            return b;
          };
          let row = state.backupRequests.find(b => same(b) &&
            (b.status === "pending" || b.status === "approved"));
          expire(row);
          if (row && row.status === "expired") row = null;
          if (action === "backup-request" && !row) {
            row = { id: uid("bak_"), shopId: shop.id, role, username, deviceId,
              status: "pending", createdAt: nowIso(), resolvedAt: "",
              expiresAt: "", usedAt: "" };
            state.backupRequests.unshift(row);
            audit(state, "backup-request",
              shop.name + " · " + role + " · " + username);
          }
          if (!row) {
            /* Latest resolved row explains status polls / used calls. */
            row = state.backupRequests.find(same) || null;
            expire(row);
          }
          if (action === "backup-used" && row && row.status === "approved") {
            row.status = "used"; row.usedAt = nowIso(); row.resolvedAt = nowIso();
            audit(state, "backup-used",
              shop.name + " · " + role + " · " + username);
          }
          await save();
          if (!row) return send(200, { ok: true, shopId: shop.id, status: "unknown" });
          return send(200, { ok: true, shopId: shop.id, status: row.status,
            requestId: row.id, expiresAt: row.expiresAt || "" });
        }

        /* poll-commands */
        shop.lastActiveAt = nowIso();
        const queued = state.commands.filter(
          c => c.shopId === shop.id && c.status === "queued").slice(0, 20);
        const commands = [];
        if (shop.suspended)
          commands.push({ type: "suspend", suspended: true });
        for (const c of queued) {
          if (c.type === "set-status")
            commands.push({ type: "set-status", status: c.statusValue });
          else if (c.type === "set-payment-dates")
            commands.push({ type: "set-payment-dates",
              ...(c.lastPaymentDate ? { lastPaymentDate: c.lastPaymentDate } : {}),
              ...(c.nextPaymentDate ? { nextPaymentDate: c.nextPaymentDate } : {}) });
          else if (c.type === "reset-password" && c.temporaryPassword)
            commands.push({ type: "reset-password", role: c.role,
              username: c.username, temporaryPassword: c.temporaryPassword });
          else if (c.type === "suspend" || c.type === "unsuspend")
            commands.push({ type: c.type, suspended: c.type === "suspend" });
          /* Delivered: mark + wipe any temporary password for good. */
          c.status = "delivered";
          c.deliveredAt = nowIso();
          if ("temporaryPassword" in c) c.temporaryPassword = "";
        }
        await save();
        return send(200, { ok: true, shopId: shop.id, suspended: !!shop.suspended,
          status: shop.status, commands });
      }

      /* ----- dashboard actions (session token) ----- */
      const token = req.headers && req.headers["x-masteradmin-token"];
      if (!verifyToken(env, token))
        return send(401, { ok: false, error: "unauthorized", setupNeeded });
      const { state, save } = await loadState();
      const shopById = id => state.shops.find(s => s.id === id);

      if (action === "dashboard") {
        return send(200, { ok: true, version: MASTER_VERSION, persistent,
          shops: state.shops.map(publicShop),
          requests: state.requests.slice(0, 100),
          devices: (state.devices || []).slice(0, 200).map(publicDevice),
          backupRequests: (state.backupRequests || []).slice(0, 100).map(publicBackup),
          commands: state.commands.slice(-50).map(publicCommand),
          audit: state.audit.slice(0, 50) });
      }

      if (action === "check-shop") {
        /* Breathing/pulse check: ping the shop site + its server
           (/api/state?ping=1) from here, no secret sent or leaked. */
        const shop = shopById(clean(body.shopId, 20));
        if (!shop) return send(404, { error: "shop_not_found" });
        let base = clean(shop.siteUrl, 200);
        if (base && !/^https?:\/\//i.test(base)) base = "https://" + base;
        let origin = "";
        try {
          const u = new URL(base);
          if (!/^https?:$/.test(u.protocol)) throw new Error("proto");
          const host = u.hostname.toLowerCase();
          if (host === "localhost" || host.endsWith(".local") ||
              /^\d+\.\d+\.\d+\.\d+$/.test(host) || host.includes(":"))
            throw new Error("private_host");
          origin = u.origin;
        } catch (e) {
          return send(200, { ok: true, shopId: shop.id, linkOk: false,
            serverOk: false, error: "invalid_site_url",
            lastActiveAt: shop.lastActiveAt || "", checkedAt: nowIso() });
        }
        const ping = async url => {
          const started = Date.now();
          try {
            const ctrl = new AbortController();
            const timer = setTimeout(() => ctrl.abort(), 6000);
            const r = await fetch(url, { method: "GET", redirect: "follow",
              signal: ctrl.signal, headers: { "user-agent": "MasterKhata-MasterAdmin-check" } });
            clearTimeout(timer);
            try { await r.text(); } catch (e) { /* body not needed */ }
            return { ok: r.status >= 200 && r.status < 400,
              status: r.status, ms: Date.now() - started };
          } catch (e) {
            return { ok: false, status: 0, ms: Date.now() - started };
          }
        };
        const [site, apiPing] = await Promise.all([
          ping(origin + "/"), ping(origin + "/api/state?ping=1")]);
        shop.lastCheckedAt = nowIso();
        shop.lastCheckOk = !!(site.ok && apiPing.ok);
        audit(state, "check-shop", shop.name + " · link " +
          (site.ok ? "ok" : "fail") + " · server " + (apiPing.ok ? "ok" : "fail"));
        await save();
        return send(200, { ok: true, shopId: shop.id,
          linkOk: site.ok, linkStatus: site.status, linkMs: site.ms,
          serverOk: apiPing.ok, serverStatus: apiPing.status, serverMs: apiPing.ms,
          lastActiveAt: shop.lastActiveAt || "", checkedAt: shop.lastCheckedAt });
      }

      if (action === "add-shop") {
        const name = clean(body.name, 120);
        if (!name) return send(400, { error: "name_required" });
        let id = clean(body.existingId, 20).toUpperCase();
        if (id) {
          if (!validShopId(id)) return send(400, { error: "invalid_shop_id" });
          if (shopById(id)) return send(409, { error: "shop_id_exists" });
        } else id = generateShopId(state.shops);
        const secret = generateSecret();
        const status = STATUSES.includes(body.status) ? body.status : "demo";
        const shop = { id, name, ownerPhone: clean(body.ownerPhone, 40),
          siteUrl: clean(body.siteUrl, 200), secretHash: sha256(secret),
          signingKey: deviceSigningKey(secret),
          status, reportedStatus: "", reportedName: "", version: "",
          lastPaymentDate: validDate(body.lastPaymentDate) ? body.lastPaymentDate : "",
          nextPaymentDate: validDate(body.nextPaymentDate) ? body.nextPaymentDate : "",
          lastActiveAt: "", suspended: false, demo: false, createdAt: nowIso() };
        state.shops.unshift(shop);
        queueCommand(state, id, { type: "set-status", statusValue: status });
        if (shop.lastPaymentDate || shop.nextPaymentDate)
          queueCommand(state, id, { type: "set-payment-dates",
            lastPaymentDate: shop.lastPaymentDate, nextPaymentDate: shop.nextPaymentDate });
        audit(state, "add-shop", name + " · " + id);
        await save();
        /* Secret shown ONCE here; only its hash is stored. */
        return send(200, { ok: true, shop: publicShop(shop), shopSecret: secret });
      }

      if (action === "update-shop") {
        const shop = shopById(clean(body.shopId, 20));
        if (!shop) return send(404, { error: "shop_not_found" });
        if (clean(body.name, 120)) shop.name = clean(body.name, 120);
        if (typeof body.ownerPhone === "string") shop.ownerPhone = clean(body.ownerPhone, 40);
        if (typeof body.siteUrl === "string") shop.siteUrl = clean(body.siteUrl, 200);
        if (STATUSES.includes(body.status) && body.status !== shop.status) {
          shop.status = body.status;
          queueCommand(state, shop.id, { type: "set-status", statusValue: body.status });
          audit(state, "set-status", shop.name + " → " + body.status);
        }
        let datesChanged = false;
        for (const f of ["lastPaymentDate", "nextPaymentDate"]) {
          if (typeof body[f] === "string" &&
              (body[f] === "" || validDate(body[f])) && body[f] !== shop[f]) {
            shop[f] = body[f]; datesChanged = true;
          }
        }
        if (datesChanged) {
          queueCommand(state, shop.id, { type: "set-payment-dates",
            lastPaymentDate: shop.lastPaymentDate, nextPaymentDate: shop.nextPaymentDate });
          audit(state, "set-payment-dates", shop.name);
        }
        if (typeof body.suspended === "boolean" && body.suspended !== !!shop.suspended) {
          shop.suspended = body.suspended;
          queueCommand(state, shop.id,
            { type: body.suspended ? "suspend" : "unsuspend" });
          audit(state, body.suspended ? "suspend" : "unsuspend", shop.name);
        }
        await save();
        return send(200, { ok: true, shop: publicShop(shop) });
      }

      if (action === "rotate-secret") {
        const shop = shopById(clean(body.shopId, 20));
        if (!shop) return send(404, { error: "shop_not_found" });
        const secret = generateSecret();
        shop.secretHash = sha256(secret);
        shop.signingKey = deviceSigningKey(secret);
        /* Old tokens die with the old secret: bump every device ver. */
        for (const d of (state.devices || []))
          if (d.shopId === shop.id && d.status === "approved") d.ver++;
        audit(state, "rotate-secret", shop.name);
        await save();
        return send(200, { ok: true, shopSecret: secret });
      }

      if (action === "delete-shop") {
        const id = clean(body.shopId, 20);
        const shop = shopById(id);
        if (!shop) return send(404, { error: "shop_not_found" });
        state.shops = state.shops.filter(s => s.id !== id);
        state.requests = state.requests.filter(r => r.shopId !== id);
        state.commands = state.commands.filter(c => c.shopId !== id);
        state.devices = (state.devices || []).filter(d => d.shopId !== id);
        state.backupRequests = (state.backupRequests || []).filter(b => b.shopId !== id);
        audit(state, "delete-shop", shop.name + " · " + id);
        await save();
        return send(200, { ok: true });
      }

      if (action === "approve-device" || action === "reject-device" ||
          action === "revoke-device") {
        if (!Array.isArray(state.devices)) state.devices = [];
        const dev = state.devices.find(d => d.id === clean(body.deviceId, 60));
        if (!dev) return send(404, { error: "device_not_found" });
        const shop = shopById(dev.shopId);
        if (action === "reject-device") {
          dev.status = "rejected";
          audit(state, "device-rejected",
            (shop ? shop.name : dev.shopId) + " · " + dev.username);
          await save();
          return send(200, { ok: true });
        }
        if (action === "revoke-device") {
          dev.status = "revoked"; dev.ver++;
          audit(state, "device-revoked",
            (shop ? shop.name : dev.shopId) + " · " + dev.username);
          await save();
          return send(200, { ok: true });
        }
        /* Approve: device limit per shop+role+username — admin keeps
           up to 2 approved devices, staff/user only 1. Accepting over
           the limit revokes the oldest approved phone(s) first. */
        const deviceLimit = dev.role === "admin" ? 2 : 1;
        const approvedOthers = state.devices
          .filter(d => d !== dev && d.shopId === dev.shopId &&
            d.role === dev.role && d.username === dev.username &&
            d.status === "approved")
          .sort((a, b) => String(a.approvedAt || a.requestedAt || "")
            .localeCompare(String(b.approvedAt || b.requestedAt || "")));
        while (approvedOthers.length >= deviceLimit) {
          const oldest = approvedOthers.shift();
          oldest.status = "revoked"; oldest.ver++;
          audit(state, "device-revoked",
            (shop ? shop.name : dev.shopId) + " · " + oldest.username +
            " · " + (oldest.label || oldest.deviceId) +
            " · device limit");
        }
        dev.status = "approved"; dev.ver++;
        dev.approvedAt = nowIso();
        audit(state, "device-approved",
          (shop ? shop.name : dev.shopId) + " · " + dev.role + " · " +
          dev.username + " · " + (dev.label || dev.deviceId));
        await save();
        return send(200, { ok: true,
          deviceAuthReady: !!(shop && shop.signingKey) });
      }

      if (action === "approve-backup" || action === "reject-backup") {
        if (!Array.isArray(state.backupRequests)) state.backupRequests = [];
        const row = state.backupRequests.find(b => b.id === clean(body.requestId, 60));
        if (!row || row.status !== "pending")
          return send(404, { error: "request_not_found" });
        const shop = shopById(row.shopId);
        row.resolvedAt = nowIso();
        if (action === "reject-backup") {
          row.status = "rejected"; row.expiresAt = "";
          audit(state, "backup-rejected",
            (shop ? shop.name : row.shopId) + " · " + row.username);
        } else {
          /* One-time approval: client may download ONE backup within
             30 minutes; backup-used (or expiry) closes it. */
          row.status = "approved";
          row.expiresAt = new Date(Date.now() + BACKUP_APPROVAL_MS).toISOString();
          audit(state, "backup-approved",
            (shop ? shop.name : row.shopId) + " · " + row.role + " · " + row.username);
        }
        await save();
        return send(200, { ok: true, status: row.status, expiresAt: row.expiresAt });
      }

      if (action === "approve-reset" || action === "reject-reset") {
        const row = state.requests.find(r => r.id === clean(body.requestId, 60));
        if (!row || row.status !== "pending")
          return send(404, { error: "request_not_found" });
        const shop = shopById(row.shopId);
        row.resolvedAt = nowIso();
        if (action === "reject-reset") {
          row.status = "rejected";
          audit(state, "reset-rejected",
            (shop ? shop.name : row.shopId) + " · " + row.username);
          await save();
          return send(200, { ok: true });
        }
        let temp = typeof body.temporaryPassword === "string"
          ? body.temporaryPassword.trim().slice(0, 64) : "";
        if (temp && temp.length < 4)
          return send(400, { error: "temp_password_too_short" });
        if (!temp) temp = generateTempPassword();
        row.status = "approved";
        queueCommand(state, row.shopId, { type: "reset-password",
          role: row.role, username: row.username, temporaryPassword: temp });
        audit(state, "reset-approved",
          (shop ? shop.name : row.shopId) + " · " + row.role + " · " + row.username);
        await save();
        /* Shown once to md; wiped from the queue on delivery. */
        return send(200, { ok: true, temporaryPassword: temp });
      }

      return send(400, { error: "invalid_action" });
    } catch (e) {
      return send(500, { ok: false, error: "server_error" });
    }
  };
}

export { validShopId, validDate, sha256, demoState, normaliseState };
