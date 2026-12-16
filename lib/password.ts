import { randomBytes, scrypt, timingSafeEqual } from "node:crypto";

const KEY_LENGTH = 64;
// Cost settings from OWASP's scrypt guidance. Changing them invalidates every
// saved password. maxmem is raised because Node's default limit is too low.
const OPTIONS = { N: 2 ** 15, r: 8, p: 3, maxmem: 64 * 1024 * 1024 };

function deriveKey(password: string, salt: Buffer): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    scrypt(password, salt, KEY_LENGTH, OPTIONS, (error, key) =>
      error ? reject(error) : resolve(key),
    );
  });
}

/** Returns "scrypt:<salt>:<key>", with a new random salt every time. */
export async function hashPassword(password: string): Promise<string> {
  const salt = randomBytes(16);
  const key = await deriveKey(password, salt);
  return `scrypt:${salt.toString("hex")}:${key.toString("hex")}`;
}

/**
 * Pass undefined when no user was found: it still does the hashing work, so
 * response times don't reveal which emails have accounts.
 */
export async function verifyPassword(
  password: string,
  storedHash: string | undefined,
): Promise<boolean> {
  const [scheme, salt = "", key = ""] = (storedHash ?? "").split(":");
  const expected = Buffer.from(key, "hex");
  const actual = await deriveKey(password, Buffer.from(salt, "hex"));
  return (
    scheme === "scrypt" &&
    expected.length === actual.length &&
    timingSafeEqual(expected, actual)
  );
}
