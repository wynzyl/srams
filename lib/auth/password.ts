import { randomBytes, scrypt as scryptCallback, timingSafeEqual } from "node:crypto";

const KEY_LENGTH = 64;
const SCRYPT_PARAMS = {
  N: 16384,
  r: 8,
  p: 1,
} as const;

type ScryptParams = {
  N: number;
  r: number;
  p: number;
};

function scrypt(password: string, salt: string, keyLength: number, params: ScryptParams) {
  return new Promise<Buffer>((resolve, reject) => {
    scryptCallback(password, salt, keyLength, params, (error, derivedKey) => {
      if (error) {
        reject(error);
        return;
      }

      resolve(derivedKey);
    });
  });
}

export async function hashPassword(password: string): Promise<string> {
  const salt = randomBytes(16).toString("base64url");
  const derivedKey = await scrypt(password, salt, KEY_LENGTH, SCRYPT_PARAMS);

  return [
    "scrypt",
    SCRYPT_PARAMS.N,
    SCRYPT_PARAMS.r,
    SCRYPT_PARAMS.p,
    salt,
    derivedKey.toString("base64url"),
  ].join("$");
}

export async function verifyPassword(password: string, storedHash: string): Promise<boolean> {
  const [algorithm, n, r, p, salt, key] = storedHash.split("$");

  if (algorithm !== "scrypt" || !n || !r || !p || !salt || !key) {
    return false;
  }

  const expectedKey = Buffer.from(key, "base64url");
  const actualKey = await scrypt(password, salt, expectedKey.length, {
    N: Number(n),
    r: Number(r),
    p: Number(p),
  });

  return expectedKey.length === actualKey.length && timingSafeEqual(expectedKey, actualKey);
}
