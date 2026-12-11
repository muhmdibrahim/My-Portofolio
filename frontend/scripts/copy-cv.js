// Copies the CV PDF that sits in the repository root into public/ so the
// "Download My CV" button always serves the committed file. GitHub's web
// uploader can prefix a filename with a number, so the newest PDF with "cv"
// in its name is used instead of a hardcoded name.
import { copyFileSync, mkdirSync, readdirSync, statSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const repoRoot = resolve(here, "../..");
const target = resolve(here, "../public/muhammed-ibrahim-cv.pdf");

const candidates = readdirSync(repoRoot)
  .filter((name) => {
    const lower = name.toLowerCase();
    return lower.endsWith(".pdf") && lower.includes("cv");
  })
  .map((name) => ({ name, mtime: statSync(join(repoRoot, name)).mtimeMs }))
  .sort((a, b) => b.mtime - a.mtime);

if (candidates.length === 0) {
  console.warn("copy-cv: no CV PDF found in the repository root, skipping");
} else {
  // public/ is not tracked by git while it is empty, so create it here.
  mkdirSync(dirname(target), { recursive: true });
  copyFileSync(join(repoRoot, candidates[0].name), target);
  console.log(`copy-cv: ${candidates[0].name} -> public/muhammed-ibrahim-cv.pdf`);
}
