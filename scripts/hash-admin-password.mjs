#!/usr/bin/env node
import crypto from "crypto";

const password = process.argv[2];
if (!password || password.length < 8) {
  console.error('Usage: node scripts/hash-admin-password.mjs "<strong-password-min-8-chars>"');
  process.exit(1);
}

const salt = crypto.randomBytes(16).toString("hex");
const hash = crypto.scryptSync(password, salt, 64).toString("hex");
const sessionSecret = crypto.randomBytes(32).toString("hex");

console.log("\nAdd these lines to your .env.local file (never commit .env.local):\n");
console.log("ADMIN_USERNAME=admin");
console.log(`ADMIN_PASSWORD_HASH=scrypt:${salt}:${hash}`);
console.log(`ADMIN_SESSION_SECRET=${sessionSecret}`);
console.log("");
