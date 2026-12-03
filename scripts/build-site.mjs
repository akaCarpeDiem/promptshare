#!/usr/bin/env node
/**
 * Writes every HTML document of the site into overlay/ from one template.
 *
 *   node scripts/build-site.mjs                 new home page at /
 *   node scripts/build-site.mjs --home panels   three-panel home page at /
 *
 * Whichever is chosen, both stay reachable: /start/ is always the new home and
 * /panels/ is always the three-panel one.
 *
 * Inputs:  content/*.html (About and policy text), overlay/data/games.json,
 *          overlay/data/lexicon.json, overlay/app/* (hashed for cache-busting).
 * Outputs: overlay/index.html, start/, panels/, images/, videos/, words/, search/,
 *          games/ (index + one page per game), about/ … contact/, 404.html.
 *
 * No dependencies. Re-run after changing the template, the games data or the content files.
 */
import { readFileSync, writeFileSync, mkdirSync, readdirSync } from "node:fs";
import { createHash } from "node:crypto";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { segment, renderPrompt, compileLexicon } from "../overlay/app/marks.js";
import { ROLES, ROLE } from "../overlay/app/roles.js";
import { buildLearnSite } from "./render-learn.mjs";

const REPO = join(dirname(fileURLToPath(import.meta.url)), "..");
const OUT = join(REPO, "overlay");
const HOME = process.argv.includes("--home") ? process.argv[process.argv.indexOf("--home") + 1] : "new";
const ORIGIN = "https://promptshare.co";

const read = (rel) => readFileSync(join(REPO, rel), "utf8");
const write = (rel, text) => {
  const file = join(OUT, rel);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, text);
};
const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

// One version string for everything in /app and /data: changes whenever any of those files change.
const hash = createHash("sha256");
for (const dir of ["overlay/app", "overlay/app/views", "overlay/data", "content/learn"]) {
  for (const f of readdirSync(join(REPO, dir)).sort()) if (/\.(m?js|css|json)$/.test(f)) hash.update(read(`${dir}/${f}`));
}
const V = hash.digest("hex").slice(0, 10);

const games = JSON.parse(read("overlay/data/games.json"));
const matcher = compileLexicon(JSON.parse(read("overlay/data/lexicon.json")));

/* ------------------------------------------------------- first screen */
// The gallery pages are drawn by /app/app.js, but the first screen is written into the HTML here
// so crawlers, link previews and readers without JavaScript see real plates. The app replaces it
// with the live version as soon as it loads. The plates come from /api/catalog at build time
// (`--offline` uses the last copy in content/catalog-snapshot.json).

import { CATEGORIES, CATEGORY } from "../overlay/app/roles.js";

const notesById = JSON.parse(read("overlay/data/notes.json"));
const lexiconList = JSON.parse(read("overlay/data/lexicon.json"));
const DIMS = Object.fromEntries(
  [...read("functions/lib/mediaDims.ts").matchAll(/^\s*"([^"]+)": \[(\d+), (\d+), (\d+|null), (\d+|null)\],$/gm)]
    .map((m) => [m[1], { width: +m[2], height: +m[3], thumbWidth: +m[4] || 640, thumbHeight: +m[5] || 360 }]),
);
let catalog;
if (!process.argv.includes("--offline")) {
  try {
    const res = await fetch(`${ORIGIN}/api/catalog`, { headers: { accept: "application/json", "user-agent": "promptshare-build" } });
    const data = await res.json();
    if (res.ok && Array.isArray(data.plates) && data.plates.length) {
      catalog = data.plates;
      writeFileSync(join(REPO, "content/catalog-snapshot.json"), JSON.stringify({ plates: catalog }) + "\n");
    }
  } catch { /* use the snapshot */ }
}
catalog ||= JSON.parse(read("content/catalog-snapshot.json")).plates;
const plates = catalog.map((p) => {
  const prompt = p.prompt;
  return { ...DIMS[p.id], ...p, category: (p.tags || []).find((t) => CATEGORY[t]) || "", segments: segment(prompt, notesById[p.id] || [], matcher) };
});
const byId = new Map(plates.map((p) => [p.id, p]));
const fmt = (n) => Number(n).toLocaleString("en-US");
const playSvg = `<svg viewBox="0 0 12 12" fill="currentColor" aria-hidden="true"><path d="M3 1.6v8.8a.6.6 0 0 0 .9.5l7-4.4a.6.6 0 0 0 0-1L3.9 1.1a.6.6 0 0 0-.9.5z"/></svg>`;
const previewOf = (p) => String(p.mediaUrl || "").replace("/media/video/", "/media/video-preview/");
const thumbOf = (p) => p.thumbUrl || (p.mediaKind === "video" ? p.poster || "" : p.mediaUrl);
// Same markup as plateCard() in overlay/app/card.js.
const plateCardHtml = (p, { lazy = true } = {}) => {
  const video = p.mediaKind === "video";
  return `<a class="card" href="/p/${encodeURIComponent(p.id)}" data-id="${esc(p.id)}"${video ? ` data-preview="${esc(previewOf(p))}" data-master="${esc(p.mediaUrl)}"` : ""}>
  <div class="card-media"><img src="${esc(thumbOf(p))}" data-full="${esc(video ? p.poster || "" : p.mediaUrl)}" alt="${esc(p.title)}" width="${p.thumbWidth || 640}" height="${p.thumbHeight || 360}"${lazy ? ' loading="lazy"' : ""} decoding="async">${video ? `<span class="card-kind">${playSvg}Video</span>` : ""}</div>
  <div class="card-body">
    <div class="card-head"><h3 class="card-title">${esc(p.title)}</h3><span class="card-model">${esc(p.displayModel || "")}</span></div>
    <p class="prompt">${renderPrompt(p.segments)}</p>
  </div>
</a>`;
};
const FIRST = 12;
const images = plates.filter((p) => p.mediaKind === "image");
const videos = plates.filter((p) => p.mediaKind === "video");
const countBy = (list) => { const m = new Map(); for (const p of list) for (const t of p.tags || []) m.set(t, (m.get(t) || 0) + 1); return m; };
const browseFirst = (kind) => {
  const all = kind === "video" ? videos : images;
  const title = kind === "video" ? "Videos" : "Images";
  const perTag = countBy(all);
  return `<main class="wrap" id="main">
  <header class="ph">
    <div class="ph-top"><h1 class="h1">${title} <small class="num">${fmt(all.length)}</small></h1></div>
    <p class="lede">${kind === "video" ? "Short clips, each beside the exact prompt that made it. Hover a card to play it." : "Each picture sits beside the exact prompt that made it."} Marked phrases are the ones doing the work.</p>
  </header>
  <div class="filters">
    <nav class="chips carousel" aria-label="Categories"><div class="chips-track">
      <a class="chip" href="/${kind === "video" ? "videos" : "images"}/" aria-pressed="true">All</a>
      ${CATEGORIES.filter((c) => perTag.get(c.slug)).map((c) => `<a class="chip" href="/${kind === "video" ? "videos" : "images"}/?tag=${c.slug}">${esc(c.label)} <span class="num">${perTag.get(c.slug)}</span></a>`).join("")}
    </div></nav>
  </div>
  <div class="grid" style="margin-top:12px">${all.slice(0, FIRST).map((p, i) => plateCardHtml(p, { lazy: i >= 4 })).join("\n")}</div>
</main>`;
};
// Words: the whole phrase list, grouped by role, as overlay/app/views/browse.js draws it.
const wordUses = new Map();
for (const p of plates) {
  for (const s of p.segments) {
    for (const term of s.term ? [s.term] : s.terms || []) {
      let e = wordUses.get(term.t);
      if (!e) wordUses.set(term.t, (e = { term, plates: [] }));
      if (e.plates[e.plates.length - 1] !== p.id) e.plates.push(p.id);
    }
  }
}
const wordsByRole = new Map(ROLES.map((r) => [r.id, []]));
for (const w of wordUses.values()) wordsByRole.get(w.term.role)?.push(w);
for (const list of wordsByRole.values()) list.sort((a, b) => b.plates.length - a.plates.length);
const termLink = (w) => `<a class="term" data-role="${w.term.role}" href="/words/?w=${encodeURIComponent(w.term.t)}">${esc(w.term.t)} <span class="num">${w.plates.length}</span></a>`;
const wordsFirst = `<main class="wrap" id="main">
  <header class="ph">
    <h1 class="h1">Words <small class="num">${fmt(wordUses.size)}</small></h1>
    <p class="lede">The phrases that turn up again and again in the prompts here, grouped by the job they do. Pick one to read what it usually changes, then compare every image and video that used it.</p>
  </header>
  <div class="lex">${ROLES.filter((r) => wordsByRole.get(r.id).length).map((r) => `<section class="lex-role" data-role="${r.id}" id="${r.id}">
      <h2><i class="role-dot"></i>${esc(r.name)} <span class="num">${wordsByRole.get(r.id).length}</span></h2>
      <p>${esc(r.blurb)}</p>
      <div class="terms">${wordsByRole.get(r.id).map(termLink).join("")}</div>
    </section>`).join("")}</div>
  <p class="fine lex-foot">The number beside a phrase is how many prompts here use it. Explanations are PromptShare's reading of common prompt wording: models differ, and the same phrase can land differently from one prompt to the next.</p>
</main>`;
// Home: same choices as overlay/app/views/home.js (demo plates, featured rows).
const DEMOS = ["seed_cities_q_istanbul_bosphorus", "seed_landscapes_q_red_mesa", "seed_portrait_teal_hoops", "seed_comic_q_rooftop_courier"];
const demos = DEMOS.map((id) => byId.get(id)).filter((p) => p && p.segments.some((s) => s.note)).slice(0, 4);
const spread = (list, n) => {
  const groups = new Map();
  for (const p of list) groups.set(p.category, [...(groups.get(p.category) || []), p]);
  const out = [];
  for (let round = 0; out.length < n && round < 8; round++) for (const g of groups.values()) if (g[round] && out.length < n) out.push(g[round]);
  return out;
};
const shownIds = new Set(demos.map((p) => p.id));
const pool = (list) => { const f = list.filter((p) => p.featured && !shownIds.has(p.id)); return f.length >= 4 ? f : list; };
const featuredImages = spread(pool(images), 8);
const featuredVideos = spread(pool(videos), 4);
const demo0 = demos[0];
const demoMarks = demo0 ? demo0.segments.filter((s) => s.note) : [];
const demoHtml = demo0 ? (() => {
  let k = 0;
  const prompt = demo0.segments.map((s) => (s.note ? `<span class="mk${k === 0 ? " is-on" : ""}" data-role="${s.role}" data-k="${k++}">${esc(s.text)}</span>` : esc(s.text))).join("");
  const m = demoMarks[0];
  return `<div class="demo" aria-label="Example: a prompt read phrase by phrase">
        <div class="demo-shot"><img class="is-on" src="${esc(demo0.mediaKind === "image" ? String(demo0.mediaUrl).replace("/media/images/", "/demo/") : demo0.mediaUrl)}" alt="${esc(demo0.title)}" width="${demo0.width || 1280}" height="${demo0.height || 720}" fetchpriority="high" decoding="async"><a href="/p/${encodeURIComponent(demo0.id)}" aria-label="Open this plate"></a></div>
        <div class="demo-read">
          <p class="prompt">${prompt}</p>
          <p class="demo-note" aria-live="off"${m ? ` data-role="${m.role}"` : ""}>${m ? `<b>${esc(ROLE[m.role].name)}</b><span>${esc(m.note.means)}</span>` : ""}</p>
        </div>
        <div class="demo-bar"><span></span><a class="fine" href="/p/${encodeURIComponent(demo0.id)}" data-demo-link>Open this plate</a></div>
      </div>`;
})() : "";
const noteCount = Object.values(notesById).reduce((n, list) => n + list.length, 0);

/* ------------------------------------------------------------ template */

const LOGO = `<svg viewBox="0 0 48 48" aria-hidden="true"><defs><linearGradient id="ps-mark" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8ee9ff"/><stop offset="1" stop-color="#c4a6ff"/></linearGradient></defs><rect x="3.2" y="6.4" width="28.4" height="16.8" rx="5.2" fill="#1c1e2c" stroke="url(#ps-mark)" stroke-width="1.7"/><path d="M8.2 14.8h9.2" fill="none" stroke="#f4f1ff" stroke-width="1.35" stroke-linecap="round" opacity="0.9"/><path d="M20.2 12.2 23.4 14.8 20.2 17.4" fill="none" stroke="#8ee9ff" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/><rect x="16.4" y="24.8" width="28.4" height="16.8" rx="5.2" fill="#1c1e2c" stroke="url(#ps-mark)" stroke-width="1.7"/><path d="M30.6 33.2h9.2" fill="none" stroke="#f4f1ff" stroke-width="1.35" stroke-linecap="round" opacity="0.9"/><path d="M27.8 30.6 24.6 33.2l3.2 2.6" fill="none" stroke="#c4a6ff" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

const HEADER = `<a class="skip" href="#main">Skip to content</a>
<header class="top">
  <div class="wrap top-in">
    <a class="brand" href="/" aria-label="PromptShare home">${LOGO}<span>PromptShare</span></a>
    <nav class="nav" aria-label="Sections">
      <a href="/images/">Images</a>
      <a href="/videos/">Videos</a>
      <a href="/games/">Games</a>
      <a href="/words/">Words</a>
      <a href="/learn/">Learn</a>
    </nav>
    <div class="top-tools">
      <form class="search" role="search" action="/search/" method="get">
        <label class="sr" for="q">Search prompts</label>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 21 21"/></svg>
        <input id="q" name="q" type="search" placeholder="Search prompts" autocomplete="off" enterkeyhint="search">
        <kbd aria-hidden="true">/</kbd>
      </form>
      <button type="button" class="icon-btn theme-btn" aria-label="Switch colour mode">
        <svg class="i-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg>
        <svg class="i-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>
      </button>
    </div>
  </div>
</header>`;

const FOOTER = `<footer class="foot">
  <div class="wrap foot-in">
    <div>
      <a class="brand" href="/">${LOGO}<span>PromptShare</span></a>
      <p>An educational gallery of AI-generated images, videos and games, each shown with the prompt that made it. Not a generator, not a model vendor, not a marketplace. Notes are PromptShare's interpretations, not professional advice.</p>
    </div>
    <nav aria-label="Browse">
      <h2>Browse</h2>
      <ul><li><a href="/images/">Images</a></li><li><a href="/videos/">Videos</a></li><li><a href="/games/">Games</a></li><li><a href="/words/">Words</a></li><li><a href="/learn/">Learn</a></li></ul>
    </nav>
    <nav aria-label="About">
      <h2>About</h2>
      <ul><li><a href="/about/">About</a></li><li><a href="/contact/">Contact</a></li><li><a href="/terms/">Terms</a></li><li><a href="/privacy/">Privacy</a></li><li><a href="/cookies/">Cookies</a></li></ul>
    </nav>
  </div>
</footer>`;

// Modules app.js imports, listed so the browser fetches them in parallel instead of discovering them one by one.
const SHARED_MODULES = ["data.js", "ui.js", "card.js", "carousel.js", "marks.js", "roles.js"];
const VIEW_MODULES = ["views/home.js", "views/browse.js", "views/plate.js"];

const safeJson = (obj) => JSON.stringify(obj).replace(/</g, "\\u003c");
const ldTag = (obj, attrs = "") => `\n    <script type="application/ld+json"${attrs}>${safeJson(obj)}</script>`;
const ORG_LD = {
  "@type": "Organization",
  "@id": `${ORIGIN}/#organization`,
  name: "PromptShare",
  url: ORIGIN,
  logo: { "@type": "ImageObject", url: `${ORIGIN}/icon-192.png`, width: 192, height: 192 },
};
const breadcrumbLd = (items) => ({
  "@type": "BreadcrumbList",
  itemListElement: items.map(([name, path], idx) => ({
    "@type": "ListItem",
    position: idx + 1,
    name,
    item: path.startsWith("http") ? path : `${ORIGIN}${path}`,
  })),
});

/**
 * A full document.
 * `app: true` marks a gallery page whose #root is drawn by /app/app.js; `root` is what shows
 * until then (and what search engines read). `functions/p/[id].ts` reuses the home document as
 * the shell for plate pages and swaps the #root…</noscript> block, so that block keeps this exact shape.
 */
function page({ path, title, description, root, app = false, bodyAttrs = "", htmlAttrs = "", robots = "index,follow", canonical = path, image = "/og.png", ogType = "website", extraModules = [], extraHead = "", ads = true }) {
  const url = ORIGIN + canonical;
  // 404 and /search/ pass ads: false. Every other document keeps the loader.
  const adsense = ads
    ? `    <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-4059575347806121"
     crossorigin="anonymous"></script>
`
    : "";
  const ogImgDims =
    image === "/og.png"
      ? `    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
`
      : "";
  const preloadModules = [...new Set([...(app ? [...SHARED_MODULES, ...VIEW_MODULES] : SHARED_MODULES), ...extraModules])];
  return `<!doctype html>
<html lang="en"${htmlAttrs}>
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
<!-- Google tag (gtag.js) -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-3NENPL8C1E"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());

  gtag('config', 'G-3NENPL8C1E');
</script>
${adsense}    <meta name="robots" content="${robots}" />
    <title>${esc(title)}</title>
    <meta name="description" content="${esc(description)}" />
    <link rel="canonical" href="${esc(url)}" />
    <meta name="theme-color" content="#0c0e12" />
    <meta name="color-scheme" content="light dark" />
    <script>try{var t=localStorage.getItem("ps-theme");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}</script>
    <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
    <link rel="apple-touch-icon" href="/icon-192.png" />
    <link rel="manifest" href="/site.webmanifest" />
    <meta property="og:locale" content="en_US" />
    <meta property="og:type" content="${esc(ogType)}" />
    <meta property="og:site_name" content="PromptShare" />
    <meta property="og:url" content="${esc(url)}" />
    <meta property="og:title" content="${esc(title)}" />
    <meta property="og:description" content="${esc(description)}" />
    <meta property="og:image" content="${esc(ORIGIN + image)}" />
${ogImgDims}    <meta property="og:image:alt" content="${esc(title)}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${esc(title)}" />
    <meta name="twitter:description" content="${esc(description)}" />
    <meta name="twitter:image" content="${esc(ORIGIN + image)}" />
    <link rel="preload" href="/fonts/outfit-normal-400.woff2" as="font" type="font/woff2" crossorigin />
    <link rel="preload" href="/fonts/fraunces-normal-500.woff2" as="font" type="font/woff2" crossorigin />
    <link rel="stylesheet" href="/app/app.css?v=${V}" />
    <link rel="modulepreload" href="/app/app.js?v=${V}" />
${preloadModules.map((m) => `    <link rel="modulepreload" href="/app/${m}" />`).join("\n")}${app ? `
    <link rel="preload" href="/api/catalog" as="fetch" crossorigin />` : ""}
    <script type="module" src="/app/app.js?v=${V}"></script>${extraHead}
  </head>
  <body data-shell="${app ? "app" : "page"}"${bodyAttrs}>
${HEADER}
    <div id="root">${root}</div>
    <noscript><p class="wrap fine" style="padding-block:16px">${app ? `The first plates are shown above. Filtering, search and the rest of the gallery need JavaScript; the <a href="/about/">About</a> page and the policy pages work without it.` : `PromptShare needs JavaScript to draw the gallery. The <a href="/about/">About</a> page and the policy pages work without it.`}</p></noscript>
${FOOTER}
  </body>
</html>
`;
}

const skeleton = (n = 8) => `<div class="grid" aria-hidden="true">${'<div class="skel skel-card"></div>'.repeat(n)}</div>`;
const browseRoot = (h1, lede) => `<main class="wrap" id="main"><header class="ph"><div class="ph-top"><h1 class="h1">${h1}</h1></div><p class="lede">${lede}</p></header>${skeleton()}</main>`;

/* --------------------------------------------------------------- home */

const HOME_DESC = "PromptShare is a curated gallery of AI images, videos, and games—each beside its exact prompt—plus 8 free interactive AI prompting courses.";
const HERO_WORDS = `<p class="hero-words"><a href="/words/">Words</a>: the phrases that do the work, each one explained, with every prompt here that uses it.</p>`;
const HOME_LEARN_CARDS = [
  { stage: 1, level: "Novice", role: "setting", slug: "ai-visual-foundations", title: "Day 0: How Generative AI Makes Images & Video", desc: "Start with zero experience—how diffusion and flow-matching models read prompts, plus safe commercial practice." },
  { stage: 3, level: "Intermediate", role: "light", slug: "photography-lighting-style", title: "Composition, Photography, Lighting & Style", desc: "Real cinematography, lens focal lengths, lighting rigs, and material vocabulary that eliminate generic AI looks." },
  { stage: 4, level: "Intermediate", role: "motion", slug: "video-prompting-fundamentals", title: "AI Video Prompting & Motion Direction", desc: "Single-shot structure, camera movement language, physics, rack focus, and native soundscapes for AI video." },
  { stage: 8, level: "Expert", role: "camera", slug: "expert-prompt-craft", title: "Expert Craft: Debugging & Multi-Shot Systems", desc: "Master the 12-flaw diagnostic matrix, multi-subject attribute binding, cross-model translation, and 6-shot storyboards." },
];
const homeLearnBand = `<section class="band" aria-label="Free AI prompting courses">
    <div class="row-head"><h2 class="h2">Learn AI prompting</h2><a href="/learn/">All 8 courses · 40 lessons</a></div>
    <p class="lede">Go from Day 0 novice to visual director with 40 deep lessons, interactive prompt labs, and 84 graded questions—synthesized from MIT, Anthropic, OpenAI, Google, xAI, Midjourney, Runway, FLUX, and Hugging Face.</p>
    <div class="home-learn">${HOME_LEARN_CARDS.map((c) => `<a class="panel home-learn-card" href="/learn/${c.slug}/" data-role="${c.role}"><span class="l-eyebrow l-role-txt">Stage ${c.stage} · ${c.level}</span><h3 class="h3">${esc(c.title)}</h3><p class="fine">${esc(c.desc)}</p><span class="l-open">Open course →</span></a>`).join("")}</div>
  </section>`;
const homeRoot = `<main id="main"><div class="wrap"><section class="hero"><div>
  <h1 class="display">The output, then the prompt.</h1>
  <p class="lede">A curated gallery of AI images, videos and games. Each one sits beside the exact prompt that made it, with the phrases that did the work marked and explained.</p>
  <div class="hero-go"><a class="btn btn-solid" href="/images/">Browse images</a><a class="btn" href="/videos/">Watch videos</a><a class="btn" href="/games/">Play games</a></div>
  ${HERO_WORDS}
  <p class="hero-counts num"><span><b>${fmt(images.length)}</b> images</span><span><b>${fmt(videos.length)}</b> videos</span><span><b>${fmt(games.length)}</b> games</span><span><b>${fmt(noteCount)}</b> prompt notes</span></p>
</div>${demoHtml || '<div class="demo" aria-hidden="true"><div class="demo-shot skel"></div></div>'}</section>
  ${featuredImages.length ? `<section class="band"><div class="row-head"><h2 class="h2">Featured images</h2><a href="/images/">All images</a></div><div class="grid" data-row="images">${featuredImages.map((p) => plateCardHtml(p)).join("")}</div></section>` : ""}
  ${featuredVideos.length ? `<section class="band"><div class="row-head"><h2 class="h2">Featured videos</h2><a href="/videos/">All videos</a></div><div class="grid" data-row="videos">${featuredVideos.map((p) => plateCardHtml(p)).join("")}</div></section>` : ""}
  ${homeLearnBand}
</div></main>`;
const panelsRoot = `<main id="main" class="panels"><div class="panels-say"><h1>The output, then the prompt.</h1><p>AI images, videos and games, each beside the exact prompt that made it.</p></div></main>`;
const homeLd = ldTag(
  {
    "@context": "https://schema.org",
    "@graph": [
      ORG_LD,
      {
        "@type": "WebSite",
        "@id": `${ORIGIN}/#website`,
        name: "PromptShare",
        url: `${ORIGIN}/`,
        description: HOME_DESC,
        publisher: { "@id": `${ORIGIN}/#organization` },
        inLanguage: "en",
        potentialAction: {
          "@type": "SearchAction",
          target: `${ORIGIN}/search/?q={search_term_string}`,
          "query-input": "required name=search_term_string",
        },
      },
    ],
  },
  " data-home-ld",
);
const homeMeta = { title: "PromptShare — The output, then the prompt", description: HOME_DESC, app: true, extraHead: homeLd };

write("index.html", page({ ...homeMeta, path: "/", root: HOME === "panels" ? panelsRoot : homeRoot, htmlAttrs: HOME === "panels" ? ' data-home="panels"' : "", bodyAttrs: HOME === "panels" ? ' class="panels-page"' : "" }));
write("start/index.html", page({ ...homeMeta, path: "/start/", canonical: "/", robots: "noindex,follow", ads: false, root: homeRoot }));
write("panels/index.html", page({ ...homeMeta, path: "/panels/", canonical: "/", robots: "noindex,follow", ads: false, root: panelsRoot, bodyAttrs: ' class="panels-page"' }));

/* ------------------------------------------------------------- browse */

const imagesDesc = "Curated AI images, each with the exact prompt that made it and notes on which phrases did the work.";
const videosDesc = "Curated AI video clips, each with the exact prompt that made it and notes on which phrases did the work.";
const wordsDesc = "The phrases that turn up again and again in AI prompts, what each one tends to change, and every image and video here that used it.";

write("images/index.html", page({
  path: "/images/", app: true, title: "Images — PromptShare", description: imagesDesc, root: browseFirst("image"),
  extraHead: ldTag({
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "CollectionPage", name: "AI Image Gallery — PromptShare", url: `${ORIGIN}/images/`, description: imagesDesc, isPartOf: { "@id": `${ORIGIN}/#website` } },
      breadcrumbLd([["Home", "/"], ["Images", "/images/"]]),
    ],
  }),
}));
write("videos/index.html", page({
  path: "/videos/", app: true, title: "Videos — PromptShare", description: videosDesc, root: browseFirst("video"),
  extraHead: ldTag({
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "CollectionPage", name: "AI Video Gallery — PromptShare", url: `${ORIGIN}/videos/`, description: videosDesc, isPartOf: { "@id": `${ORIGIN}/#website` } },
      breadcrumbLd([["Home", "/"], ["Videos", "/videos/"]]),
    ],
  }),
}));
write("words/index.html", page({
  path: "/words/", app: true, title: "Words — PromptShare", description: wordsDesc, root: wordsFirst,
  extraHead: ldTag({
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "DefinedTermSet",
        name: "PromptShare Words — AI Prompt Phrase Glossary",
        url: `${ORIGIN}/words/`,
        description: wordsDesc,
        hasDefinedTerm: [...wordUses.values()].slice(0, 30).map((w) => ({
          "@type": "DefinedTerm",
          name: w.term.t,
          description: w.term.means || `${ROLE[w.term.role]?.name || w.term.role} prompt phrase used in ${w.plates.length} PromptShare plates.`,
          url: `${ORIGIN}/words/?w=${encodeURIComponent(w.term.t)}`,
        })),
      },
      breadcrumbLd([["Home", "/"], ["Words", "/words/"]]),
    ],
  }),
}));
write("search/index.html", page({ path: "/search/", app: true, ads: false, robots: "noindex,follow", title: "Search — PromptShare", description: "Search PromptShare by prompt, title, category or model.", root: browseRoot("Search", "Search titles, prompts, categories and model names.") }));
write("404.html", page({ path: "/404", ads: false, robots: "noindex", title: "Not found — PromptShare", description: "That page isn't here.", root: `<main class="wrap" id="main"><div class="status"><h1 class="h2">That page isn't here</h1><p>Try <a href="/images/">Images</a>, <a href="/videos/">Videos</a> or <a href="/games/">Games</a>.</p></div></main>` }));

/* -------------------------------------------------------------- games */

const playIcon = `<svg viewBox="0 0 12 12" fill="currentColor" aria-hidden="true"><path d="M3 1.6v8.8a.6.6 0 0 0 .9.5l7-4.4a.6.6 0 0 0 0-1L3.9 1.1a.6.6 0 0 0-.9.5z"/></svg>`;
const gameCard = (g) => `<a class="card game-card" href="/games/${g.slug}/" data-diff="${g.diff}">
  <div class="card-media"><img src="${g.poster}" alt="${esc(g.title)} — AI-prompted browser game" width="640" height="480" loading="lazy" decoding="async"><span class="card-kind">${playIcon}Play</span></div>
  <div class="card-body"><div class="card-head"><h2 class="card-title">${esc(g.title)}</h2><span class="diff" data-diff="${g.diff}">${esc(g.label)}</span></div><p class="prompt">${esc(g.prompt)}</p></div>
</a>`;

const gamesDesc = "Small browser games, each written by an AI model from a single prompt. Play one, then read the prompt that made it.";
write("games/index.html", page({
  path: "/games/", bodyAttrs: ' data-page="games"', extraModules: ["game.js"], title: "Games — PromptShare",
  description: gamesDesc,
  extraHead: ldTag({
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        name: "AI-Prompted Browser Games — PromptShare",
        url: `${ORIGIN}/games/`,
        description: gamesDesc,
        mainEntity: {
          "@type": "ItemList",
          numberOfItems: games.length,
          itemListElement: games.map((g, idx) => ({
            "@type": "ListItem",
            position: idx + 1,
            url: `${ORIGIN}/games/${g.slug}/`,
            name: g.title,
          })),
        },
      },
      breadcrumbLd([["Home", "/"], ["Games", "/games/"]]),
    ],
  }),
  root: `<main class="wrap" id="main">
  <header class="ph">
    <div class="ph-top">
      <h1 class="h1">Games <small class="num">${games.length}</small></h1>
      <div class="toolbar"><div class="seg" role="group" aria-label="Difficulty" data-diff-filter>
        <button type="button" data-diff="" aria-pressed="true">All</button><button type="button" data-diff="simple" aria-pressed="false">Simple</button><button type="button" data-diff="mid" aria-pressed="false">Mid</button><button type="button" data-diff="advanced" aria-pressed="false">Advanced</button>
      </div></div>
    </div>
    <div class="arcade-row">
      <div>
        <p class="lede">Small browser games, each written by an AI model from a single prompt. Play one, then read the prompt that made it.</p>
        <p class="arcade-note">See and play more advanced games made through prompting on <a href="https://promptarcade.games/" target="_blank" rel="noopener">PromptArcade.Games</a>.</p>
      </div>
      <div class="arcade-window">
        <div class="arcade-chrome" aria-hidden="true"><span class="arcade-dots"><i></i><i></i><i></i></span><span class="arcade-url">promptarcade.games</span></div>
        <div class="arcade-view">
          <img class="arcade-shot" src="/games/promptarcade-home-2026-11.webp" alt="PromptArcade.Games homepage preview" width="960" height="600" decoding="async">
        </div>
        <a class="arcade-open" href="https://promptarcade.games/" target="_blank" rel="noopener"><span class="sr">Open PromptArcade.Games</span></a>
      </div>
    </div>
  </header>
  <div class="grid">${games.map(gameCard).join("\n")}</div>
</main>`,
}));

const chevron = `<svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.5 2.5 8 6l-3.5 3.5"/></svg>`;
const expand = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>`;
const arrow = (d) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;

games.forEach((g, i) => {
  const segments = segment(g.prompt, g.notes, matcher);
  const marks = segments.filter((s) => s.role);
  const roles = ROLES.filter((r) => marks.some((m) => m.role === r.id));
  const prev = games[i - 1];
  const next = games[i + 1];
  const step = (to, label, d) => (to ? `<a class="btn step-btn" href="/games/${to.slug}/" aria-label="${label}: ${esc(to.title)}" title="${label}">${arrow(d)}</a>` : `<a class="btn step-btn" aria-disabled="true" aria-label="${label}">${arrow(d)}</a>`);
  write(`games/${g.slug}/index.html`, page({
    path: `/games/${g.slug}/`, bodyAttrs: ' data-page="game"', extraModules: ["game.js"], title: `${g.title} — PromptShare Games`, description: g.description, image: "/og.png",
    extraHead: ldTag({
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "VideoGame",
          name: g.title,
          description: g.description,
          url: `${ORIGIN}/games/${g.slug}/`,
          image: `${ORIGIN}/og.png`,
          gamePlatform: "Web browser",
          applicationCategory: "Game",
          operatingSystem: "Any",
          isAccessibleForFree: true,
          offers: { "@type": "Offer", price: 0, priceCurrency: "USD", availability: "https://schema.org/InStock" },
          publisher: ORG_LD,
        },
        breadcrumbLd([["Home", "/"], ["Games", "/games/"], [g.title, `/games/${g.slug}/`]]),
      ],
    }),
    root: `<main class="wrap" id="main">
  <nav class="crumbs" aria-label="Where you are">
    <a href="/games/">Games</a>${chevron}<a href="/games/?diff=${g.diff}">${esc(g.label)}</a>
    <span class="step"><span class="fine num" style="align-self:center;margin-right:6px">${i + 1} of ${games.length}</span>${step(prev, "Previous game", "M15 5l-7 7 7 7")}${step(next, "Next game", "M9 5l7 7-7 7")}</span>
  </nav>
  <h1 class="h1">${esc(g.title)}</h1>
  <p class="facts"><span class="tag">${esc(g.model)}</span><span class="tag">Game</span><span class="diff" data-diff="${g.diff}">${esc(g.label)}</span></p>
  <div class="game" data-game="${g.slug}">
    <div class="game-stage">
      <div class="game-frame"><iframe src="/games/play/${g.slug}.html" title="${esc(g.title)}" loading="eager" allow="fullscreen; autoplay"></iframe></div>
      <div class="stage-tools"><span class="fine">Runs in your browser. Nothing to install.</span><button type="button" class="btn btn-quiet btn-sm" data-full>${expand}Full screen</button></div>
    </div>
    <aside class="board" aria-label="Top 10 scores">
      <h2>Top 10</h2>
      <p class="fine" id="ps-score-empty">No scores yet. Be the first.</p>
      <ol id="ps-board"></ol>
      <div class="board-who" id="ps-who"></div>
    </aside>
  </div>
  <div class="game-read">
    <section class="panel" aria-label="The prompt">
      <div class="panel-head"><h2>The prompt</h2><button type="button" class="btn btn-solid btn-sm" data-copy-prompt>Copy prompt</button></div>
      <p class="prompt" id="prompt">${renderPrompt(segments, { interactive: true })}</p>
      <ul class="legend">${roles.map((r) => `<li data-role="${r.id}"><i></i>${esc(r.name)}</li>`).join("")}</ul>
    </section>
    <section class="notes">
      <h2 class="h2">What each part does</h2>
      <p class="fine">Notes are PromptShare's reading of this prompt, not the model's commentary.</p>
      <ol>${marks.map((m) => `<li><div class="note" data-role="${m.role}" data-n="${m.n}"><span><span class="note-kind">${esc(ROLE[m.role].name)}</span><span class="note-phrase">${esc(m.text)}</span><span class="note-means">${esc(m.note ? m.note.means : m.term.means)}</span></span></div></li>`).join("")}</ol>
    </section>
  </div>
  <p class="fine disclaimer">Self-contained HTML and canvas, running on this site. No account and no upload. Scores are stored under the display name you choose.</p>
</main>`,
  }));
});

/* -------------------------------------------------------------- learn */

const learnUrls = buildLearnSite({ write, page, esc, byId, thumbOf, wordsByRole });

// Keep overlay/sitemap.xml synced with all /learn/* URLs (idempotent).
try {
  const smPath = join(OUT, "sitemap.xml");
  let sm = readFileSync(smPath, "utf8");
  sm = sm.replace(/\s*<url>\s*<loc>https:\/\/promptshare\.co\/learn\/[^<]*<\/loc>[\s\S]*?<\/url>/g, "");
  const today = new Date().toISOString().slice(0, 10);
  const block = learnUrls
    .map((u) => `  <url>\n    <loc>${ORIGIN}${u}</loc>\n    <lastmod>${today}</lastmod>\n  </url>`)
    .join("\n");
  sm = sm.replace(/\s*<\/urlset>\s*$/, `\n${block}\n</urlset>\n`);
  writeFileSync(smPath, sm);
} catch { /* ignore if sitemap missing */ }

/* ---------------------------------------------------------- documents */

const NO_ADS_DOCS = new Set(["contact", "privacy", "terms", "cookies"]);
for (const file of readdirSync(join(REPO, "content")).filter((f) => f.endsWith(".html"))) {
  const name = file.replace(/\.html$/, "");
  const src = read(`content/${file}`);
  const title = /<!-- title: (.*?) -->/.exec(src)?.[1] || name;
  const description = /<!-- description: (.*?) -->/.exec(src)?.[1] || "";
  const body = src.replace(/<!-- (title|description): .*? -->\n?/g, "");
  const label = name.charAt(0).toUpperCase() + name.slice(1);
  write(`${name}/index.html`, page({
    path: `/${name}/`, title, description, ads: !NO_ADS_DOCS.has(name),
    extraHead: ldTag({
      "@context": "https://schema.org",
      "@graph": [
        { "@type": "WebPage", name: title, url: `${ORIGIN}/${name}/`, description, isPartOf: { "@id": `${ORIGIN}/#website` } },
        breadcrumbLd([["Home", "/"], [label, `/${name}/`]]),
      ],
    }),
    root: `<main class="wrap" id="main"><article class="doc">${body}</article></main>`,
  }));
}

console.log(`built ${HOME === "panels" ? "three-panel" : "new"} home at / + ${learnUrls.length} Learn pages, version ${V}`);
