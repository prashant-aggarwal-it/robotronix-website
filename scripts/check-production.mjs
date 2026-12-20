import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const sourceRoots = ["app", "components", "data"];
const sourceExts = new Set([".ts", ".tsx", ".js", ".jsx", ".css"]);

function walk(dir) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    return entry.isDirectory() ? walk(full) : [full];
  });
}

const files = sourceRoots.flatMap((dir) => walk(path.join(root, dir))).filter((file) => sourceExts.has(path.extname(file)));
const source = files.map((file) => fs.readFileSync(file, "utf8")).join("\n");
const failures = [];

const formCount = (source.match(/<form\b/g) || []).length;
const orderForms = fs.readFileSync(path.join(root, "components","products","Order.tsx"), "utf8").match(/<form\b/g) || [];
if (orderForms.length !== 1 || formCount !== 2) failures.push(`Expected one enquiry and one product order form, found ${formCount}.`);

const enquiryRenderCount = (source.match(/<UniversalEnquiryForm\b/g) || []).length;
if (enquiryRenderCount !== 1) failures.push(`Expected one UniversalEnquiryForm render, found ${enquiryRenderCount}.`);

for (const forbidden of ["localhost:", "127.0.0.1", "debugger;", "console.log(", "console.debug("]) {
  if (source.includes(forbidden)) failures.push(`Production source contains forbidden marker: ${forbidden}`);
}

for (const required of ["app/sitemap.ts", "app/robots.ts", "app/manifest.ts", "app/not-found.tsx", "app/error.tsx", "netlify.toml"]) {
  if (!fs.existsSync(path.join(root, required))) failures.push(`Missing required production file: ${required}`);
}

const siteSource = fs.readFileSync(path.join(root, "data/site.ts"), "utf8");
if (!siteSource.includes('url: "https://www.robotronixstemlab.com"')) {
  failures.push("Canonical production URL is not set to https://www.robotronixstemlab.com.");
}

const rootFiles = fs.readdirSync(root);
const historicalFiles = rootFiles.filter((name) => /^V\d.*(?:CHANGELOG|AUDIT|NOTES|MANIFEST)/i.test(name));
if (historicalFiles.length) failures.push(`Historical root files remain: ${historicalFiles.join(", ")}`);

const targetBlankMatches = [...source.matchAll(/target=["']_blank["'][^>]*>/g)];
for (const match of targetBlankMatches) {
  if (!/rel=["'][^"']*noreferrer[^"']*["']/.test(match[0])) {
    failures.push(`External new-tab link missing rel=noreferrer: ${match[0].slice(0, 120)}`);
  }
}

if (failures.length) {
  console.error("Production preflight failed:");
  for (const failure of failures) console.error(`  - ${failure}`);
  process.exit(1);
}

console.log(`Production preflight passed (${files.length} source files, 1 canonical enquiry form).`);
