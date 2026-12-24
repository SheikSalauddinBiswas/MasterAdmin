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
const LOGO_MA = "data:image/png;base64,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";
const statusBadge = s =>
  `<span class="badge ${esc(s)}">${esc(s[0].toUpperCase() + s.slice(1))}</span>`;
const shopById = id => (data.shops || []).find(s => s.id === id);

/* ---------- render ---------- */
function headerHtml(showLogout) {
  return `<header class="top"><div class="top-in">
    <div class="logo-mark"><img src="${LOGO_MA}" alt="Master Admin"></div>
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
    <div class="hero"><div class="logo-mark"><img src="${LOGO_MA}" alt="Master Admin"></div>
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
