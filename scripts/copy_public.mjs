// Copies downloadable files into public/downloads/ before dev or build.
// Reads from build/ and content/provenance/ and never modifies them.
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const out = path.join(root, "public", "downloads");
fs.mkdirSync(out, { recursive: true });

let n = 0;
for (const f of fs.readdirSync(path.join(root, "build"))) {
  if (/^week-\d{2}-slides\.pptx$/.test(f)) { fs.copyFileSync(path.join(root, "build", f), path.join(out, f)); n++; }
}
const src = path.join(root, "content", "provenance", "source-materials");
for (const f of fs.readdirSync(src)) {
  if (f.endsWith(".pdf")) { fs.copyFileSync(path.join(src, f), path.join(out, f)); n++; }
}
console.log(`copy_public: ${n} files -> public/downloads`);
