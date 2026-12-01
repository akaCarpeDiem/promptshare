#!/usr/bin/env node
/**
 * Verifies every generated Learn page, internal link, embedded JSON activity/quiz,
 * plate reference, and source citation.
 */
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { learnCourses, learnQuizzes, learnSources, SOURCE_BY_ID } from "../content/learn/index.mjs";

const REPO = join(dirname(fileURLToPath(import.meta.url)), "..");
const OVERLAY = join(REPO, "overlay");
const catalog = JSON.parse(readFileSync(join(REPO, "content/catalog-snapshot.json"), "utf8")).plates;
const plateIds = new Set(catalog.map((p) => p.id));

const errors = [];

// 1. Validate course/lesson data references
for (const c of learnCourses) {
  for (const m of c.modules) {
    if (m.plateId && !plateIds.has(m.plateId)) {
      errors.push(`${c.slug}/${m.slug}: unknown plateId "${m.plateId}"`);
    }
    for (const sid of m.sources || []) {
      if (!SOURCE_BY_ID[sid]) errors.push(`${c.slug}/${m.slug}: unknown source id "${sid}"`);
    }
    if (!m.activity) errors.push(`${c.slug}/${m.slug}: missing interactive activity`);
  }
}

// 2. Validate generated HTML under overlay/learn/
const htmlFiles = [];
function walk(dir) {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) walk(p);
    else if (e.name.endsWith(".html")) htmlFiles.push(p);
  }
}
walk(join(OVERLAY, "learn"));

let jsonBlocks = 0;
let internalLinks = 0;
for (const f of htmlFiles) {
  const html = readFileSync(f, "utf8");
  if (!html.includes('data-page="learn"')) errors.push(`${f}: missing data-page="learn"`);
  const visible = html.replace(/<script[\s\S]*?<\/script>/g, "");
  if (/\bundefined\b|\bNaN\b/.test(visible)) errors.push(`${f}: literal undefined/NaN found`);

  for (const m of html.matchAll(/<script type="application\/json"[^>]*>([\s\S]*?)<\/script>/g)) {
    try {
      JSON.parse(m[1]);
      jsonBlocks++;
    } catch (e) {
      errors.push(`${f}: invalid embedded JSON (${e.message})`);
    }
  }
  for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try {
      JSON.parse(m[1]);
    } catch (e) {
      errors.push(`${f}: invalid JSON-LD (${e.message})`);
    }
  }
  for (const m of html.matchAll(/href="(\/learn\/[^"#?]*)"/g)) {
    internalLinks++;
    const target = join(OVERLAY, m[1], "index.html");
    if (!existsSync(target)) errors.push(`${f}: broken internal link "${m[1]}"`);
  }
}

console.log(
  JSON.stringify(
    {
      courses: learnCourses.length,
      quizzes: learnQuizzes.length,
      sources: learnSources.length,
      htmlPages: htmlFiles.length,
      activityAndQuizJsonBlocks: jsonBlocks,
      internalLearnLinks: internalLinks,
      errors,
    },
    null,
    2,
  ),
);

if (errors.length) process.exit(1);
