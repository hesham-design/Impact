// Pre-launch content check: lists placeholders and missing settings.
import fs from "node:fs";
import path from "node:path";

const issues = [];
const read = (p) => fs.readFileSync(p, "utf8");
const site = read("content/site.ts");
for (const k of ["email", "linkedin"]) if (new RegExp(`${k}: null`).test(site)) issues.push(`content/site.ts: contact.${k} is not set`);
if (/photo: null/.test(read("content/founder.ts"))) issues.push("content/founder.ts: founder photo not set");
for (const f of fs.readdirSync("content/insights")) {
  if (/^draft:\s*true/m.test(read(path.join("content/insights", f)))) issues.push(`content/insights/${f}: still marked draft`);
}
for (const f of ["app/privacy/page.tsx", "app/terms/page.tsx", "app/cookies/page.tsx"]) {
  if (read(f).includes("[")) issues.push(`${f}: contains [placeholders] awaiting legal review`);
}
for (const k of ["NEXT_PUBLIC_SITE_URL", "RESEND_API_KEY", "CONTACT_TO_EMAIL", "CONTACT_FROM_EMAIL"]) {
  if (!process.env[k]) issues.push(`env: ${k} is not set in this environment`);
}
if (issues.length) {
  console.log(`Pre-launch content check: ${issues.length} item(s) to resolve\n`);
  for (const i of issues) console.log(`  - ${i}`);
  process.exitCode = 1;
} else console.log("Pre-launch content check passed.");
