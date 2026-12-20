// Stamp each sitemap URL's <lastmod>, and the page's JSON-LD dateModified, with the
// date of the last commit that touched its source page. Runs on the staged _site copy.
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { join } from "node:path";

const site = process.argv[2] || "_site";
const BASE = "https://www.aaronbenjamin.design/";
const lastCommit = (rel) =>
  execFileSync("git", ["log", "-1", "--format=%cs", "--", rel], { encoding: "utf8" }).trim();

const mapPath = join(site, "sitemap.xml");
let map = readFileSync(mapPath, "utf8");
map = map.replace(/<url><loc>([^<]+)<\/loc>(?:<lastmod>[^<]*<\/lastmod>)?<\/url>/g, (whole, loc) => {
  const rel = loc.replace(BASE, "") + "index.html";
  const date = lastCommit(rel);
  if (!date) return whole;
  const page = join(site, rel);
  if (existsSync(page)) {
    const html = readFileSync(page, "utf8");
    writeFileSync(page, html.replace(/"dateModified":"[^"]*"/g, `"dateModified":"${date}"`));
  }
  return `<url><loc>${loc}</loc><lastmod>${date}</lastmod></url>`;
});
writeFileSync(mapPath, map);
console.log("Stamped dates in sitemap.xml and page JSON-LD");
