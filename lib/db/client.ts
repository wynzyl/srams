import Database from "better-sqlite3";
import { drizzle } from "drizzle-orm/better-sqlite3";
import { validateEnv } from "@/lib/validators/env";
import * as schema from "@/lib/db/schema";

const env = validateEnv();
const sqlite = new Database(env.DATABASE_URL);

export const db = drizzle(sqlite, { schema });
