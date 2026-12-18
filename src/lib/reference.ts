import "server-only";
import { randomInt } from "node:crypto";

// Unambiguous characters (no 0/O, 1/I/L).
const ALPHABET = "23456789ABCDEFGHJKMNPQRSTUVWXYZ";

function randomCode(len: number) {
  let out = "";
  for (let i = 0; i < len; i++) out += ALPHABET[randomInt(ALPHABET.length)];
  return out;
}

/** e.g. LTS-261217-K7QX9 — date (IST) + random suffix. */
export function generateReference(prefix = "LTS") {
  const d = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata", year: "2-digit", month: "2-digit", day: "2-digit" })
    .format(new Date())
    .replace(/-/g, "");
  return `${prefix}-${d}-${randomCode(5)}`;
}
