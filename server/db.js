// A tiny file-based database (server/data/db.json).
// Good for learning and local development. Before real launch, replace it with
// PostgreSQL / MySQL / MongoDB (all have free tiers) - the rest of the server stays the same.
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";

const dir = path.join(path.dirname(fileURLToPath(import.meta.url)), "data");
const file = path.join(dir, "db.json");
fs.mkdirSync(dir, { recursive: true });

let data = { users: [] };
try {
  const parsed = JSON.parse(fs.readFileSync(file, "utf8"));
  if (parsed && Array.isArray(parsed.users)) data = parsed;
} catch {
  /* first run or damaged file: start empty */
}

export const db = {
  get users() {
    return data.users;
  },
  save() {
    const tmp = file + ".tmp";
    fs.writeFileSync(tmp, JSON.stringify(data, null, 2));
    fs.renameSync(tmp, file);
  },
};

// Secret used to sign login cookies. Taken from .env / environment, or created once and saved.
export function getSecret() {
  if (process.env.JWT_SECRET) return process.env.JWT_SECRET;
  const f = path.join(dir, ".secret");
  if (!fs.existsSync(f)) fs.writeFileSync(f, crypto.randomBytes(48).toString("hex"), { mode: 0o600 });
  return fs.readFileSync(f, "utf8");
}
