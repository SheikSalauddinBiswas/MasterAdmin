/* Vercel serverless route: Master Admin API (dashboard + shop link).
   Server-only env vars:
     MASTERADMIN_PASSWORD        md's dashboard password (required)
     MASTERADMIN_SESSION_SECRET  optional token-signing secret
     DATABASE_URL                Neon Postgres (persistence)
     DATABASE_URL_UNPOOLED       accepted fallback — Vercel's Neon
                                 integration sometimes sets only this
                                 name, so either one connects Neon. */
import { neon } from "@neondatabase/serverless";
import { createMasterAdminHandler } from "./_core.js";

const cleanEnv = v => typeof v === "string" ? v.trim() : "";
const databaseUrl = () =>
  cleanEnv(process.env.DATABASE_URL) ||
  cleanEnv(process.env.DATABASE_URL_UNPOOLED);

let sql = null;
let sqlUrl = "";
function getSql() {
  const url = databaseUrl();
  if (!url) return null;
  if (!sql || sqlUrl !== url) {
    try {
      sql = neon(url);
      sqlUrl = url;
    } catch (e) {
      /* Bad connection string must not lock md out of login:
         fall back to demo/in-memory mode with its warning banner. */
      sql = null;
      sqlUrl = "";
      return null;
    }
  }
  return sql;
}

export default createMasterAdminHandler({
  env: {
    password: cleanEnv(process.env.MASTERADMIN_PASSWORD),
    sessionSecret: cleanEnv(process.env.MASTERADMIN_SESSION_SECRET)
  },
  getSql
});
