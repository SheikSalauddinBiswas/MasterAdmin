# MasterKhata Master Admin 🔐

**md-এর private dashboard** — client MasterKhata software/site-এর ভিতরে এটা **নেই**,
শুধু md-এর কাছে থাকবে। এক dashboard থেকে একই software-এর অনেকগুলো client shop
link/control করা যাবে: license mode (Demo / Testing / Production), payment date,
active/suspended, আর admin/user **password reset request** approve করা।

Client shop থেকে শুধু heartbeat (Admin Unique ID, version, status, shop name),
password reset request আর command poll আসে — **stock/customer/NID data এখানে কখনো আসে না।**

## Features

- **Master login** — password server-side check (`MASTERADMIN_PASSWORD` env),
  signed session token (12 ঘণ্টা)। **কোনো default password নেই** — env না বসালে
  setup instruction দেখাবে, dashboard data কেউ পাবে না।
- **Dashboard** — মোট shop, Demo/Testing/Production কয়টা, payment due soon/overdue,
  pending password reset request এক নজরে।
- **Shops** — add (নাম, owner মোবাইল, site URL; আগের Admin Unique ID থাকলে বসানো যাবে,
  না হলে auto `MK-XXXX-XXXX` তৈরি হবে) + **shop secret একবারই দেখাবে**
  (এখানে শুধু SHA-256 hash থাকে), search, mode pill, version, last/next payment
  (দিন বাকি/overdue badge), last active, suspend toggle (সবুজ ON/লাল OFF),
  edit, secret rotate, **৩ সেকেন্ড hold delete**।
- **Password reset** — client login page-এর Forgot password থেকে request এখানে আসে;
  approve করলে temporary password (নিজে বসানো বা auto-generate) **একবার দেখাবে** আর
  shop-এর command queue-তে যাবে; shop poll করে নিলেই queue থেকে **মুছে যাবে**।
  Reject-ও করা যাবে। Master কখনো কারো আসল password দেখে না।
- **Command queue** — mode/payment date/suspend বদলালে shop-এর জন্য command queue হয়,
  shop পরের poll-এ apply করে। Shop-এর mode drift হলে heartbeat-এই correction queue হয়।
- **বাংলা/English, Day/Night**, mobile-first premium teal design (client software-এর মতোই)।
- Version `1.<major>.<minor>` — major change-এ 1.1.0, minor-এ 1.0.1। বর্তমান **1.0.0**।

## Vercel deploy + env vars

1. এই repo Vercel-এ import/deploy করুন (আলাদা project, client shop-এর project থেকে আলাদা)।
2. Vercel project → **Settings → Environment Variables (Production)**-এ বসান:

   | Env var | কী |
   |---|---|
   | `MASTERADMIN_PASSWORD` | **অবশ্যই** — dashboard login password (নিজের শক্ত password) |
   | `DATABASE_URL` অথবা `DATABASE_URL_UNPOOLED` | Neon Postgres — Storage/Marketplace → Neon → Connect করলে Vercel নিজেই বসিয়ে দেবে (কখনো শুধু `DATABASE_URL_UNPOOLED` নামে বসে, সেটাও চলবে — যেকোনো একটা থাকলেই হবে)। Database ছাড়াও **login চলবে**, শুধু **demo data** দেখাবে warning banner-সহ (restart-এ reset হবে); setup screen শুধু `MASTERADMIN_PASSWORD` না থাকলেই আসবে |
   | `MASTERADMIN_SESSION_SECRET` | ঐচ্ছিক — session token signing secret (লম্বা random লেখা) |

3. Redeploy করে site খুলে password দিয়ে login করুন।
4. Domain/subdomain নিজের পছন্দমতো রাখুন — client-দের এই address দেওয়ার দরকার নেই।

## Client shop link করা

1. Dashboard → **Shops → Add shop** — shop-এর নাম/মোবাইল/site URL দিন।
   Shop software-এর Settings → About-এ আগের **Admin Unique ID** থাকলে সেটা বসান,
   না হলে নতুন ID তৈরি হবে (তখন shop-এর About ID-র সাথে মিলিয়ে নিতে হবে —
   নতুন shop হলে software setup-এর পর ID টা এখানে বসিয়ে add করাই সহজ)।
   **Shop secret একবারই দেখাবে — copy করে রাখুন।**
2. Client shop-এর Vercel project-এ env বসান (Production, তারপর redeploy),
   **এই order-এ**:
   1. `MASTERKHATA_API_KEY` — আগে এটা (shop API lock; command/temporary password
      শুধু এই key থাকা device-এই আসে; staff-কে key দেবেন না)
   2. `MASTERKHATA_MASTER_URL` = `https://<master-domain>/api/master`
   3. `MASTERKHATA_SHOP_SECRET` = dashboard থেকে পাওয়া secret
3. Shop site খুললেই heartbeat আসবে — dashboard-এ **Last active** update হবে।
   Mode/payment date এখান থেকে বদলালে shop-এর About-এ নিজে থেকে update হবে।

> ⚠️ Suspend command master থেকে যায়, কিন্তু বর্তমান client software এখনো
> suspend enforce করে না (mode/payment/reset command apply হয়) — client-এ
> suspend lock বসানো পরের ধাপ।

## Project structure

```
MasterAdmin/
├── index.html            # App shell (noindex — private dashboard)
├── manifest.webmanifest  # PWA manifest
├── css/styles.css        # Mobile-first styles, Day/Night
├── js/app.js             # Dashboard UI (Bangla/English)
├── api/
│   ├── master.js         # Vercel route (env + Neon wiring)
│   └── _core.js          # Auth, shops, reset requests, command queue
└── package.json          # @neondatabase/serverless
```

Data একটাই jsonb row-তে থাকে (`masteradmin_state` table, Neon-এ নিজে তৈরি হয়) —
client software-এর মতোই simple। Shop secret আর temporary password কখনো plain
আকারে dashboard-এ ফেরত আসে না।

## Device authorization

Staff/admin নতুন phone থেকে login করলে shop software
`device-auth-request` পাঠায় — dashboard-এর **Device requests** tab-এ
pending দেখাবে (shop, role/username, device label, সময়)। নতুন device-এ
cached shop state/Shop ID না থাকলেও চলবে: shop-facing API
(`device-auth-request/status`, backup, heartbeat, password reset,
command poll) per-shop secret-এর hash দিয়ে shop identify করে;
client Shop ID পাঠালে সেটা ওই shop-এরই হতে হবে, না হলে 401।
**Accept**
করলে ওই device-এর জন্য signed token (`v1.<payload>.<HMAC>`, ৩০ দিন)
issue হয়, shop পরের status poll-এ token পেয়ে auto-set করে নেয় —
আলাদা API key type করতে হয় না।

- **Device limit: Admin ২টি, Staff/User ১টি** (shop+role+username
  অনুযায়ী): admin-এর ২টা phone একসাথে authorized থাকতে পারে; ৩য়
  phone accept করলে সবচেয়ে পুরনো approved phone **revoked** হবে।
  Staff-এর ক্ষেত্রে নতুন phone accept করলেই আগেরটা revoked হবে।
  একই ID দিয়ে অন্য phone login করলে আবার pending আসবে, revoked
  phone-এর token আর চলবে না। Dashboard-এ device list-এ approved
  count ও limit (Admin 2 / Staff 1) দেখাবে।
- Reject করলে device rejected থাকে (আবার request করলে pending হবে);
  approved device যেকোনো সময় **Revoke** করা যাবে — shop card-এও
  device list + revoke আছে।
- Token signing key shop secret থেকে derive করা
  (`HMAC(secret, "masterkhata-device-token")`) — client নিজের
  `MASTERKHATA_SHOP_SECRET` দিয়ে verify করে। Secret নিজে কখনো store
  হয় না, শুধু derived signing key server-side (Neon state) থাকে,
  dashboard payload-এ কখনো যায় না।
- ⚠️ **আগে তৈরি করা shop**-এ signing key নেই — device authorization
  চালু করতে ওই shop-এর **secret একবার rotate** করে client env-এ
  নতুন secret বসাতে হবে (dashboard-এ warning দেখাবে)।

## Revoked device আবার allow, mode, backup request, pulse check

- **Revoked/rejected device আবার login করলে** shop software নতুন
  `device-auth-request` পাঠায় — dashboard-এ আবার **pending** দেখাবে,
  md **Accept/Reject** করতে পারবেন। Device card আর shop card-এর device
  list-এ revoked/rejected device-এর পাশে **Re-allow** button-ও আছে।
  শুধু status poll-এ revoked device নিজে থেকে pending হয় না।
- **Mode (Demo / Testing / Production) শুধু Master Admin থেকে** বদলানো
  যাবে — shop software থেকে বদলানো যাবে না। Shop-এর mode drift হলে
  heartbeat-এই master-এর mode correction command queue হয় (shop card-এ
  এই note-টা দেখাবেও)।
- **Backup request:** client backup চাইলে `backup-request` আসে —
  dashboard-এর **Backup requests** tab-এ pending দেখাবে (badge সহ)।
  **Accept** করলে **একবারের approval, ৩০ মিনিট মেয়াদ**: client
  `backup-status`-এ approved পেয়ে একটা backup download করে
  `backup-used` পাঠালে approval শেষ; মেয়াদ পেরোলে expired।
  Reject-ও করা যাবে। একই shop+role+username+device-এর pending/approved
  request dedupe হয়।
- **Breathing pulse + Check connection:** প্রত্যেক shop-এ pulsing dot —
  সবুজ **Alive** (১০ মিনিটের মধ্যে heartbeat), amber **Stale**
  (২৪ ঘণ্টার মধ্যে), লাল **Offline**। **Check connection** button-এ
  server থেকে shop site আর `/api/state?ping=1` ping হয় (কোনো secret
  পাঠানো হয় না) — Link OK/সমস্যা, Server OK/সমস্যা, response time আর
  Last active দেখাবে।

## UI: favicon, tab scroll, distinct colours, pending blink

- Browser tab-এ MasterKhata **MK logo favicon** (data URI embed, binary
  push limitation-এর জন্য) + apple-touch-icon; PWA manifest icon-ও একই
  logo।
- উপরের ছোট menu (tab bar) ডানে-বামে slide করে select করলে scroll
  position থেকে যায় — শেষের tab select করলেও প্রথমে ফিরে যায় না,
  selected tab সবসময় দেখা যায়।
- Dashboard-এর প্রত্যেক stat/tab/request-এর **আলাদা রং**: shop teal,
  Demo amber, Testing indigo, Production green, payment red,
  device pending violet, backup orange, reset pink।
- কোনো request **pending থাকলে** ওই tab/stat-এর icon আর badge
  **blink** করে, যাতে গুরুত্বটা চোখে পড়ে (reduced-motion-এ বন্ধ)।

## Device list client অনুযায়ী dropdown

- **Device requests** tab, Dashboard-এর pending device section আর
  shop card — তিন জায়গাতেই device গুলো **client/shop-এর নামের নিচে
  dropdown (accordion)** আকারে থাকে, যাতে অনেক client হলেও list লম্বা
  না হয়। Client-এর নামে tap করলে ওই client-এর device গুলো খুলবে/
  বন্ধ হবে; header-এ pending count (blink badge) আর approved count
  দেখায়। **Pending থাকা client auto-expanded** থাকে, বাকিরা collapsed।
- Device card-এ **device-এর নাম/model বড় করে** সবার উপরে, তার নিচে
  role/username, সময়, status আর Accept/Reject/Revoke/Re-allow button —
  accept করার সময় কোন device তা স্পষ্ট বোঝা যায়।
- Device requests tab-এ **search** আছে (client নাম/ID, device নাম,
  username, status) — search করলে মিলে যাওয়া client-এর group নিজে
  নিজে খুলে যায়।

## MA logo

- Master Admin-এর নিজের **MA logo** (সাদা M, teal A, সোনালি crown,
  কালো background) — browser tab-এর ছোট favicon, apple-touch-icon,
  PWA manifest icon, header আর login/setup hero-তে বসানো।
  আগের MK favicon/mark সরিয়ে দেওয়া হয়েছে।
- Source: `assets/media-generation-masteradmin-ma-logo-*.webp`;
  তৈরি PNG: `assets/ma-logo-512/192/180/64/32.png`।
  Binary push হয় না বলে favicon/manifest/header-এ data URI embed করা।
