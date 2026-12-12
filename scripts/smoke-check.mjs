import fs from "node:fs";
import path from "node:path";
import assert from "node:assert/strict";

const root = process.cwd();
const pubDir = path.join(root, "public");
const srcDir = path.join(root, "src");

function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    return entry.isDirectory() ? walk(full) : [full];
  });
}

const files = [path.join(root, "index.html"), ...walk(srcDir)];
const imgRegex = /["'](\/[^"']+\.(?:png|jpg|jpeg|webp|svg|ico))["']/gi;
const missing = [];

for (const file of files) {
  const text = fs.readFileSync(file, "utf8");
  for (const match of text.matchAll(imgRegex)) {
    const assetPath = path.join(pubDir, match[1].slice(1));
    if (!fs.existsSync(assetPath)) {
      missing.push(`${path.relative(root, file)} -> ${match[1]}`);
    }
  }
}

assert.equal(missing.length, 0, `Missing public assets:\n${missing.join("\n")}`);
console.log(`smoke-check passed (${files.length} source files checked, 0 missing assets)`);
