// Writes the home page's cards and backgrounds into index.html from scripts/home/projects.mjs.
//
//   node scripts/build-home.mjs
//
// The result is committed, so the page is plain HTML: search engines and people without
// JavaScript get every project, and the browser has nothing to assemble.
import { readFileSync, writeFileSync } from "node:fs";
import { PROJECTS } from "./home/projects.mjs";

const page = new URL("../index.html", import.meta.url);
const icon = {
  read: '<svg viewBox="0 0 20 20" aria-hidden="true"><rect x="3" y="3" width="14" height="14" rx="2.5"/><path d="M6.5 7.2h7M6.5 10h7M6.5 12.8h4.5"/></svg>',
  show: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M2.5 3.5h15M4 3.5v9h12v-9M10 12.5V14M7 17l3-3 3 3"/></svg>',
};

// The sketches behind the main cards: project, files, extra class, width / height of the left and right drawings
const SKETCHES = [
  ["home-depot", "shelf", "shelves", "690/1624", "624/1624"],
  ["renaissance", "room", "room", "890/1624", "844/1624"],
  ["indeed", "office", "room office", "890/1624", "844/1624"],
  ["mentoring", "shelf", "shelves", "690/1624", "624/1624"], // the store shelves again, until this card has its own drawing
  ["amazon", "ware", "room ware", "953/1624", "953/1624"],
  ["green-loom", "shop", "room shop", "833/1437", "833/1437"],
  ["shapes", "system", "room system", "685/1500", "685/1500"],
];
const sketch = ([id, file, cls, l, r]) => `<div class="${cls}" data-bg="${id}" aria-hidden="true">${[["l", l], ["r", r]].map(([side, ratio]) => {
  const src = (s) => `data-src="/assets/cards/${file}-${side}${s}.webp"`;
  return `<b style="aspect-ratio:${ratio}"><img ${src("")} alt=""><img class="streak" ${src("-blur")} alt=""></b>`;
}).join("")}</div>`;

const slides = (p) => p.slides.map((s, i) => `<section class="slide${s.big ? " huge" : ""}" aria-label="Slide ${i + 1} of ${p.slides.length}"><div><h2>${s.h}</h2>${s.p ? `<p class="s">${s.p}</p>` : ""}${i === p.slides.length - 1 ? `<a class="btn go" href="${p.read}"><span class="t">Read the case study</span></a>` : ""}</div>${s.v ? `<div class="v" aria-hidden="true">${s.v}</div>` : ""}</section>`).join("");

const lazy = (p, html) => (p.only ? html.replaceAll("<img ", '<img loading="lazy" ') : html);
const card = (p, i) => `<article class="card${p.only ? " extra" : ""}${i === 0 ? " front sizer" : ""}" id="c-${p.id}" data-brand="${p.brand}" data-title="${p.title}" aria-label="${p.brand}, ${p.title}" style="--chip:${p.chip};--tint:${p.tint};--ink2:${p.ink}">
<div class="back" aria-hidden="true">${p.back}</div>
<div class="face"><div class="in">
<div class="visual" aria-hidden="true"><div class="shot"><div class="zoom">${lazy(p, p.shot)}</div></div><div class="zoom out">${p.out}</div></div>
<div class="copy"><small>${p.brand} / ${p.role}</small><h2>${p.hook}</h2></div>
<div class="acts"><a class="btn" href="${p.read}" draggable="false">${icon.read}<span class="t">Read case study</span><span class="sr">: ${p.title}</span></a>${p.show ? `<a class="btn" href="${p.show}" draggable="false">${icon.show}<span class="t">View slideshow</span><span class="sr">: ${p.title}</span></a>` : p.slides ? `<button class="btn" type="button" data-show>${icon.show}<span class="t">View slideshow</span><span class="sr">: ${p.title}</span></button>` : ""}</div>
</div></div>${p.slides ? `\n<template>${slides(p)}</template>` : ""}</article>`;

let html = readFileSync(page, "utf8");
const fill = (name, body) => {
  const re = new RegExp(`(<!-- ${name}:start -->)[\\s\\S]*?(<!-- ${name}:end -->)`);
  if (!re.test(html)) throw new Error(`index.html has no ${name} markers`);
  html = html.replace(re, (_, a, b) => `${a}\n${body}\n${b}`);
};
fill("sketches", SKETCHES.map(sketch).join("\n"));
fill("cards", PROJECTS.map(card).join("\n"));
writeFileSync(page, html);
console.log(`index.html: ${PROJECTS.length} cards, ${SKETCHES.length} sketches`);
