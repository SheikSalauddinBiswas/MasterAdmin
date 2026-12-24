/* Vercel serverless route: Master Admin API (dashboard + shop link).
   Server-only env vars:
     MASTERADMIN_PASSWORD        md's dashboard password (required)
     MASTERADMIN_SESSION_SECRET  optional token-signing secret
     DATABASE_URL                Neon Postgres (persistence) */
import { neon } from "@neondatabase/serverless";
import { createMasterAdminHandler } from "./_core.js";

let sql = null;
function getSql() {
  if (!process.env.DATABASE_URL) return null;
  if (!sql) sql = neon(process.env.DATABASE_URL);
  return sql;
}

export default createMasterAdminHandler({
  env: {
    password: process.env.MASTERADMIN_PASSWORD || "",
    sessionSecret: process.env.MASTERADMIN_SESSION_SECRET || ""
  },
  getSql
});
