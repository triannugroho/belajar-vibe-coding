import { drizzle } from "drizzle-orm/mysql2";
import mysql from "mysql2/promise";
import * as schema from "./schema";

const databaseUrl =
  process.env.DATABASE_URL ??
  "mysql://root:password@localhost:3306/belajar_vibes";

export const pool = mysql.createPool(databaseUrl);

export const db = drizzle({
  client: pool,
  schema,
  mode: "default",
});
