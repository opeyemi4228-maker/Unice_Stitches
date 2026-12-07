// Prints the environment variables for the Studio sign-in.
// Usage: npm run seller:password -- <username> [password]
// Leave out the password to have a strong one generated.
import { randomBytes, randomInt, scryptSync } from "node:crypto";

const username = (process.argv[2] || "admin").trim().toLowerCase();
const words = ["Silk", "Linen", "Velvet", "Cotton", "Satin", "Denim", "Tweed", "Lace", "Chiffon", "Organza"];
const pick = () => words[randomInt(words.length)];
const password =
  process.argv[3] || `${pick()}-${pick()}-${randomInt(1000, 10000)}-${randomBytes(3).toString("hex").toUpperCase()}!`;

if (password.length < 12) {
  console.error("Use a password of at least 12 characters.");
  process.exit(1);
}

const salt = randomBytes(16).toString("base64url");
const hash = scryptSync(password, salt, 64).toString("base64url");

console.log(`\nStudio sign-in\n  Username: ${username}\n  Password: ${password}\n`);
console.log("Add these to your environment (.env locally, and your host's settings):\n");
console.log(`SELLER_USERNAME=${username}`);
console.log(`SELLER_PASSWORD_HASH=scrypt:${salt}:${hash}`);
console.log(`SELLER_SESSION_SECRET=${randomBytes(32).toString("base64url")}\n`);
