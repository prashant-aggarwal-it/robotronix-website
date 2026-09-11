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

const sourceFiles = sourceRoots.flatMap((dir) => walk(path.join(root, dir))).filter((file) => sourceExts.has(path.extname(file)));
const appPages = walk(path.join(root, "app")).filter((file) => file.endsWith(`${path.sep}page.tsx`));
const staticRoutes = new Set(["/"]);
for (const file of appPages) {
  let rel = path.relative(path.join(root, "app"), path.dirname(file)).split(path.sep).join("/");
  if (!rel || rel === ".") rel = "";
  if (rel.includes("[")) continue;
  staticRoutes.add(`/${rel}`.replace(/\/$/, "") || "/");
}

const programData = fs.readFileSync(path.join(root, "data", "programs.ts"), "utf8");
const programArraySource = programData.split("export const skillMeta")[0];
const programSlugs = new Set([...programArraySource.matchAll(/slug:\s*["']([^"']+)["']/g)].map((match) => match[1]));

function cleanInternalUrl(value) {
  if (!value.startsWith("/") || value.startsWith("//")) return null;
  if (value.includes("${")) return null;
  const [withoutHash] = value.split("#");
  const [pathname] = withoutHash.split("?");
  return pathname || "/";
}

function routeExists(route) {
  if (staticRoutes.has(route)) return true;
  const programMatch = route.match(/^\/programs\/([^/]+)$/);
  if (programMatch && programSlugs.has(programMatch[1])) return true;
  return false;
}

const badRoutes = new Set();
const missingAssets = new Set();
const publicDir = path.join(root, "public");

for (const file of sourceFiles) {
  const text = fs.readFileSync(file, "utf8");

  // Literal hrefs and object href properties.
  const hrefPatterns = [
    /\bhref\s*=\s*["']([^"']+)["']/g,
    /\bhref\s*:\s*["']([^"']+)["']/g,
  ];
  for (const regex of hrefPatterns) {
    for (const match of text.matchAll(regex)) {
      const route = cleanInternalUrl(match[1]);
      if (route && !routeExists(route) && !path.extname(route)) badRoutes.add(`${route}  <- ${path.relative(root, file)}`);
    }
  }

  // Any literal root-relative file reference with an extension should exist in public/.
  for (const match of text.matchAll(/["'`](\/[^"'`?#\s)]+\.[A-Za-z0-9]{2,5})["'`]/g)) {
    const asset = match[1];
    if (asset.includes("${")) continue;
    const localPath = path.join(publicDir, asset.slice(1));
    if (!fs.existsSync(localPath)) missingAssets.add(`${asset}  <- ${path.relative(root, file)}`);
  }
}

if (badRoutes.size || missingAssets.size) {
  if (badRoutes.size) {
    console.error("Broken internal routes:");
    for (const item of [...badRoutes].sort()) console.error(`  ${item}`);
  }
  if (missingAssets.size) {
    console.error("Missing local assets:");
    for (const item of [...missingAssets].sort()) console.error(`  ${item}`);
  }
  process.exit(1);
}

console.log(`Internal link check passed (${staticRoutes.size} static routes, ${programSlugs.size} program slugs).`);
