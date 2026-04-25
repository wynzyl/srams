import Database from "better-sqlite3";
import { randomBytes, randomUUID, scrypt as scryptCallback } from "node:crypto";
import { readFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";

const REQUIRED_PASSWORD_LENGTH = 12;
const SCRYPT_PARAMS = {
  N: 16384,
  r: 8,
  p: 1,
};

function loadEnvFile(path) {
  if (!existsSync(path)) {
    return;
  }

  const lines = readFileSync(path, "utf8").split(/\r?\n/);

  for (const line of lines) {
    const trimmedLine = line.trim();

    if (!trimmedLine || trimmedLine.startsWith("#") || !trimmedLine.includes("=")) {
      continue;
    }

    const [key, ...valueParts] = trimmedLine.split("=");
    const value = valueParts.join("=").trim().replace(/^["']|["']$/g, "");

    if (!process.env[key]) {
      process.env[key] = value;
    }
  }
}

function scrypt(password, salt, keyLength, params) {
  return new Promise((resolveResult, reject) => {
    scryptCallback(password, salt, keyLength, params, (error, derivedKey) => {
      if (error) {
        reject(error);
        return;
      }

      resolveResult(derivedKey);
    });
  });
}

async function hashPassword(password) {
  const salt = randomBytes(16).toString("base64url");
  const derivedKey = await scrypt(password, salt, 64, SCRYPT_PARAMS);

  return [
    "scrypt",
    SCRYPT_PARAMS.N,
    SCRYPT_PARAMS.r,
    SCRYPT_PARAMS.p,
    salt,
    derivedKey.toString("base64url"),
  ].join("$");
}

loadEnvFile(resolve(".env"));
loadEnvFile(resolve(".env.dev"));
loadEnvFile(resolve(".env.local"));

const databaseUrl = process.env.DATABASE_URL ?? "./data/srams.sqlite";
const email = process.env.FIRST_ADMIN_EMAIL?.trim().toLowerCase();
const password = process.env.FIRST_ADMIN_PASSWORD;
const resetPassword = process.env.FIRST_ADMIN_RESET_PASSWORD === "true";

if (!email) {
  throw new Error("FIRST_ADMIN_EMAIL is required to seed the first admin user.");
}

if (!password || password.length < REQUIRED_PASSWORD_LENGTH) {
  throw new Error(
    `FIRST_ADMIN_PASSWORD must be at least ${REQUIRED_PASSWORD_LENGTH} characters.`,
  );
}

const db = new Database(databaseUrl);
const now = Date.now();
const existingUser = db.prepare("SELECT id, role, status FROM users WHERE email = ?").get(email);

if (!existingUser) {
  const adminId = randomUUID();
  const passwordHash = await hashPassword(password);

  db.prepare(
    `INSERT INTO users (
      id,
      email,
      password_hash,
      role,
      status,
      created_at,
      created_by
    ) VALUES (?, ?, ?, 'admin', 'active', ?, ?)`,
  ).run(adminId, email, passwordHash, now, "system_seed");

  console.log(`Created first admin user: ${email}`);
} else {
  const updates = ["role = 'admin'", "status = 'active'", "updated_at = ?", "updated_by = ?"];
  const values = [now, "system_seed"];

  if (resetPassword) {
    updates.push("password_hash = ?");
    values.push(await hashPassword(password));
  }

  values.push(email);

  db.prepare(`UPDATE users SET ${updates.join(", ")} WHERE email = ?`).run(...values);

  console.log(
    resetPassword
      ? `Updated existing admin user and reset password: ${email}`
      : `Admin user already exists; ensured admin role and active status: ${email}`,
  );
}
