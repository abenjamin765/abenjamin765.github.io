// Builds the /writing/ section from Markdown files in posts/.
//
//   Deploy:   node scripts/build-writing.mjs _site
//   Preview:  node scripts/build-writing.mjs . --drafts   (then `node dev-server.js`)
//
// A post is posts/<anything>.md with front matter:
//
//   ---
//   title: What a teacher needs to trust an AI suggestion
//   description: One or two sentences for search results and link previews.
//   date: 2027-01-15
//   updated: 2027-02-01        (optional)
//   image: /assets/og/x.jpg    (optional, 1200x630; defaults to the home OG image)
//   slug: teacher-ai-trust     (optional; defaults to the file name minus any date prefix)
//   draft: true                (optional; drafts only build with --drafts)
//   ---
//
// Writes writing/index.html, writing/<slug>/index.html and writing/feed.xml.
// On deploy only (target is not the repo itself), it also adds the posts to
// sitemap.xml and a "Writing" link to every page's main nav, and only if at
// least one post is published. Until then the section doesn't exist on the site.
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { execFileSync } from "node:child_process";

const BASE = "https://www.aaronbenjamin.design";
const PID = `${BASE}/#person`;
const WID = `${BASE}/#website`;
const repo = resolve(new URL("..", import.meta.url).pathname);
const out = resolve(process.argv[2] || "_site");
const drafts = process.argv.includes("--drafts");
const preview = out === repo;

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const ld = (data) => `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, "\\u003c")}</script>`;
const longDate = (d) => new Date(`${d}T12:00:00Z`).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });

// ---------- Markdown (the subset a post needs) ----------
function inline(text) {
  const codes = [];
  let s = esc(text).replace(/`([^`]+)`/g, (_, c) => `\u0000${codes.push(c) - 1}\u0000`);
  s = s
    .replace(/!\[([^\]]*)\]\(([^)\s]+)\)/g, '<img src="$2" alt="$1" loading="lazy">')
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, '<a href="$2">$1</a>')
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/(^|[^*\w])\*([^*\s][^*]*)\*/g, "$1<em>$2</em>")
    .replace(/(^|[^_\w])_([^_\s][^_]*)_/g, "$1<em>$2</em>");
  return s.replace(/\u0000(\d+)\u0000/g, (_, i) => `<code>${codes[i]}</code>`);
}

function markdown(src) {
  const lines = src.replace(/\r/g, "").split("\n");
  const html = [];
  const headings = new Set();
  let i = 0;
  const id = (t) => {
    let base = t.toLowerCase().replace(/<[^>]+>/g, "").replace(/&[a-z]+;/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "section";
    let slug = base, n = 2;
    while (headings.has(slug)) slug = `${base}-${n++}`;
    headings.add(slug);
    return slug;
  };
  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim()) { i++; continue; }
    let m;
    if ((m = line.match(/^```(\w*)/))) {
      const buf = [];
      for (i++; i < lines.length && !lines[i].startsWith("```"); i++) buf.push(lines[i]);
      i++;
      html.push(`<pre><code${m[1] ? ` class="language-${m[1]}"` : ""}>${esc(buf.join("\n"))}</code></pre>`);
    } else if ((m = line.match(/^(#{2,4})\s+(.*)/))) {
      const level = m[1].length, text = inline(m[2]);
      html.push(`<h${level} id="${id(text)}">${text}</h${level}>`);
      i++;
    } else if (/^(-{3,}|\*{3,})\s*$/.test(line)) {
      html.push("<hr>"); i++;
    } else if ((m = line.match(/^!\[([^\]]*)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)\s*$/))) {
      html.push(`<figure><img src="${esc(m[2])}" alt="${esc(m[1])}" loading="lazy">${m[3] ? `<figcaption>${inline(m[3])}</figcaption>` : ""}</figure>`);
      i++;
    } else if (line.startsWith("<")) {
      const buf = [];
      for (; i < lines.length && lines[i].trim(); i++) buf.push(lines[i]);
      html.push(buf.join("\n"));
    } else if (line.startsWith(">")) {
      const buf = [];
      for (; i < lines.length && lines[i].startsWith(">"); i++) buf.push(lines[i].replace(/^>\s?/, ""));
      html.push(`<blockquote>${markdown(buf.join("\n"))}</blockquote>`);
    } else if (/^\s*([-*]|\d+\.)\s+/.test(line)) {
      const ordered = /^\s*\d+\./.test(line);
      const items = [];
      for (; i < lines.length && lines[i].trim(); i++) {
        if (/^\s*([-*]|\d+\.)\s+/.test(lines[i])) items.push(lines[i].replace(/^\s*([-*]|\d+\.)\s+/, ""));
        else items[items.length - 1] += " " + lines[i].trim();
      }
      const tag = ordered ? "ol" : "ul";
      html.push(`<${tag}>${items.map((t) => `<li>${inline(t)}</li>`).join("")}</${tag}>`);
    } else {
      const buf = [];
      for (; i < lines.length && lines[i].trim() && !/^(#{2,4}\s|```|>|\s*([-*]|\d+\.)\s|!\[)/.test(lines[i]); i++) buf.push(lines[i].trim());
      html.push(`<p>${inline(buf.join(" "))}</p>`);
    }
  }
  return html.join("\n");
}

// ---------- Posts ----------
function frontMatter(src, file) {
  const m = src.match(/^---\n([\s\S]*?)\n---\n?/);
  if (!m) throw new Error(`${file}: missing front matter`);
  const data = {};
  for (const line of m[1].split("\n")) {
    const kv = line.match(/^(\w+):\s*(.*)$/);
    if (kv) data[kv[1]] = kv[2].replace(/^["']|["']$/g, "").trim();
  }
  for (const key of ["title", "description", "date"]) if (!data[key]) throw new Error(`${file}: front matter needs ${key}`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(data.date)) throw new Error(`${file}: date must be YYYY-MM-DD`);
  return { data, body: src.slice(m[0].length) };
}

const postsDir = join(repo, "posts");
const posts = (existsSync(postsDir) ? readdirSync(postsDir) : [])
  .filter((f) => f.endsWith(".md") && !f.startsWith("_"))
  .map((f) => {
    const { data, body } = frontMatter(readFileSync(join(postsDir, f), "utf8"), f);
    const slug = data.slug || f.replace(/\.md$/, "").replace(/^\d{4}-\d{2}-\d{2}-/, "");
    return { ...data, slug, draft: data.draft === "true", url: `${BASE}/writing/${slug}/`, path: `/writing/${slug}/`, html: markdown(body),
      image: data.image ? new URL(data.image, BASE).href : `${BASE}/assets/og/home.jpg`, modified: data.updated || data.date };
  })
  .filter((p) => drafts || !p.draft)
  .sort((a, b) => b.date.localeCompare(a.date));

// ---------- Page shell (matches the case-study and About pages) ----------
const arrow = (cls, d) => `<svg class="ic ${cls}" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.75" viewBox="0 0 24 24">${d}</svg>`;
const NEXT = arrow("ic-next", '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>');
const UP = arrow("ic-up", '<path d="M7 7h10v10"/><path d="M7 17 17 7"/>');
const PREV = arrow("ic-prev", '<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>');
const TOP = arrow("ic-arrow-up", '<path d="m5 12 7-7 7 7"/><path d="M12 19V5"/>');
// The menu only gains a Writing link once there are three posts to read.
const WRITING_LINK = `<a href="/writing/">Writing</a>`;

function page({ title, description, url, image, type, data, body }) {
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(title)}</title>
<link rel="canonical" href="${url}">
<meta property="og:type" content="${type}">
<meta property="og:site_name" content="Aaron Benjamin">
<meta property="og:url" content="${url}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:image" content="${image}">
<meta name="twitter:card" content="summary_large_image">
<meta name="description" content="${esc(description)}">
<link rel="alternate" type="application/atom+xml" title="Aaron Benjamin · Writing" href="/writing/feed.xml">
<link rel="icon" href="/favicon.ico" sizes="48x48"><link rel="icon" href="/assets/favicon.png" type="image/png"><link rel="apple-touch-icon" href="/assets/apple-touch-icon.png"><link as="font" crossorigin="" href="/assets/dm.woff2" rel="preload" type="font/woff2">
<link rel="stylesheet" href="/style.css">
<link rel="stylesheet" href="/details.css">
<link rel="stylesheet" href="/polish.css">
<link rel="stylesheet" href="/writing.css">
${ld(data)}</head><body class="writing" id="top"><a class="skip" href="#main">Skip to content</a><header class="wrap site-head"><a class="name" href="/"><img alt="" height="56" src="/assets/aaron-avatar.webp" width="56"/>Aaron Benjamin</a><nav aria-label="Main"><a href="/#work">Work</a><a href="/work/practice/">Leadership</a><a href="/work/shapes/">Independent</a><a href="/writing/" aria-current="page">Writing</a><a href="/about/">About</a><a href="/resume/">Résumé</a></nav><a class="contact" href="mailto:hello@aaronbenjamin.design">Get in touch ${NEXT}</a></header><main id="main">${body}</main><footer class="wrap" id="contact"><h2>Let’s talk<span>.</span></h2><a href="mailto:hello@aaronbenjamin.design">hello@aaronbenjamin.design ${UP}</a><a href="https://www.linkedin.com/in/aaronbenjamindesign/">LinkedIn ${UP}</a><a href="/writing/feed.xml">RSS ${UP}</a><a href="#top">Back to top ${TOP}</a></footer></body></html>
`;
}

const crumbs = (...items) => ({ "@type": "BreadcrumbList", itemListElement: items.map(([name, item], i) => ({ "@type": "ListItem", position: i + 1, name, item })) });
const person = { "@type": "Person", "@id": PID, name: "Aaron Benjamin", url: `${BASE}/`, jobTitle: "Staff Product Designer" };
const INDEX_TITLE = "Writing · Aaron Benjamin";
const INDEX_DESC = "Notes from Aaron Benjamin, a Staff product designer, on product strategy, complex systems, design practice and designing with AI.";

const dir = join(out, "writing");
if (preview && existsSync(dir)) for (const f of readdirSync(dir)) if (f !== ".gitkeep") rmSync(join(dir, f), { recursive: true });

if (!posts.length) {
  console.log("build-writing: no published posts; /writing/ not built");
  process.exit(0);
}
mkdirSync(dir, { recursive: true });

posts.forEach((p, n) => {
  const older = posts[n + 1];
  const body = `<article class="wrap post"><header><a class="back" href="/writing/">${PREV} All writing</a>${p.draft ? '<p class="draft">Draft: not published</p>' : ""}<h1>${esc(p.title)}</h1><p class="dek">${esc(p.description)}</p><p class="byline">Aaron Benjamin · <time datetime="${p.date}">${longDate(p.date)}</time>${p.updated ? ` · Updated <time datetime="${p.updated}">${longDate(p.updated)}</time>` : ""}</p></header>
<div class="prose">
${p.html}
</div>
<nav class="post-next" aria-label="More writing">${older ? `<a href="${older.path}">Previous: ${esc(older.title)} ${NEXT}</a>` : `<a href="/#work">See the case studies ${NEXT}</a>`}</nav></article>`;
  mkdirSync(join(dir, p.slug), { recursive: true });
  writeFileSync(join(dir, p.slug, "index.html"), page({
    title: `${p.title} · Aaron Benjamin`, description: p.description, url: p.url, image: p.image, type: "article", body,
    data: { "@context": "https://schema.org", "@graph": [
      { "@type": "BlogPosting", headline: p.title, description: p.description, url: p.url, mainEntityOfPage: p.url, image: p.image,
        datePublished: p.date, dateModified: p.modified, author: { "@id": PID }, publisher: { "@id": PID }, isPartOf: { "@id": `${BASE}/writing/#blog` }, inLanguage: "en" },
      crumbs(["Aaron Benjamin", `${BASE}/`], ["Writing", `${BASE}/writing/`], [p.title, p.url]), person] },
  }));
});

const list = posts.map((p) => `<li><a href="${p.path}"><time datetime="${p.date}">${longDate(p.date)}</time><h2>${esc(p.title)}</h2><p>${esc(p.description)}</p><span class="more">Read ${NEXT}</span></a></li>`).join("");
writeFileSync(join(dir, "index.html"), page({
  title: INDEX_TITLE, description: INDEX_DESC, url: `${BASE}/writing/`, image: `${BASE}/assets/og/home.jpg`, type: "website",
  body: `<div class="wrap writing-index"><div class="eyebrow">Writing</div><h1>Notes on the work behind the work.</h1><ol class="posts">${list}</ol></div>`,
  data: { "@context": "https://schema.org", "@graph": [
    { "@type": "Blog", "@id": `${BASE}/writing/#blog`, url: `${BASE}/writing/`, name: INDEX_TITLE, description: INDEX_DESC, author: { "@id": PID }, isPartOf: { "@id": WID },
      blogPost: posts.map((p) => ({ "@type": "BlogPosting", headline: p.title, url: p.url, datePublished: p.date })) },
    crumbs(["Aaron Benjamin", `${BASE}/`], ["Writing", `${BASE}/writing/`]), person] },
}));

const xml = (s) => esc(s).replace(/'/g, "&apos;");
writeFileSync(join(dir, "feed.xml"), `<?xml version="1.0" encoding="utf-8"?>
<feed xmlns="http://www.w3.org/2005/Atom">
  <title>Aaron Benjamin · Writing</title>
  <subtitle>${xml(INDEX_DESC)}</subtitle>
  <link href="${BASE}/writing/feed.xml" rel="self"/>
  <link href="${BASE}/writing/"/>
  <id>${BASE}/writing/</id>
  <updated>${posts.map((p) => p.modified).sort().pop()}T12:00:00Z</updated>
  <author><name>Aaron Benjamin</name><uri>${BASE}/</uri></author>
${posts.map((p) => `  <entry>
    <title>${xml(p.title)}</title>
    <link href="${p.url}"/>
    <id>${p.url}</id>
    <published>${p.date}T12:00:00Z</published>
    <updated>${p.modified}T12:00:00Z</updated>
    <summary>${xml(p.description)}</summary>
    <content type="html">${xml(p.html.replace(/(src|href)="\//g, `$1="${BASE}/`))}</content>
  </entry>`).join("\n")}
</feed>
`);
console.log(`build-writing: ${posts.length} post(s) → ${dir}`);

if (preview) process.exit(0);

// Deploy only: sitemap entries and a nav link on every other page.
const mapPath = join(out, "sitemap.xml");
const entries = [[`${BASE}/writing/`, posts[0].modified], ...posts.map((p) => [p.url, p.modified])]
  .map(([loc, d]) => `  <url><loc>${loc}</loc><lastmod>${d}</lastmod></url>`).join("\n");
writeFileSync(mapPath, readFileSync(mapPath, "utf8").replace("</urlset>", `${entries}\n</urlset>`));

const htmlFiles = (d) => readdirSync(d).flatMap((name) => {
  const p = join(d, name);
  return statSync(p).isDirectory() ? htmlFiles(p) : name.endsWith(".html") ? [p] : [];
});
let linked = 0;
for (const file of htmlFiles(out)) {
  if (file.startsWith(dir)) continue;
  const html = readFileSync(file, "utf8");
  const next = posts.length < 3 ? html : html.replace(/(<nav aria-label="Main">[\s\S]*?)(<a href="\/about\/")/, (m, a, b) => (a.includes('href="/writing/"') ? m : `${a}${WRITING_LINK}${b}`));
  if (next !== html) { writeFileSync(file, next); linked++; }
}
console.log(`build-writing: added sitemap entries and a Writing nav link to ${linked} pages`);
