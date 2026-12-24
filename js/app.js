/* MasterKhata Master Admin — md's private dashboard (client software
   er baire). Bangla/English, Day/Night, mobile-first.
   Version format 1.<major>.<minor>: major change 1.1.0, minor 1.0.1. */
"use strict";
const MASTER_VERSION = "1.0.0";
const LS = { lang: "masteradmin_lang", theme: "masteradmin_theme", token: "masteradmin_token" };

const STR = {
  en: {
    title: "Master Admin", sub: "MasterKhata client shops control",
    login: "Login", password: "Master password", loginBtn: "Enter dashboard",
    wrongPassword: "Wrong password — try again",
    setupTitle: "Setup needed", demoPreview: "View demo preview",
    demoBanner: "DEMO preview — sample shops only. Set the env vars below for the real dashboard.",
    demoDataBanner: "Demo data (no database yet) — add DATABASE_URL (or DATABASE_URL_UNPOOLED) in Vercel so shops save permanently.",
    dashboard: "Dashboard", shops: "Shops", requests: "Reset requests", settings: "Settings",
    totalShops: "Total shops", pendingReset: "Pending reset",
    paymentDueSoon: "Payment due soon", overdue: "Overdue",
    dueList: "Payment attention", noDue: "No payment due soon. All good",
    recentRequests: "Pending password reset requests", noRequests: "No pending reset requests",
    addShop: "Add shop", searchShop: "Search shop name / phone / ID…",
    noShops: "No shops yet — add your first client shop.",
    shopName: "Shop name", ownerPhone: "Owner mobile", siteUrl: "Site URL",
    existingId: "Existing Admin Unique ID (optional)",
    existingIdHint: "If the shop software already has an ID in Settings → About, paste it here. Empty = new ID will be created.",
    status: "Status", version: "Version", lastActive: "Last active",
    lastPayment: "Last payment", nextPayment: "Next payment",
    notSet: "Not set", never: "Never", daysLeft: "days left", dueToday: "Due today",
    daysOverdue: "days overdue", suspended: "Suspended", active: "Active",
    suspendShop: "Suspend shop", edit: "Edit", delete: "Delete",
    holdDelete: "Hold 3 seconds to delete", save: "Save", cancel: "Cancel", close: "Close",
    copy: "Copy", copied: "Copied",
    secretTitle: "Shop secret — shown only once",
    secretHint: "Put this in the client shop's Vercel env as MASTERKHATA_SHOP_SECRET. It will not be shown again; only its hash is stored here.",
    rotateSecret: "New secret (rotate)",
    rotateHint: "Old secret stops working immediately. Update the shop env after rotating.",
    approve: "Approve reset", reject: "Reject",
    tempPassword: "Temporary password (empty = auto-generate)",
    tempTitle: "Temporary password — shown only once",
    tempHint: "The shop software will receive it on its next command poll. The user logs in with it and sets a new password.",
    requestFrom: "Request from", admin: "Admin", user: "User",
    logout: "Logout", refresh: "Refresh", loading: "Loading…",
    saved: "Saved", queued: "Saved — command queued for the shop",
    netError: "Could not reach server — check connection and try again",
    sessionExpired: "Session expired — login again",
    about: "About", masterVersion: "Master Admin version",
    persistence: "Database", persistentYes: "Neon connected — data is permanent",
    persistentNo: "No database — demo data only, resets on restart",
    linkGuide: "Link a client shop",
    demoTag: "Demo", reported: "Shop reports", modeMismatch: "Mode mismatch — correction queued",
    allRequests: "All requests", pending: "Pending", approved: "Approved", rejected: "Rejected",
    devices: "Device requests", pendingDevices: "Pending devices",
    deviceReqTitle: "Pending device authorization", noDeviceReq: "No pending device requests",
    acceptDevice: "Accept device", rejectDevice: "Reject", revokeDevice: "Revoke",
    deviceList: "Authorized devices", noDevices: "No devices yet",
    revoked: "Revoked", unknown: "Unknown", deviceOf: "Device",
    rotateForDevice: "Rotate the shop secret once to enable device authorization for this shop.",
    oneDeviceNote: "Accepting a new phone revokes the previous phone for the same ID.",
    deviceLimit: "Admin: 2 devices · Staff: 1 device",
    adminDeviceNote: "Admin can keep 2 authorized devices. Accepting a 3rd phone revokes the oldest one.",
    staffDeviceNote: "Staff can keep 1 authorized device. Accepting a new phone revokes the previous phone.",
    approvedCount: "approved",
    reAllowDevice: "Re-allow device",
    searchDevice: "Search client / device / user…",
    pendingCount: "pending", devicesCount: "devices",
    tapForDevices: "Tap to see devices",
    modeOnlyMaster: "Demo / Testing / Production can only be changed from Master Admin — the shop software cannot change it.",
    backups: "Backup requests", pendingBackup: "Pending backup",
    backupReqTitle: "Pending backup requests", noBackupReq: "No pending backup requests",
    noBackups: "No backup requests yet",
    acceptBackup: "Accept backup", rejectBackup: "Reject",
    backupNote: "Accepting allows ONE backup download within 30 minutes.",
    used: "Used", expired: "Expired", backupExpires: "Approval expires",
    alive: "Alive", stale: "Stale", offline: "Offline",
    checkConnection: "Check connection", checking: "Checking…",
    linkOk: "Link OK", linkFail: "Link problem",
    serverOk: "Server OK", serverFail: "Server problem",
    checkedAt: "Checked", invalidSiteUrl: "Site URL is not valid",
    addShopTitle: "Add client shop", editShopTitle: "Edit shop",
    nameRequired: "Shop name is required",
    setupSteps: [
      "Open this project in Vercel → Settings → Environment Variables (Production).",
      "Add MASTERADMIN_PASSWORD with your own strong password (no default password exists).",
      "Add DATABASE_URL from Neon (DATABASE_URL_UNPOOLED also works) (Storage → Neon → Connect) so shops save permanently.",
      "Optional: MASTERADMIN_SESSION_SECRET, any long random text.",
      "Redeploy, then login here with that password."
    ]
  },
  bn: {
    title: "Master Admin", sub: "MasterKhata client shop control",
    login: "Login", password: "Master password", loginBtn: "Dashboard-এ ঢুকুন",
    wrongPassword: "Password ভুল — আবার চেষ্টা করুন",
    setupTitle: "Setup দরকার", demoPreview: "Demo preview দেখুন",
    demoBanner: "DEMO preview — শুধু sample shop। আসল dashboard-এর জন্য নিচের env var গুলো বসান।",
    demoDataBanner: "Demo data (database এখনো নেই) — Vercel-এ DATABASE_URL (বা DATABASE_URL_UNPOOLED) বসালে shop স্থায়ীভাবে save হবে।",
    dashboard: "Dashboard", shops: "Shop গুলো", requests: "Reset request", settings: "Settings",
    totalShops: "মোট shop", pendingReset: "Pending reset",
    paymentDueSoon: "Payment কাছাকাছি", overdue: "Overdue",
    dueList: "Payment-এ নজর দিন", noDue: "কাছাকাছি payment due নেই। সব ঠিক",
    recentRequests: "Pending password reset request", noRequests: "Pending reset request নেই",
    addShop: "Shop যোগ করুন", searchShop: "Shop নাম / মোবাইল / ID search…",
    noShops: "এখনো shop নেই — প্রথম client shop যোগ করুন।",
    shopName: "Shop-এর নাম", ownerPhone: "Owner মোবাইল", siteUrl: "Site URL",
    existingId: "আগের Admin Unique ID (ঐচ্ছিক)",
    existingIdHint: "Shop software-এর Settings → About-এ ID থাকলে এখানে বসান। খালি রাখলে নতুন ID তৈরি হবে।",
    status: "Status", version: "Version", lastActive: "শেষ active",
    lastPayment: "Last payment", nextPayment: "Next payment",
    notSet: "Set করা নেই", never: "কখনো না", daysLeft: "দিন বাকি", dueToday: "আজকেই due",
    daysOverdue: "দিন overdue", suspended: "Suspended", active: "Active",
    suspendShop: "Shop suspend", edit: "Edit", delete: "Delete",
    holdDelete: "মুছতে ৩ সেকেন্ড চেপে ধরুন", save: "Save", cancel: "Cancel", close: "Close",
    copy: "Copy", copied: "Copy হয়েছে",
    secretTitle: "Shop secret — একবারই দেখাবে",
    secretHint: "Client shop-এর Vercel env-এ MASTERKHATA_SHOP_SECRET হিসেবে বসান। আবার দেখাবে না; এখানে শুধু hash থাকে।",
    rotateSecret: "নতুন secret (rotate)",
    rotateHint: "পুরনো secret সাথে সাথে বন্ধ হয়ে যাবে। Rotate-এর পর shop-এর env update করুন।",
    approve: "Reset approve", reject: "Reject",
    tempPassword: "Temporary password (খালি = auto-generate)",
    tempTitle: "Temporary password — একবারই দেখাবে",
    tempHint: "Shop software পরের command poll-এ এটা পাবে। User এটা দিয়ে login করে নতুন password বসাবে।",
    requestFrom: "Request এসেছে", admin: "Admin", user: "User",
    logout: "Logout", refresh: "Refresh", loading: "Loading…",
    saved: "Save হয়েছে", queued: "Save হয়েছে — shop-এর জন্য command queue হয়েছে",
    netError: "Server-এ পৌঁছানো গেল না — connection দেখে আবার চেষ্টা করুন",
    sessionExpired: "Session শেষ — আবার login করুন",
    about: "About", masterVersion: "Master Admin version",
    persistence: "Database", persistentYes: "Neon connected — data স্থায়ী",
    persistentNo: "Database নেই — শুধু demo data, restart-এ reset হবে",
    linkGuide: "Client shop link করা",
    demoTag: "Demo", reported: "Shop জানাচ্ছে", modeMismatch: "Mode মিলছে না — correction queue হয়েছে",
    allRequests: "সব request", pending: "Pending", approved: "Approved", rejected: "Rejected",
    devices: "Device request", pendingDevices: "Pending device",
    deviceReqTitle: "Pending device authorization", noDeviceReq: "Pending device request নেই",
    acceptDevice: "Device accept করুন", rejectDevice: "Reject", revokeDevice: "Revoke",
    deviceList: "Authorized device", noDevices: "এখনো device নেই",
    revoked: "Revoked", unknown: "Unknown", deviceOf: "Device",
    rotateForDevice: "এই shop-এ device authorization চালু করতে secret একবার rotate করুন।",
    oneDeviceNote: "নতুন phone accept করলে একই ID-র আগের phone-এর authorization চলে যাবে।",
    deviceLimit: "Admin: ২টি device · Staff: ১টি device",
    adminDeviceNote: "Admin ২টি authorized device রাখতে পারবেন। ৩য় phone accept করলে সবচেয়ে পুরনোটার authorization চলে যাবে।",
    staffDeviceNote: "Staff ১টি authorized device রাখতে পারবে। নতুন phone accept করলে আগের phone-এর authorization চলে যাবে।",
    approvedCount: "approved",
    reAllowDevice: "Device আবার allow করুন",
    searchDevice: "Client / device / user search…",
    pendingCount: "pending", devicesCount: "device",
    tapForDevices: "Device দেখতে tap করুন",
    modeOnlyMaster: "Demo / Testing / Production শুধু Master Admin থেকে বদলানো যাবে — shop software থেকে বদলানো যাবে না।",
    backups: "Backup request", pendingBackup: "Pending backup",
    backupReqTitle: "Pending backup request", noBackupReq: "Pending backup request নেই",
    noBackups: "এখনো backup request নেই",
    acceptBackup: "Backup accept করুন", rejectBackup: "Reject",
    backupNote: "Accept করলে ৩০ মিনিটের মধ্যে একবার backup download করতে পারবে।",
    used: "Used", expired: "Expired", backupExpires: "Approval-এর মেয়াদ শেষ",
    alive: "Alive", stale: "Stale", offline: "Offline",
    checkConnection: "Connection check করুন", checking: "Check হচ্ছে…",
    linkOk: "Link ঠিক আছে", linkFail: "Link-এ সমস্যা",
    serverOk: "Server ঠিক আছে", serverFail: "Server-এ সমস্যা",
    checkedAt: "Check করা হয়েছে", invalidSiteUrl: "Site URL ঠিক নেই",
    addShopTitle: "Client shop যোগ করুন", editShopTitle: "Shop edit",
    nameRequired: "Shop-এর নাম দিতেই হবে",
    setupSteps: [
      "Vercel-এ এই project খুলুন → Settings → Environment Variables (Production)।",
      "MASTERADMIN_PASSWORD বসান নিজের শক্ত password দিয়ে (কোনো default password নেই)।",
      "Neon থেকে DATABASE_URL বসান (DATABASE_URL_UNPOOLED হলেও চলবে) (Storage → Neon → Connect), যাতে shop স্থায়ীভাবে save হয়।",
      "ঐচ্ছিক: MASTERADMIN_SESSION_SECRET, যেকোনো লম্বা random লেখা।",
      "Redeploy করে ওই password দিয়ে এখানে login করুন।"
    ]
  }
};

let lang = localStorage.getItem(LS.lang) || "en";
let theme = localStorage.getItem(LS.theme) || "light";
let token = sessionStorage.getItem(LS.token) || "";
let view = "dashboard"; // dashboard | shops | requests | settings
let screen = "loading"; // loading | setup | login | app | demo
let data = null;        // dashboard payload
let searchQ = "";
let deviceSearchQ = "";
let deviceGroupOpen = {}; // "context:shopId" -> bool; unset = pending groups open
let checkResults = {}; // shopId -> last check-shop result
let checkingShop = "";
let tabScrollLeft = 0; // preserved across re-renders so slid tab bar stays put

/* Inline SVG line icons (Lucide-style, same as MasterKhata client) —
   no emoji/tofu glyphs anywhere in the UI. */
const ICONS = {
  home:'<path d="m3 10.5 9-7.5 9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="M9.5 21v-6h5v6"/>',
  store:'<path d="M4 10.5 5.2 4h13.6L20 10.5a3.2 3.2 0 0 1-6.4 0 3.2 3.2 0 0 1-6.4 0A3.2 3.2 0 0 1 4 10.5Z"/><path d="M5.5 13.5V20h13v-6.5M9.5 20v-5h5v5"/>',
  key:'<circle cx="8" cy="15.5" r="4.5"/><path d="m11.2 12.3 8.3-8.3M16.5 7.5l3 3M13.8 10.2l2.2 2.2"/>',
  gear:'<circle cx="12" cy="12" r="3.2"/><path d="M12 2.8v3M12 18.2v3M2.8 12h3M18.2 12h3M5.5 5.5l2.1 2.1M16.4 16.4l2.1 2.1M18.5 5.5l-2.1 2.1M7.6 16.4l-2.1 2.1"/>',
  sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5 5l1.6 1.6M17.4 17.4 19 19M19 5l-1.6 1.6M6.6 17.4 5 19"/>',
  moon:'<path d="M20.5 14.5A8.5 8.5 0 1 1 9.5 3.5a7 7 0 0 0 11 11Z"/>',
  logout:'<path d="M14 4h5.5v16H14"/><path d="m10 8-4 4 4 4M6 12h11"/>',
  lock:'<rect x="5" y="11" width="14" height="9.5" rx="2"/><path d="M8.5 11V8a3.5 3.5 0 0 1 7 0v3"/><circle cx="12" cy="15.8" r="1.3"/>',
  edit:'<path d="M16.5 4.5a2.1 2.1 0 0 1 3 3L8 19l-4 1 1-4L16.5 4.5Z"/>',
  trash:'<path d="M4 7h16M9.5 7V4h5v3M6.5 7l1 13.5h9l1-13.5M10 11v6M14 11v6"/>',
  check:'<path d="m4.5 12.5 5 5 10-11"/>',
  x:'<path d="m6 6 12 12M18 6 6 18"/>',
  card:'<rect x="2.5" y="5.5" width="19" height="13" rx="2.5"/><path d="M2.5 10h19M6 15h4"/>',
  search:'<circle cx="11" cy="11" r="7"/><path d="m20.5 20.5-4.6-4.6"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',
  info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5.5M12 7.6h.01"/>',
  link:'<path d="M10 14a4.5 4.5 0 0 0 6.4 0l3-3a4.5 4.5 0 1 0-6.4-6.4l-1.5 1.5"/><path d="M14 10a4.5 4.5 0 0 0-6.4 0l-3 3a4.5 4.5 0 1 0 6.4 6.4l1.5-1.5"/>',
  refresh:'<path d="M20.5 12a8.5 8.5 0 1 1-2.5-6"/><path d="M20.5 3.5v5h-5"/>',
  phone:'<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/>',
  copy:'<rect x="9" y="9" width="11.5" height="11.5" rx="2.5"/><path d="M5.5 15H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v.5"/>',
  download:'<path d="M12 3.5v11M7.5 10.5 12 15l4.5-4.5M4 19.5h16"/>'
  ,chevron:'<path d="m6 9.5 6 6 6-6"/>'
};
function icon(name, cls) {
  return '<svg class="ic ' + (cls || "") + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICONS[name] || ICONS.info) + '</svg>';
}

const t = k => (STR[lang] && STR[lang][k]) || STR.en[k] || k;
const esc = v => String(v == null ? "" : v).replace(/[&<>"']/g,
  c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

function applyTheme() {
  document.documentElement.dataset.theme = theme;
  document.documentElement.lang = lang === "bn" ? "bn" : "en";
}
function toast(msg) {
  const root = document.getElementById("toastRoot");
  root.innerHTML = `<div class="toast">${esc(msg)}</div>`;
  clearTimeout(toast._h);
  toast._h = setTimeout(() => { root.innerHTML = ""; }, 2600);
}
async function api(action, payload, useToken) {
  const res = await fetch("/api/master", {
    method: "POST",
    headers: { "Content-Type": "application/json",
      ...(useToken && token ? { "x-masteradmin-token": token } : {}) },
    body: JSON.stringify({ action, ...(payload || {}) })
  });
  let out = {};
  try { out = await res.json(); } catch (e) { /* keep {} */ }
  out._status = res.status;
  return out;
}

/* ---------- demo preview data (client-side only, clearly labelled) ---------- */
function demoData() {
  const d = off => { const x = new Date(); x.setDate(x.getDate() + off);
    return x.toISOString().slice(0, 10); };
  const shops = [
    { id: "MK-DEMQ-AAAA", name: "Demo Mobile Shop", ownerPhone: "01XXX-XXXXXX",
      siteUrl: "https://demo-shop.example.com", status: "production",
      reportedStatus: "production", version: "1.0.0", lastPaymentDate: d(-25),
      nextPaymentDate: d(5), lastActiveAt: new Date().toISOString(),
      suspended: false, demo: true },
    { id: "MK-TEST-BBBB", name: "Demo Gadget House", ownerPhone: "01XXX-XXXXXX",
      siteUrl: "https://demo-gadget.example.com", status: "testing",
      reportedStatus: "testing", version: "1.0.0", lastPaymentDate: "",
      nextPaymentDate: d(-3), lastActiveAt: new Date().toISOString(),
      suspended: false, demo: true }
  ];
  return { shops, persistent: false, version: MASTER_VERSION,
    requests: [{ id: "req_demo", shopId: shops[0].id, role: "user",
      username: "Demo Staff", status: "pending",
      createdAt: new Date().toISOString(), demo: true }],
    devices: [{ id: "dev_demo", shopId: shops[0].id, role: "user",
      username: "Demo Staff", deviceId: "demo-device-1", label: "Demo phone",
      status: "pending", ver: 1, requestedAt: new Date().toISOString(),
      approvedAt: "", lastSeen: new Date().toISOString(), demo: true }],
    backupRequests: [{ id: "bak_demo", shopId: shops[0].id, role: "admin",
      username: "Admin", deviceId: "demo-device-1", status: "pending",
      createdAt: new Date().toISOString(), resolvedAt: "", expiresAt: "",
      usedAt: "", demo: true }],
    commands: [], audit: [] };
}

/* ---------- helpers ---------- */
function daysUntil(dateStr) {
  if (!dateStr) return null;
  const [y, m, dd] = dateStr.split("-").map(Number);
  const target = new Date(y, m - 1, dd);
  const today = new Date(); today.setHours(0, 0, 0, 0);
  return Math.round((target - today) / 86400000);
}
function paymentBadge(shop) {
  const n = daysUntil(shop.nextPaymentDate);
  if (n === null) return `<span class="badge grey">${esc(t("notSet"))}</span>`;
  if (n < 0) return `<span class="badge rose">${-n} ${esc(t("daysOverdue"))}</span>`;
  if (n === 0) return `<span class="badge rose">${esc(t("dueToday"))}</span>`;
  if (n <= 7) return `<span class="badge demo">${n} ${esc(t("daysLeft"))}</span>`;
  return `<span class="badge production">${n} ${esc(t("daysLeft"))}</span>`;
}
function fmtDate(s) {
  if (!s) return t("notSet");
  const [y, m, dd] = s.split("-").map(Number);
  return new Date(y, m - 1, dd).toLocaleDateString(
    lang === "bn" ? "bn-BD" : "en-GB",
    { day: "numeric", month: "short", year: "numeric" });
}
function fmtTime(s) {
  if (!s) return t("never");
  const dt = new Date(s);
  if (isNaN(dt)) return s;
  return dt.toLocaleString(lang === "bn" ? "bn-BD" : "en-GB",
    { day: "numeric", month: "short", hour: "numeric", minute: "2-digit" });
}
const statusBadge = s =>
  `<span class="badge ${esc(s)}">${esc(s[0].toUpperCase() + s.slice(1))}</span>`;
const shopById = id => (data.shops || []).find(s => s.id === id);

/* ---------- render ---------- */
function headerHtml(showLogout) {
  return `<header class="top"><div class="top-in">
    <div class="logo-mark">M<b>K</b></div>
    <div><h1>${esc(t("title"))}</h1><div class="sub">${esc(t("sub"))} · v${MASTER_VERSION}</div></div>
    <div class="spacer"></div>
    <button class="icon-btn" data-act="lang" aria-label="Language">${lang === "bn" ? "EN" : "বাং"}</button>
    <button class="icon-btn" data-act="theme" aria-label="Day/Night">${icon(theme === "dark" ? "sun" : "moon")}</button>
    ${showLogout ? `<button class="icon-btn" data-act="logout" aria-label="${esc(t("logout"))}">${icon("logout")}</button>` : ""}
  </div></header>`;
}
function render() {
  applyTheme();
  const app = document.getElementById("app");
  if (screen === "loading") {
    app.innerHTML = headerHtml(false) +
      `<div class="wrap"><div class="empty">${esc(t("loading"))}</div></div>`;
    return;
  }
  if (screen === "setup" || screen === "login") { renderAuth(app); return; }
  renderApp(app);
}
function renderAuth(app) {
  const isSetup = screen === "setup";
  app.innerHTML = `<div class="center-wrap">
    <div style="display:flex;justify-content:flex-end;gap:8px;margin-bottom:12px">
      <button class="btn plain small" data-act="lang">${lang === "bn" ? "English" : "বাংলা"}</button>
      <button class="btn plain small" data-act="theme">${icon(theme === "dark" ? "sun" : "moon")} ${theme === "dark" ? "Day" : "Night"}</button>
    </div>
    <div class="hero"><div class="logo-mark">M<b>K</b></div>
      <h1>${esc(t("title"))}</h1><p>${esc(t("sub"))} · v${MASTER_VERSION}</p></div>
    ${isSetup ? `<div class="card"><h2>${icon("lock")} ${esc(t("setupTitle"))}</h2>
      <ol class="setup-steps">${t("setupSteps").map(s => `<li>${esc(s)}</li>`).join("")}</ol>
      <div class="row-btns"><button class="btn ghost" data-act="demo">${esc(t("demoPreview"))}</button></div>
    </div>` : `<form class="card" id="loginForm"><h2>${icon("lock")} ${esc(t("login"))}</h2>
      <div class="field"><label>${esc(t("password"))}</label>
      <input type="password" id="loginPassword" autocomplete="current-password" required></div>
      <div class="row-btns"><button class="btn" type="submit">${esc(t("loginBtn"))}</button></div>
    </form>`}
  </div>`;
  const form = document.getElementById("loginForm");
  if (form) form.addEventListener("submit", async e => {
    e.preventDefault();
    const pw = document.getElementById("loginPassword").value;
    try {
      const out = await api("login", { password: pw });
      if (out.ok && out.token) {
        token = out.token;
        sessionStorage.setItem(LS.token, token);
        await loadDashboard();
      } else if (out.setupNeeded) { screen = "setup"; render(); }
      else toast(t("wrongPassword"));
    } catch (err) { toast(t("netError")); }
  });
}
function counts() {
  const shops = data.shops || [];
  const pending = (data.requests || []).filter(r => r.status === "pending");
  let dueSoon = 0, overdue = 0;
  for (const s of shops) {
    const n = daysUntil(s.nextPaymentDate);
    if (n !== null && n < 0) overdue++;
    else if (n !== null && n <= 7) dueSoon++;
  }
  return { total: shops.length,
    demo: shops.filter(s => s.status === "demo").length,
    testing: shops.filter(s => s.status === "testing").length,
    production: shops.filter(s => s.status === "production").length,
    pending: pending.length, dueSoon, overdue,
    pendingDevices: (data.devices || []).filter(d => d.status === "pending").length,
    pendingBackup: (data.backupRequests || []).filter(b => b.status === "pending").length };
}
function pulseState(s) {
  const tms = s.lastActiveAt ? Date.parse(s.lastActiveAt) : NaN;
  if (!tms || isNaN(tms)) return "offline";
  const age = Date.now() - tms;
  if (age <= 10 * 60 * 1000) return "alive";
  if (age <= 24 * 60 * 60 * 1000) return "stale";
  return "offline";
}
const pulseDot = s => {
  const st = pulseState(s);
  return `<span class="pulse ${st}" title="${esc(t(st))}" aria-label="${esc(t(st))}"></span>`;
};
function shopCard(s, compact) {
  const mismatch = s.reportedStatus && s.reportedStatus !== s.status;
  return `<div class="card">
    <div class="shop-head">
      <div class="avatar">${esc((s.name || "?").trim()[0].toUpperCase())}</div>
      <div style="flex:1;min-width:0">
        <div class="shop-name">${pulseDot(s)} ${esc(s.name)}
          <span class="badge ${pulseState(s) === "alive" ? "production" : pulseState(s) === "stale" ? "demo" : "rose"}">${esc(t(pulseState(s)))}</span>
          ${s.demo ? `<span class="badge demo">${esc(t("demoTag"))}</span>` : ""}
          ${s.suspended ? `<span class="badge rose">${esc(t("suspended"))}</span>` : ""}</div>
        <div class="shop-meta mono">${esc(s.id)}</div>
        <div class="shop-meta">${esc(s.ownerPhone || "")}${s.siteUrl ? " · " + esc(s.siteUrl) : ""}</div>
      </div>${statusBadge(s.status)}
    </div>
    <div class="kv">
      <div><div class="k">${esc(t("version"))}</div><div class="v">${esc(s.version || "—")}</div></div>
      <div><div class="k">${esc(t("lastActive"))}</div><div class="v">${esc(fmtTime(s.lastActiveAt))}</div></div>
      <div><div class="k">${esc(t("lastPayment"))}</div><div class="v">${esc(fmtDate(s.lastPaymentDate))}</div></div>
      <div><div class="k">${esc(t("nextPayment"))}</div><div class="v">${esc(fmtDate(s.nextPaymentDate))} ${paymentBadge(s)}</div></div>
    </div>
    ${mismatch ? `<div class="banner" style="margin-top:10px">${esc(t("reported"))}: ${esc(s.reportedStatus)} — ${esc(t("modeMismatch"))}</div>` : ""}
    ${compact ? "" : `
    ${deviceGroupsHtml((data.devices || []).filter(d => d.shopId === s.id), "shop", true)}
    <div class="pills">${["demo", "testing", "production"].map(m =>
      `<button class="pill ${s.status === m ? "on-" + m : ""}"
        data-act="set-status" data-id="${esc(s.id)}" data-mode="${m}">${m[0].toUpperCase() + m.slice(1)}</button>`).join("")}
    </div>
    <div class="sub" style="margin-top:6px">${esc(t("modeOnlyMaster"))}</div>
    <div class="toggle-row"><span>${esc(t("suspendShop"))}</span>
      <button class="toggle ${s.suspended ? "on" : ""}" data-act="toggle-suspend" data-id="${esc(s.id)}"
        aria-label="${esc(t("suspendShop"))}"><span class="knob"></span>
        <span class="t-txt">${s.suspended ? "ON" : "OFF"}</span></button></div>
    ${(() => { const r = checkResults[s.id]; return r ? `<div class="banner ${r.linkOk && r.serverOk ? "teal" : "rose"}" style="margin-top:10px">
      ${esc(r.error === "invalid_site_url" ? t("invalidSiteUrl")
        : (r.linkOk ? t("linkOk") : t("linkFail")) + " (" + r.linkMs + "ms) · " +
          (r.serverOk ? t("serverOk") : t("serverFail")) + " (" + r.serverMs + "ms)")}
      <br>${esc(t("lastActive"))}: ${esc(fmtTime(r.lastActiveAt))} · ${esc(t("checkedAt"))}: ${esc(fmtTime(r.checkedAt))}</div>` : ""; })()}
    <div class="row-btns">
      <button class="btn ghost" data-act="check-shop" data-id="${esc(s.id)}" ${checkingShop === s.id ? "disabled" : ""}>${icon("refresh")} ${esc(checkingShop === s.id ? t("checking") : t("checkConnection"))}</button>
    </div>
    <div class="row-btns">
      <button class="btn ghost" data-act="edit-shop" data-id="${esc(s.id)}">${icon("edit")} ${esc(t("edit"))}</button>
      <button class="btn danger hold" data-hold="delete-shop" data-id="${esc(s.id)}">
        <span class="fill"></span>${icon("trash")} ${esc(t("delete"))}</button>
    </div>`}
  </div>`;
}
function deviceCard(d, nested) {
  const shop = shopById(d.shopId);
  const limit = d.role === "admin" ? 2 : 1;
  const approvedN = (data.devices || []).filter(x => x.shopId === d.shopId &&
    x.role === d.role && x.username === d.username &&
    x.status === "approved").length;
  const badgeCls = d.status === "pending" ? "violet blink-badge" : d.status === "approved" ? "production" : "rose";
  return `<div class="${nested ? "device-item" : "card"}">
    <div class="shop-head">
      <div class="avatar violet">${icon("phone")}</div>
      <div style="flex:1;min-width:0">
        <div class="device-model">${esc(d.label || d.deviceId)}
          ${d.demo ? `<span class="badge demo">${esc(t("demoTag"))}</span>` : ""}</div>
        <div class="shop-meta device-who">${esc(d.role === "admin" ? t("admin") : t("user"))} · ${esc(d.username)}${nested ? "" : " · " + esc(shop ? shop.name : d.shopId)}</div>
        <div class="shop-meta">${esc(fmtTime(d.requestedAt))} · ${approvedN}/${limit} ${esc(t("approvedCount"))} · ${esc(t("deviceLimit"))}</div>
      </div>
      <span class="badge ${badgeCls}">${esc(t(d.status) || d.status)}</span>
    </div>
    ${shop && !shop.deviceAuthReady && d.status === "pending"
      ? `<div class="banner" style="margin-top:10px">${esc(t("rotateForDevice"))}</div>` : ""}
    ${d.status === "pending" ? `<div class="sub" style="margin-top:8px">${esc(t(d.role === "admin" ? "adminDeviceNote" : "staffDeviceNote"))}</div>
    <div class="row-btns">
      <button class="btn" data-act="accept-device" data-id="${esc(d.id)}">${icon("check")} ${esc(t("acceptDevice"))}</button>
      <button class="btn danger" data-act="reject-device" data-id="${esc(d.id)}">${icon("x")} ${esc(t("rejectDevice"))}</button>
    </div>` : d.status === "approved" ? `<div class="row-btns">
      <button class="btn danger" data-act="revoke-device" data-id="${esc(d.id)}">${icon("x")} ${esc(t("revokeDevice"))}</button>
    </div>` : `<div class="row-btns">
      <button class="btn" data-act="accept-device" data-id="${esc(d.id)}">${icon("check")} ${esc(t("reAllowDevice"))}</button>
    </div>`}
  </div>`;
}

/* Devices grouped under each client/shop as a dropdown accordion, so
   the list stays short when there are many clients (md). Pending groups
   auto-expand; tapping the client name toggles. */
function deviceGroupsHtml(devices, context, inShopCard) {
  if (!devices.length) return "";
  const groups = new Map();
  for (const d of devices) {
    if (!groups.has(d.shopId)) groups.set(d.shopId, []);
    groups.get(d.shopId).push(d);
  }
  const order = { pending: 0, approved: 1, rejected: 2, revoked: 3 };
  const sorted = [...groups.entries()].sort((a, b) => {
    const pa = a[1].some(d => d.status === "pending") ? 0 : 1;
    const pb = b[1].some(d => d.status === "pending") ? 0 : 1;
    if (pa !== pb) return pa - pb;
    const na = (shopById(a[0]) || {}).name || a[0];
    const nb = (shopById(b[0]) || {}).name || b[0];
    return na.localeCompare(nb);
  });
  return sorted.map(([shopId, devs]) => {
    const shop = shopById(shopId);
    const pendingN = devs.filter(d => d.status === "pending").length;
    const approvedN = devs.filter(d => d.status === "approved").length;
    const key = context + ":" + shopId;
    const searching = context === "devices" && deviceSearchQ.trim();
    const open = searching ? true
      : (key in deviceGroupOpen ? deviceGroupOpen[key] : pendingN > 0);
    const items = [...devs].sort((a, b) =>
      (order[a.status] ?? 9) - (order[b.status] ?? 9) ||
      String(b.requestedAt || "").localeCompare(String(a.requestedAt || "")));
    return `<div class="${inShopCard ? "device-group in-shop" : "card device-group"}">
      <button type="button" class="device-group-head" data-act="toggle-device-group"
        data-key="${esc(key)}" data-pending="${pendingN}" aria-expanded="${open}">
        <span class="avatar">${esc(((shop && shop.name) || "?").trim()[0].toUpperCase())}</span>
        <span class="dg-main">
          <span class="shop-name">${esc(shop ? shop.name : shopId)}</span>
          <span class="shop-meta">${devs.length} ${esc(t("devicesCount"))} · ${approvedN} ${esc(t("approvedCount"))}${open ? "" : " · " + esc(t("tapForDevices"))}</span>
        </span>
        ${pendingN ? `<span class="badge violet blink-badge">${pendingN} ${esc(t("pendingCount"))}</span>` : ""}
        <span class="dg-chev ${open ? "open" : ""}">${icon("chevron")}</span>
      </button>
      ${open ? `<div class="device-group-body">${items.map(d => deviceCard(d, true)).join("")}</div>` : ""}
    </div>`;
  }).join("");
}
function backupCard(b) {
  const shop = shopById(b.shopId);
  const badgeCls = b.status === "pending" ? "orange blink-badge" : b.status === "approved" ? "production" : "rose";
  return `<div class="card">
    <div class="shop-head">
      <div class="avatar orange">${icon("download")}</div>
      <div style="flex:1;min-width:0">
        <div class="shop-name">${esc(b.role === "admin" ? t("admin") : t("user"))} · ${esc(b.username)}
          ${b.demo ? `<span class="badge demo">${esc(t("demoTag"))}</span>` : ""}</div>
        <div class="shop-meta">${esc(shop ? shop.name : b.shopId)} · ${esc(fmtTime(b.createdAt))}</div>
        ${b.status === "approved" && b.expiresAt
          ? `<div class="shop-meta">${esc(t("backupExpires"))}: ${esc(fmtTime(b.expiresAt))}</div>` : ""}
      </div>
      <span class="badge ${badgeCls}">${esc(t(b.status) || b.status)}</span>
    </div>
    ${b.status === "pending" ? `<div class="sub" style="margin-top:8px">${esc(t("backupNote"))}</div>
    <div class="row-btns">
      <button class="btn" data-act="accept-backup" data-id="${esc(b.id)}">${icon("check")} ${esc(t("acceptBackup"))}</button>
      <button class="btn danger" data-act="reject-backup" data-id="${esc(b.id)}">${icon("x")} ${esc(t("rejectBackup"))}</button>
    </div>` : ""}
  </div>`;
}
function requestCard(r) {
  const shop = shopById(r.shopId);
  return `<div class="card">
    <div class="shop-head">
      <div class="avatar pink">${icon("key")}</div>
      <div style="flex:1;min-width:0">
        <div class="shop-name">${esc(r.role === "admin" ? t("admin") : t("user"))} · ${esc(r.username)}
          ${r.demo ? `<span class="badge demo">${esc(t("demoTag"))}</span>` : ""}</div>
        <div class="shop-meta">${esc(t("requestFrom"))}: ${esc(shop ? shop.name : r.shopId)} · ${esc(fmtTime(r.createdAt))}</div>
      </div>
      <span class="badge ${r.status === "pending" ? "pink blink-badge" : r.status === "approved" ? "production" : "rose"}">${esc(t(r.status))}</span>
    </div>
    ${r.status === "pending" ? `<div class="row-btns">
      <button class="btn" data-act="approve" data-id="${esc(r.id)}">${icon("check")} ${esc(t("approve"))}</button>
      <button class="btn danger" data-act="reject" data-id="${esc(r.id)}">${icon("x")} ${esc(t("reject"))}</button>
    </div>` : ""}
  </div>`;
}
function renderApp(app) {
  const c = counts();
  const pending = (data.requests || []).filter(r => r.status === "pending");
  let body = "";
  if (screen === "demo") body += `<div class="banner">${esc(t("demoBanner"))}</div>`;
  else if (!data.persistent) body += `<div class="banner">${esc(t("demoDataBanner"))}</div>`;

  if (view === "dashboard") {
    const attention = (data.shops || []).filter(s => {
      const n = daysUntil(s.nextPaymentDate); return n !== null && n <= 7;
    }).sort((a, b) => daysUntil(a.nextPaymentDate) - daysUntil(b.nextPaymentDate));
    body += `<div class="grid2">
      <div class="stat teal"><div class="stat-ic">${icon("store")}</div><div class="num">${c.total}</div><div class="lbl">${esc(t("totalShops"))}</div></div>
      <div class="stat pink ${c.pending ? "has-pending" : ""}"><div class="stat-ic">${icon("key")}</div><div class="num">${c.pending}</div><div class="lbl">${esc(t("pendingReset"))}</div></div>
      <div class="stat violet ${c.pendingDevices ? "has-pending" : ""}"><div class="stat-ic">${icon("phone")}</div><div class="num">${c.pendingDevices}</div><div class="lbl">${esc(t("pendingDevices"))}</div></div>
      <div class="stat orange ${c.pendingBackup ? "has-pending" : ""}"><div class="stat-ic">${icon("download")}</div><div class="num">${c.pendingBackup}</div><div class="lbl">${esc(t("pendingBackup"))}</div></div>
      <div class="stat amber"><div class="stat-ic">${icon("info")}</div><div class="num">${c.demo}</div><div class="lbl">Demo</div></div>
      <div class="stat indigo"><div class="stat-ic">${icon("refresh")}</div><div class="num">${c.testing}</div><div class="lbl">Testing</div></div>
      <div class="stat green"><div class="stat-ic">${icon("check")}</div><div class="num">${c.production}</div><div class="lbl">Production</div></div>
      <div class="stat red ${c.overdue ? "has-pending" : ""}"><div class="stat-ic">${icon("card")}</div><div class="num">${c.dueSoon + c.overdue}</div>
        <div class="lbl">${esc(t("paymentDueSoon"))} · ${c.overdue} ${esc(t("overdue"))}</div></div>
    </div>
    <div class="card"><h2 class="c-red">${icon("card")} ${esc(t("dueList"))}</h2>
      ${attention.length ? attention.map(s => shopCard(s, true)).join("")
        : `<div class="empty">${esc(t("noDue"))}</div>`}</div>
    <div class="card"><h2 class="c-violet">${icon("phone")} ${esc(t("deviceReqTitle"))}</h2>
      ${(data.devices || []).filter(d => d.status === "pending").length
        ? deviceGroupsHtml((data.devices || []).filter(d => d.status === "pending"), "dashboard", true)
        : `<div class="empty">${esc(t("noDeviceReq"))}</div>`}</div>
    <div class="card"><h2 class="c-orange">${icon("download")} ${esc(t("backupReqTitle"))}</h2>
      ${(data.backupRequests || []).filter(b => b.status === "pending").length
        ? (data.backupRequests || []).filter(b => b.status === "pending").map(backupCard).join("")
        : `<div class="empty">${esc(t("noBackupReq"))}</div>`}</div>
    <div class="card"><h2 class="c-pink">${icon("key")} ${esc(t("recentRequests"))}</h2>
      ${pending.length ? pending.map(requestCard).join("")
        : `<div class="empty">${esc(t("noRequests"))}</div>`}</div>`;
  } else if (view === "shops") {
    const q = searchQ.trim().toLowerCase();
    const list = (data.shops || []).filter(s => !q ||
      (s.name + " " + s.ownerPhone + " " + s.id + " " + s.siteUrl).toLowerCase().includes(q));
    body += `<div class="search"><span class="s-ico">${icon("search")}</span>
      <input id="shopSearch" placeholder="${esc(t("searchShop"))}" value="${esc(searchQ)}"></div>
      ${list.length ? list.map(s => shopCard(s)).join("")
        : `<div class="card"><div class="empty">${esc(t("noShops"))}</div></div>`}
      <button class="fab" data-act="add-shop">${icon("plus")} ${esc(t("addShop"))}</button>`;
  } else if (view === "devices") {
    const q = deviceSearchQ.trim().toLowerCase();
    const all = (data.devices || []).filter(d => {
      if (!q) return true;
      const shop = shopById(d.shopId);
      return ((shop ? shop.name + " " + shop.id : d.shopId) + " " +
        (d.label || "") + " " + d.username + " " + d.role + " " + d.status)
        .toLowerCase().includes(q);
    });
    body += `<div class="search"><span class="s-ico">${icon("search")}</span>
      <input id="deviceSearch" placeholder="${esc(t("searchDevice"))}" value="${esc(deviceSearchQ)}"></div>` +
      (all.length ? deviceGroupsHtml(all, "devices")
        : `<div class="card"><div class="empty">${esc(t("noDevices"))}</div></div>`);
  } else if (view === "backups") {
    const all = data.backupRequests || [];
    body += all.length ? all.map(backupCard).join("")
      : `<div class="card"><div class="empty">${esc(t("noBackups"))}</div></div>`;
  } else if (view === "requests") {
    const all = data.requests || [];
    body += all.length ? all.map(requestCard).join("")
      : `<div class="card"><div class="empty">${esc(t("noRequests"))}</div></div>`;
  } else {
    body += `<div class="card"><h2>${icon("info")} ${esc(t("about"))}</h2>
      <div class="kv">
        <div><div class="k">${esc(t("masterVersion"))}</div><div class="v">${MASTER_VERSION}</div></div>
        <div><div class="k">${esc(t("persistence"))}</div>
          <div class="v">${esc(data.persistent ? t("persistentYes") : t("persistentNo"))}</div></div>
      </div></div>
    <div class="card"><h2>${icon("link")} ${esc(t("linkGuide"))}</h2>
      <ol class="setup-steps">
        <li>${lang === "bn" ? "এখানে shop add করুন — Admin Unique ID আর shop secret পাবেন (secret একবারই দেখাবে)।"
          : "Add the shop here — you get its Admin Unique ID and shop secret (shown once)."}</li>
        <li>${lang === "bn" ? "Client shop-এর Vercel env-এ বসান:" : "In the client shop's Vercel env set:"}
          <br><code>MASTERKHATA_API_KEY</code> (${lang === "bn" ? "আগে এটা" : "set this first"})
          <br><code>MASTERKHATA_MASTER_URL</code> = <span class="mono">https://&lt;master-domain&gt;/api/master</span>
          <br><code>MASTERKHATA_SHOP_SECRET</code> = ${lang === "bn" ? "dashboard থেকে পাওয়া secret" : "the secret from this dashboard"}</li>
        <li>${lang === "bn" ? "Shop site redeploy করুন — heartbeat আসলেই Last active update হবে।"
          : "Redeploy the shop site — Last active updates when its heartbeat arrives."}</li>
      </ol></div>
    <div class="card"><div class="row-btns" style="margin-top:0">
      <button class="btn ghost" data-act="refresh">${icon("refresh")} ${esc(t("refresh"))}</button>
      <button class="btn danger" data-act="logout">${icon("logout")} ${esc(t("logout"))}</button>
    </div></div>`;
  }

  const prevTabs = app.querySelector(".tabs");
  if (prevTabs) tabScrollLeft = prevTabs.scrollLeft;
  app.innerHTML = headerHtml(screen !== "demo") + `<div class="wrap">
    <nav class="tabs">
      ${[["dashboard", "home", t("dashboard")], ["shops", "store", t("shops")],
         ["requests", "key", t("requests")], ["devices", "phone", t("devices")],
         ["backups", "download", t("backups")],
         ["settings", "gear", t("settings")]]
        .map(([v, ic, label]) => `<button class="tab tab-${v} ${view === v ? "on" : ""} ${(v === "requests" && c.pending) || (v === "devices" && c.pendingDevices) || (v === "backups" && c.pendingBackup) ? "has-pending" : ""}" data-act="tab" data-view="${v}" aria-current="${view === v ? "page" : "false"}">
          ${icon(ic)} ${esc(label)}${v === "requests" && c.pending ? `<span class="n">${c.pending}</span>` : ""}${v === "devices" && c.pendingDevices ? `<span class="n">${c.pendingDevices}</span>` : ""}${v === "backups" && c.pendingBackup ? `<span class="n">${c.pendingBackup}</span>` : ""}</button>`).join("")}
    </nav>${body}</div>`;
  const tabsEl = app.querySelector(".tabs");
  if (tabsEl) {
    tabsEl.scrollLeft = tabScrollLeft;
    tabsEl.addEventListener("scroll", () => { tabScrollLeft = tabsEl.scrollLeft; }, { passive: true });
    const onTab = tabsEl.querySelector(".tab.on");
    if (onTab) { // keep selected tab fully visible without jumping to first
      const left = onTab.offsetLeft, right = left + onTab.offsetWidth;
      if (left < tabsEl.scrollLeft) tabsEl.scrollLeft = left - 4;
      else if (right > tabsEl.scrollLeft + tabsEl.clientWidth)
        tabsEl.scrollLeft = right - tabsEl.clientWidth + 4;
      tabScrollLeft = tabsEl.scrollLeft;
    }
  }
  [["shopSearch", v => { searchQ = v; }],
   ["deviceSearch", v => { deviceSearchQ = v; }]].forEach(([id, set]) => {
    const search = document.getElementById(id);
    if (search) search.addEventListener("input", () => {
      set(search.value);
      const pos = search.selectionStart;
      render();
      const again = document.getElementById(id);
      if (again) { again.focus(); again.setSelectionRange(pos, pos); }
    });
  });
}

/* ---------- sheets ---------- */
function openSheet(html) {
  document.getElementById("sheetRoot").innerHTML =
    `<div class="sheet-back" data-act="sheet-back"><div class="sheet">
       <div class="grab"></div>${html}</div></div>`;
}
function closeSheet() { document.getElementById("sheetRoot").innerHTML = ""; }
function shopFormSheet(shop) {
  const isEdit = !!shop;
  const s = shop || { name: "", ownerPhone: "", siteUrl: "", status: "demo",
    lastPaymentDate: "", nextPaymentDate: "" };
  openSheet(`<h2>${icon(isEdit ? "edit" : "store")} ${esc(t(isEdit ? "editShopTitle" : "addShopTitle"))}</h2>
    ${isEdit ? `<div class="sub mono">${esc(s.id)}</div>` : ""}
    <form id="shopForm">
      <div class="field"><label>${esc(t("shopName"))} *</label>
        <input id="fName" value="${esc(s.name)}" required></div>
      <div class="field"><label>${esc(t("ownerPhone"))}</label>
        <input id="fPhone" value="${esc(s.ownerPhone)}" inputmode="tel"></div>
      <div class="field"><label>${esc(t("siteUrl"))}</label>
        <input id="fUrl" value="${esc(s.siteUrl)}" inputmode="url" placeholder="https://…"></div>
      ${isEdit ? "" : `<div class="field"><label>${esc(t("existingId"))}</label>
        <input id="fExistingId" class="mono" placeholder="MK-XXXX-XXXX">
        <div class="sub">${esc(t("existingIdHint"))}</div></div>`}
      <div class="field"><label>${esc(t("status"))}</label>
        <div class="pills" id="fStatusPills">${["demo", "testing", "production"].map(m =>
          `<button type="button" class="pill ${s.status === m ? "on-" + m : ""}" data-mode="${m}">
            ${m[0].toUpperCase() + m.slice(1)}</button>`).join("")}</div></div>
      <div class="grid2">
        <div class="field"><label>${esc(t("lastPayment"))}</label>
          <input type="date" id="fLastPay" value="${esc(s.lastPaymentDate || "")}"></div>
        <div class="field"><label>${esc(t("nextPayment"))}</label>
          <input type="date" id="fNextPay" value="${esc(s.nextPaymentDate || "")}"></div>
      </div>
      ${isEdit ? `<div class="field"><label>${esc(t("rotateSecret"))}</label>
        <div class="sub">${esc(t("rotateHint"))}</div>
        <div class="row-btns"><button type="button" class="btn plain" id="rotateBtn">${icon("refresh")} ${esc(t("rotateSecret"))}</button></div></div>` : ""}
      <div class="row-btns">
        <button type="button" class="btn plain" data-act="close-sheet">${esc(t("cancel"))}</button>
        <button type="submit" class="btn">${esc(t("save"))}</button>
      </div>
    </form>`);
  let mode = s.status;
  document.querySelectorAll("#fStatusPills .pill").forEach(p =>
    p.addEventListener("click", () => {
      mode = p.dataset.mode;
      document.querySelectorAll("#fStatusPills .pill").forEach(x =>
        x.className = "pill" + (x.dataset.mode === mode ? " on-" + mode : ""));
    }));
  const rotateBtn = document.getElementById("rotateBtn");
  if (rotateBtn) rotateBtn.addEventListener("click", async () => {
    if (screen === "demo") return toast(t("demoBanner"));
    const out = await mutate("rotate-secret", { shopId: s.id });
    if (out && out.shopSecret) secretSheet(s, out.shopSecret);
  });
  document.getElementById("shopForm").addEventListener("submit", async e => {
    e.preventDefault();
    const name = document.getElementById("fName").value.trim();
    if (!name) return toast(t("nameRequired"));
    const payload = { name,
      ownerPhone: document.getElementById("fPhone").value.trim(),
      siteUrl: document.getElementById("fUrl").value.trim(),
      status: mode,
      lastPaymentDate: document.getElementById("fLastPay").value,
      nextPaymentDate: document.getElementById("fNextPay").value };
    if (screen === "demo") { closeSheet(); return toast(t("demoBanner")); }
    if (isEdit) {
      const out = await mutate("update-shop", { shopId: s.id, ...payload });
      if (out) { closeSheet(); toast(t("queued")); }
    } else {
      payload.existingId = document.getElementById("fExistingId").value.trim().toUpperCase();
      const out = await mutate("add-shop", payload);
      if (out && out.shop) secretSheet(out.shop, out.shopSecret);
    }
  });
}
function secretSheet(shop, secret) {
  openSheet(`<h2>${icon("lock")} ${esc(t("secretTitle"))}</h2>
    <div class="sub">${esc(shop.name)} · <span class="mono">${esc(shop.id)}</span></div>
    <div class="secret-box mono">${esc(secret)}</div>
    <p class="sub">${esc(t("secretHint"))}</p>
    <div class="row-btns">
      <button class="btn ghost" data-copy="${esc(secret)}">${icon("copy")} ${esc(t("copy"))}</button>
      <button class="btn" data-act="close-sheet">${esc(t("close"))}</button>
    </div>`);
}
function approveSheet(reqRow) {
  const shop = shopById(reqRow.shopId);
  openSheet(`<h2>${icon("key")} ${esc(t("approve"))}</h2>
    <div class="sub">${esc(shop ? shop.name : reqRow.shopId)} ·
      ${esc(reqRow.role === "admin" ? t("admin") : t("user"))} · ${esc(reqRow.username)}</div>
    <form id="approveForm">
      <div class="field"><label>${esc(t("tempPassword"))}</label>
        <input id="fTemp" class="mono" autocomplete="off"></div>
      <div class="row-btns">
        <button type="button" class="btn plain" data-act="close-sheet">${esc(t("cancel"))}</button>
        <button type="submit" class="btn">${icon("check")} ${esc(t("approve"))}</button>
      </div>
    </form>`);
  document.getElementById("approveForm").addEventListener("submit", async e => {
    e.preventDefault();
    if (screen === "demo") { closeSheet(); return toast(t("demoBanner")); }
    const temp = document.getElementById("fTemp").value.trim();
    const out = await mutate("approve-reset",
      { requestId: reqRow.id, temporaryPassword: temp });
    if (out && out.temporaryPassword) {
      openSheet(`<h2>${icon("key")} ${esc(t("tempTitle"))}</h2>
        <div class="secret-box mono">${esc(out.temporaryPassword)}</div>
        <p class="sub">${esc(t("tempHint"))}</p>
        <div class="row-btns">
          <button class="btn ghost" data-copy="${esc(out.temporaryPassword)}">${icon("copy")} ${esc(t("copy"))}</button>
          <button class="btn" data-act="close-sheet">${esc(t("close"))}</button>
        </div>`);
    }
  });
}

/* ---------- data flow ---------- */
async function loadDashboard() {
  try {
    const out = await api("dashboard", {}, true);
    if (out.ok) { data = out; screen = "app"; render(); return true; }
    if (out._status === 401) {
      token = ""; sessionStorage.removeItem(LS.token);
      screen = out.setupNeeded ? "setup" : "login"; render(); return false;
    }
    toast(t("netError")); return false;
  } catch (e) { toast(t("netError")); return false; }
}
async function mutate(action, payload) {
  try {
    const out = await api(action, payload, true);
    if (out.ok) { await loadDashboard(); return out; }
    if (out._status === 401) { toast(t("sessionExpired")); await loadDashboard(); }
    else toast(t("netError") + (out.error ? " (" + out.error + ")" : ""));
    return null;
  } catch (e) { toast(t("netError")); return null; }
}

/* ---------- events ---------- */
document.addEventListener("click", async e => {
  const copyBtn = e.target.closest("[data-copy]");
  if (copyBtn) {
    try { await navigator.clipboard.writeText(copyBtn.dataset.copy); toast(t("copied")); }
    catch (err) { toast(copyBtn.dataset.copy); }
    return;
  }
  const el = e.target.closest("[data-act]");
  if (!el) return;
  const act = el.dataset.act;
  if (act === "lang") {
    lang = lang === "bn" ? "en" : "bn";
    localStorage.setItem(LS.lang, lang); render();
  } else if (act === "theme") {
    theme = theme === "dark" ? "light" : "dark";
    localStorage.setItem(LS.theme, theme); render();
  } else if (act === "demo") {
    data = demoData(); screen = "demo"; view = "dashboard"; render();
  } else if (act === "logout") {
    token = ""; sessionStorage.removeItem(LS.token); data = null;
    screen = "login"; render();
  } else if (act === "tab") { view = el.dataset.view; render(); window.scrollTo(0, 0); }
  else if (act === "refresh") { if (screen !== "demo") loadDashboard(); }
  else if (act === "sheet-back") { if (e.target === el) closeSheet(); }
  else if (act === "close-sheet") closeSheet();
  else if (act === "check-shop") {
    if (screen === "demo") return toast(t("demoBanner"));
    checkingShop = el.dataset.id; render();
    const out = await mutate("check-shop", { shopId: el.dataset.id });
    checkingShop = "";
    if (out) checkResults[el.dataset.id] = out;
    render();
  }
  else if (act === "toggle-device-group") {
    const key = el.dataset.key;
    const cur = key in deviceGroupOpen ? deviceGroupOpen[key]
      : Number(el.dataset.pending || 0) > 0;
    deviceGroupOpen[key] = !cur;
    render();
  }
  else if (act === "add-shop") shopFormSheet(null);
  else if (act === "edit-shop") shopFormSheet(shopById(el.dataset.id));
  else if (act === "set-status") {
    if (screen === "demo") return toast(t("demoBanner"));
    const out = await mutate("update-shop",
      { shopId: el.dataset.id, status: el.dataset.mode });
    if (out) toast(t("queued"));
  } else if (act === "toggle-suspend") {
    if (screen === "demo") return toast(t("demoBanner"));
    const s = shopById(el.dataset.id);
    const out = await mutate("update-shop",
      { shopId: s.id, suspended: !s.suspended });
    if (out) toast(t("queued"));
  } else if (act === "accept-device" || act === "reject-device" || act === "revoke-device") {
    if (screen === "demo") return toast(t("demoBanner"));
    const map = { "accept-device": "approve-device", "reject-device": "reject-device", "revoke-device": "revoke-device" };
    const out = await mutate(map[act], { deviceId: el.dataset.id });
    if (out) toast(out.deviceAuthReady === false ? t("rotateForDevice") : t("saved"));
  } else if (act === "accept-backup" || act === "reject-backup") {
    if (screen === "demo") return toast(t("demoBanner"));
    const out = await mutate(act === "accept-backup" ? "approve-backup" : "reject-backup",
      { requestId: el.dataset.id });
    if (out) toast(t("saved"));
  } else if (act === "approve") {
    approveSheet((data.requests || []).find(r => r.id === el.dataset.id));
  } else if (act === "reject") {
    if (screen === "demo") return toast(t("demoBanner"));
    const out = await mutate("reject-reset", { requestId: el.dataset.id });
    if (out) toast(t("saved"));
  }
});
/* 3-second hold-to-delete (same rule as client software) */
let holdTimer = null;
document.addEventListener("pointerdown", e => {
  const el = e.target.closest("[data-hold]");
  if (!el) return;
  el.classList.add("holding");
  holdTimer = setTimeout(async () => {
    el.classList.remove("holding");
    if (screen === "demo") return toast(t("demoBanner"));
    const out = await mutate("delete-shop", { shopId: el.dataset.id });
    if (out) toast(t("saved"));
  }, 3000);
});
["pointerup", "pointerleave", "pointercancel"].forEach(ev =>
  document.addEventListener(ev, e => {
    const el = e.target.closest && e.target.closest("[data-hold]");
    if (el && holdTimer) {
      const wasHolding = el.classList.contains("holding");
      clearTimeout(holdTimer); holdTimer = null;
      el.classList.remove("holding");
      if (wasHolding && ev === "pointerup") toast(t("holdDelete"));
    }
  }));

/* ---------- boot ---------- */
(async function boot() {
  applyTheme(); render();
  try {
    const out = await api("setup-status", {});
    if (out.setupNeeded) { screen = "setup"; render(); return; }
    if (token && await loadDashboard()) return;
    screen = "login"; render();
  } catch (e) {
    /* API unreachable (e.g. opened as a local file): demo preview. */
    data = demoData(); screen = "demo"; render();
  }
})();
