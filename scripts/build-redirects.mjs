// Keep links from the previous site working. Writes a small redirect page into the staged
// _site copy for each old address. GitHub Pages has no server-side redirects.
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const site = process.argv[2] || "_site";
const BASE = "https://www.aaronbenjamin.design";

const moved = {
  "a-to-z-first-claim": "/work/first-claim/",
  "classroom-assignments": "/work/assignments/",
  "classroom-assignment-management": "/work/assignments/",
  "curbside-pickup": "/work/order-up/",
  "design-dash": "/work/practice/",
  "green-loom": "/work/green-loom/",
  "home-depot-design-leadership": "/work/practice/",
  "indeed-job-refresh": "/work/job-refresh/",
  "many-hats": "/#many-hats",
  "orbit": "/about/",
  "price-adjustments": "/work/order-up/",
  "shapes": "/work/shapes/",
};

const redirects = { "resume.html": "/resume/", "work.html": "/", "work/index.html": "/" };
for (const [slug, to] of Object.entries(moved)) {
  for (const from of [`${slug}.html`, `work/${slug}.html`, `work/slides/${slug}.html`]) redirects[from] = to;
}

for (const [from, to] of Object.entries(redirects)) {
  const file = join(site, from);
  if (existsSync(file)) throw new Error(`Redirect ${from} would overwrite a real page`);
  const page = join(site, to.split("#")[0], "index.html");
  if (!existsSync(page)) throw new Error(`Redirect ${from} points to a missing page: ${to}`);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, `<!doctype html>
<html lang="en">
<meta charset="utf-8">
<title>This page moved · Aaron Benjamin</title>
<link rel="canonical" href="${BASE}${to}">
<meta http-equiv="refresh" content="0; url=${to}">
<p>This page moved to <a href="${to}">${BASE}${to}</a>.</p>
</html>
`);
}
console.log(`Wrote ${Object.keys(redirects).length} redirects`);
