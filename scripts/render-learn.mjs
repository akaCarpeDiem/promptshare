/**
 * Static HTML generator for PromptShare Learn (/learn/*) — Deep-Dive Edition.
 * Renders 8 courses, 40 lessons (with reference tables, Bad->Better->Expert prompt
 * evolutions, embedded gallery plates, and 5 interactive lab types), 8 course quizzes,
 * 1 Final Expert Capstone Exam, and the Sources bibliography page.
 */
import {
  learnCourses,
  learnQuizzes,
  QUIZ_BY_SLUG,
  capstoneExam,
  learnSources,
  SOURCE_KINDS,
  resolveSources,
  lessonKey,
  TOTAL_LESSONS,
  TOTAL_MINUTES,
  TOTAL_QUIZZES,
  TOTAL_QUESTIONS,
  usesForSource,
} from "../content/learn/index.mjs";
import { ROLES, ROLE } from "../overlay/app/roles.js";
import { renderPrompt } from "../overlay/app/marks.js";

const ORIGIN = "https://promptshare.co";
const chevron = `<svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.5 2.5 8 6l-3.5 3.5"/></svg>`;
const playSvg = `<svg viewBox="0 0 12 12" fill="currentColor" aria-hidden="true"><path d="M3 1.6v8.8a.6.6 0 0 0 .9.5l7-4.4a.6.6 0 0 0 0-1L3.9 1.1a.6.6 0 0 0-.9.5z"/></svg>`;

const safeJson = (obj) => JSON.stringify(obj).replace(/</g, "\\u003c");

function ringSvg({ size = 56, stroke = 4.5, label = "0/5", role = "detail", extraAttrs = "" }) {
  const r = (size - stroke) / 2;
  const c = (2 * Math.PI * r).toFixed(2);
  return `<div class="l-ring" data-role="${role}" style="width:${size}px;height:${size}px" ${extraAttrs}>
    <svg viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" aria-hidden="true">
      <circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="var(--line)" stroke-width="${stroke}" />
      <circle data-ring-fill cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="var(--role)" stroke-width="${stroke}" stroke-linecap="round" stroke-dasharray="${c}" stroke-dashoffset="${c}" transform="rotate(-90 ${size / 2} ${size / 2})" />
    </svg>
    <span class="l-ring-lbl num" data-ring-label>${label}</span>
  </div>`;
}

function plateStudyHtml(plate, esc, thumbOf) {
  if (!plate) return "";
  const video = plate.mediaKind === "video";
  const thumb = thumbOf(plate);
  const marks = (plate.segments || []).filter((s) => s.note || s.term);
  const notes = marks.filter((s) => s.note).slice(0, 4);
  return `<aside class="l-plate-study" aria-label="PromptShare gallery study plate">
    <div class="l-plate-top">
      <span class="l-eyebrow">Gallery study plate · ${video ? "Video" : "Image"} · ${esc(plate.displayModel || "")}</span>
      <a class="fine" href="/p/${encodeURIComponent(plate.id)}">Open full plate →</a>
    </div>
    <div class="l-plate-grid">
      <a class="l-plate-media" href="/p/${encodeURIComponent(plate.id)}">
        <img src="${esc(thumb)}" alt="${esc(plate.title)}" width="${plate.thumbWidth || 640}" height="${plate.thumbHeight || 360}" loading="lazy" decoding="async">
        ${video ? `<span class="card-kind">${playSvg}Watch clip</span>` : ""}
      </a>
      <div class="l-plate-read">
        <h3 class="h3">${esc(plate.title)}</h3>
        <p class="prompt">${renderPrompt(plate.segments || [])}</p>
        ${
          notes.length
            ? `<ul class="l-plate-notes">${notes
                .map(
                  (m) => `<li data-role="${m.role}"><b>${esc(ROLE[m.role]?.name || m.role)}:</b> <code class="mono">${esc(m.text)}</code> — ${esc(m.note.means)}</li>`,
                )
                .join("")}</ul>`
            : ""
        }
      </div>
    </div>
  </aside>`;
}

function tableHtml(table, esc) {
  if (!table || !table.headers?.length) return "";
  return `<div class="l-table-wrap"><table class="l-table">
    <thead><tr>${table.headers.map((h) => `<th>${esc(h)}</th>`).join("")}</tr></thead>
    <tbody>${(table.rows || []).map((row) => `<tr>${row.map((cell, ci) => `<td${ci === 0 ? ' class="l-td-lead"' : ""}>${esc(cell)}</td>`).join("")}</tr>`).join("")}</tbody>
  </table></div>`;
}

function evolutionHtml(evo, esc) {
  if (!Array.isArray(evo) || !evo.length) return "";
  return `<div class="l-evo" aria-label="Prompt evolution from weak to expert">
    ${evo
      .map(
        (step) => `<div class="l-evo-card" data-tier="${esc(step.tier.toLowerCase())}">
      <div class="l-callout-head">
        <span class="l-evo-tier">${esc(step.tier)}</span>
        ${step.tier.toLowerCase() === "expert" ? `<button type="button" class="btn btn-quiet btn-sm" data-copy-callout>Copy</button>` : ""}
      </div>
      <p class="l-evo-prompt prompt">${esc(step.prompt)}</p>
      <p class="l-evo-note fine">${esc(step.note)}</p>
    </div>`,
      )
      .join("")}
  </div>`;
}

function ldScript(obj) {
  return `\n    <script type="application/ld+json">${safeJson(obj)}</script>`;
}

const ORG_LD = { "@type": "Organization", name: "PromptShare", url: ORIGIN };
const FREE_OFFER = { "@type": "Offer", price: 0, priceCurrency: "USD", availability: "https://schema.org/InStock", category: "Free" };

function crumbLd(items) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map(([name, path], idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name,
      item: `${ORIGIN}${path}`,
    })),
  };
}

function metaDesc(text, max = 158) {
  const clean = String(text || "").replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  const firstSentence = clean.match(/^[^.!?]+[.!?]/);
  if (firstSentence && firstSentence[0].length >= 90 && firstSentence[0].length <= max) {
    return firstSentence[0];
  }
  const cut = clean.slice(0, max - 1).replace(/\s+\S*$/, "").replace(/[,;:\-—\s]+$/, "");
  return `${cut}…`;
}

export function buildLearnSite({ write, page, esc, byId, thumbOf, wordsByRole }) {
  const createdUrls = [];
  const totalHours = (TOTAL_MINUTES / 60).toFixed(1).replace(/\.0$/, "");
  const allQuizzes = [...learnQuizzes, ...(capstoneExam ? [capstoneExam] : [])];

  /* ------------------------------------------------------ 1. /learn/ Hub */
  const hubLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ItemList",
        name: "PromptShare Learn — Complete AI Image & Video Prompting Masterclass",
        description: `${learnCourses.length} deep-dive courses, ${TOTAL_LESSONS} lessons with interactive labs and a live prompt coach, and ${TOTAL_QUESTIONS} graded questions from Day-0 novice to expert.`,
        numberOfItems: learnCourses.length,
        itemListElement: learnCourses.map((c, i) => ({
          "@type": "ListItem",
          position: i + 1,
          item: {
            "@type": "Course",
            name: c.title,
            description: metaDesc(c.description, 220),
            url: `${ORIGIN}/learn/${c.slug}/`,
            educationalLevel: c.levelLabel,
            isAccessibleForFree: true,
            offers: FREE_OFFER,
            provider: ORG_LD,
          },
        })),
      },
      crumbLd([["Home", "/"], ["Learn", "/learn/"]]),
    ],
  };

  const featuredWords = [];
  for (const r of ROLES) {
    const top = (wordsByRole.get(r.id) || [])[0];
    if (top) featuredWords.push(top);
  }

  write(
    "learn/index.html",
    page({
      path: "/learn/",
      bodyAttrs: ' data-page="learn"',
      extraModules: ["learn.js"],
      title: "Learn AI Image & Video Prompting — PromptShare",
      description: metaDesc(`${learnCourses.length} free deep-dive courses, ${TOTAL_LESSONS} lessons with interactive labs and live prompt coaching, and ${TOTAL_QUESTIONS} graded questions from novice to expert.`),
      extraHead: ldScript(hubLd),
      root: `<main class="wrap l-main" id="main">
  <section class="l-hero">
    <div class="l-hero-copy">
      <p class="l-eyebrow">Learn · ${learnCourses.length} courses · ${TOTAL_LESSONS} deep lessons · ${TOTAL_QUESTIONS} quiz questions · Free</p>
      <h1 class="display l-display">From absolute novice to visual director.</h1>
      <p class="lede">A complete, end-to-end masterclass in generative AI image and video prompting. About ${totalHours} hours from Day 0 to expert—combining real PromptShare plates, reference tables, Bad → Better → Expert walkthroughs, hands-on labs, a live prompt coach, and graded exams.</p>
      <p class="fine l-method-note">Compiled and synthesized from free public courses, official guides, and foundational papers by <strong>MIT, Anthropic, OpenAI, Google, xAI (Grok), Midjourney, Runway, Black Forest Labs (FLUX), ComfyUI, and Hugging Face</strong>—stripping out overlapping repetition into one cohesive curriculum. <a href="/learn/sources/">See all ${learnSources.length} sources →</a></p>
      <div class="hero-go">
        <a class="btn btn-solid" href="/learn/${learnCourses[0].slug}/">Start from Day 0</a>
        <a class="btn" href="#courses">Browse all ${learnCourses.length} courses</a>
        <a class="btn" href="/learn/sources/">Sources (${learnSources.length})</a>
      </div>
    </div>
    <div class="l-dash panel" data-learn-summary data-total-lessons="${TOTAL_LESSONS}">
      <div class="l-dash-top">
        <span class="l-eyebrow">Your progress</span>
        <div class="l-dash-tools">
          <button type="button" class="l-sync-btn" data-sync-open>Sync / Backup</button>
          <button type="button" class="l-reset" data-sum-reset hidden>Reset</button>
        </div>
      </div>
      <div class="l-dash-body">
        <div class="l-ring" data-role="detail" style="width:94px;height:94px">
          <svg viewBox="0 0 94 94" width="94" height="94" aria-hidden="true">
            <circle cx="47" cy="47" r="43" fill="none" stroke="var(--line)" stroke-width="6" />
            <circle data-ring-fill cx="47" cy="47" r="43" fill="none" stroke="var(--role)" stroke-width="6" stroke-linecap="round" stroke-dasharray="270.18" stroke-dashoffset="270.18" transform="rotate(-90 47 47)" />
          </svg>
          <span class="l-ring-lbl l-ring-big num"><b data-sum-pct>0%</b><small>done</small></span>
        </div>
        <div class="l-dash-stats">
          <div><b class="num" data-sum-done>0</b><span>of ${TOTAL_LESSONS} lessons</span></div>
          <div><b class="num" data-sum-quizzes>0</b><span>of ${TOTAL_QUIZZES} exams</span></div>
          <div><b class="num" data-sum-xp>0</b><span>XP · <em data-sum-rank>Novice</em></span></div>
        </div>
      </div>
      <p class="fine">Saves automatically in this browser. No account needed — use Sync / Backup to move progress to another device.</p>
      <dialog class="l-sync-dlg" data-sync-dialog aria-labelledby="l-sync-title">
        <div class="l-sync-head">
          <div>
            <p class="l-eyebrow">Cross-device progress · Zero accounts</p>
            <h2 class="h2" id="l-sync-title">Sync or back up your progress</h2>
          </div>
          <button type="button" class="icon-btn" data-sync-close aria-label="Close">×</button>
        </div>
        <p class="fine">Your completed lessons, labs, and quiz scores are packed into a compact code right in your browser—nothing is sent to a server.</p>
        <div class="l-sync-sec">
          <span class="l-tag">Your current sync code</span>
          <div class="l-sync-code-row">
            <code class="l-sync-code mono" data-sync-code>PS1-0-0-_________</code>
          </div>
          <div class="l-sync-actions">
            <button type="button" class="btn btn-solid btn-sm" data-sync-copy-code>Copy code</button>
            <button type="button" class="btn btn-sm" data-sync-copy-link>Copy sync link</button>
          </div>
        </div>
        <div class="l-sync-sec">
          <label class="l-tag" for="l-sync-in">Restore from another device</label>
          <input id="l-sync-in" class="l-sync-in mono" type="text" placeholder="Paste a PS1-... code or sync link" autocomplete="off" spellcheck="false" data-sync-input />
          <div class="l-sync-actions">
            <button type="button" class="btn btn-solid btn-sm" data-sync-import>Merge progress</button>
            <span class="fine" data-sync-msg>Merges safely—won't erase lessons already done here.</span>
          </div>
        </div>
      </dialog>
      <script type="application/json" data-learn-manifest>${safeJson({
        lessons: learnCourses.flatMap((c) => c.modules.map((m) => lessonKey(c.slug, m.slug))),
        quizzes: allQuizzes.map((q) => ({ slug: q.slug, total: q.questions.length, pass: q.isCapstone ? 0.8 : 0.7 })),
      })}</script>
    </div>
  </section>

  <section class="l-journey" aria-label="8-stage learning roadmap">
    <ol class="l-stages">
      ${learnCourses
        .map(
          (c) => `<li data-role="${c.roleAccent}">
        <a href="#course-${c.slug}">
          <span class="l-stage-dot num">${c.stage}</span>
          <span class="l-stage-lvl">Stage ${c.stage} · ${esc(c.levelLabel)}</span>
          <span class="l-stage-name">${esc(c.title)}</span>
        </a>
      </li>`,
        )
        .join("")}
    </ol>
  </section>

  <section class="l-band" id="courses">
    <div class="row-head">
      <h2 class="h2">Curriculum: Day 0 Novice to Expert</h2>
      <span class="fine num">${learnCourses.length} courses · ${TOTAL_LESSONS} lessons · ${TOTAL_MINUTES} min total</span>
    </div>
    <div class="l-course-grid">
      ${learnCourses
        .map((c) => {
          const mins = c.modules.reduce((n, m) => n + m.minutes, 0);
          const keys = c.modules.map((m) => lessonKey(c.slug, m.slug)).join(",");
          return `<article class="l-course panel" id="course-${c.slug}" data-role="${c.roleAccent}">
            <div class="l-course-head">
              <div>
                <p class="l-eyebrow l-role-txt">Stage ${c.stage} · ${esc(c.levelLabel)}</p>
                <h3 class="l-course-title"><a href="/learn/${c.slug}/">${esc(c.title)}</a></h3>
              </div>
              ${ringSvg({ size: 52, stroke: 4, label: `0/${c.modules.length}`, role: c.roleAccent, extraAttrs: `data-course-ring data-keys="${esc(keys)}"` })}
            </div>
            <p class="l-course-tag">${esc(c.tagline)}</p>
            <p class="fine l-course-desc">${esc(c.description)}</p>
            <ul class="l-outcomes">
              ${c.outcomes.slice(0, 3).map((o) => `<li>${esc(o)}</li>`).join("")}
            </ul>
            <div class="l-course-foot">
              <span class="fine num">${c.modules.length} lessons · ${mins} min · 8-Q quiz</span>
              <a class="l-open" href="/learn/${c.slug}/">Open course →</a>
            </div>
          </article>`;
        })
        .join("")}
    </div>
  </section>

  <section class="l-band" id="quizzes">
    <div class="row-head">
      <h2 class="h2">Course Quizzes &amp; Expert Capstone Exam</h2>
      <span class="fine">8 scenario questions per course (70% to pass) + 20-question Final Capstone (80% to pass)</span>
    </div>
    <div class="l-quiz-grid">
      ${learnQuizzes
        .map((q) => {
          const c = learnCourses.find((x) => x.slug === q.courseSlug);
          return `<a class="l-qcard panel" href="/learn/quiz/${q.slug}/" data-role="${c?.roleAccent || "camera"}">
            <div class="l-qcard-top">
              <span class="l-eyebrow l-role-txt">Stage ${c?.stage || ""} · ${esc(c?.levelLabel || "")}</span>
              <span class="l-qbadge num" data-quiz-best="${q.slug}">Not attempted</span>
            </div>
            <h3 class="h3">${esc(q.title)}</h3>
            <p class="fine">${esc(q.description)}</p>
          </a>`;
        })
        .join("")}
    </div>
    ${
      capstoneExam
        ? `<a class="panel l-capstone" href="/learn/quiz/${capstoneExam.slug}/" data-role="camera">
      <div class="l-capstone-copy">
        <p class="l-eyebrow l-role-txt">Final Certification Assessment · 20 Questions · 80% to pass · +200 XP</p>
        <h3 class="h2">${esc(capstoneExam.title)} →</h3>
        <p class="fine">${esc(capstoneExam.description)}</p>
      </div>
      <span class="l-qbadge num" data-quiz-best="${capstoneExam.slug}">Not attempted</span>
    </a>`
        : ""
    }
  </section>

  <section class="l-band l-info-row">
    <a class="panel l-info-card" href="/learn/sources/">
      <span class="l-eyebrow">Transparent bibliography</span>
      <h2 class="h2">Sources &amp; how we compiled Learn →</h2>
      <p class="fine">All ${learnSources.length} free public courses, official guides, open-weights docs, papers, and standards from MIT, Anthropic, OpenAI, Google, xAI (Grok), Midjourney, Runway, Black Forest Labs (FLUX), ComfyUI, and Hugging Face.</p>
    </a>
    <a class="panel l-info-card" href="/words/">
      <span class="l-eyebrow">Companion reference</span>
      <h2 class="h2">Words: 109 recurring prompt phrases →</h2>
      <p class="fine">Keep the Words glossary open while taking the courses to compare how specific lighting, camera, style, and motion phrases perform across real PromptShare plates.</p>
      <div class="l-mini-terms">
        ${featuredWords.slice(0, 6).map((w) => `<span class="l-role-pill" data-role="${w.term.role}">${esc(w.term.t)}</span>`).join("")}
      </div>
    </a>
  </section>
</main>`,
    }),
  );
  createdUrls.push("/learn/");

  /* ------------------------------------------------- 2. Course Path Pages */
  learnCourses.forEach((c, ci) => {
    const mins = c.modules.reduce((n, m) => n + m.minutes, 0);
    const keys = c.modules.map((m) => lessonKey(c.slug, m.slug)).join(",");
    const prev = learnCourses[ci - 1];
    const next = learnCourses[ci + 1];
    const quiz = QUIZ_BY_SLUG[c.slug];
    const courseSourceIds = [...new Set(c.modules.flatMap((m) => m.sources || []))];
    const courseSources = resolveSources(courseSourceIds);

    const courseLd = {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Course",
          name: c.title,
          description: c.description,
          url: `${ORIGIN}/learn/${c.slug}/`,
          educationalLevel: c.levelLabel,
          inLanguage: "en",
          isAccessibleForFree: true,
          offers: FREE_OFFER,
          provider: ORG_LD,
          hasCourseInstance: { "@type": "CourseInstance", courseMode: "online", courseWorkload: `PT${mins}M` },
          hasPart: c.modules.map((m) => ({
            "@type": "LearningResource",
            name: m.title,
            url: `${ORIGIN}/learn/${c.slug}/${m.slug}/`,
            timeRequired: `PT${m.minutes}M`,
          })),
        },
        crumbLd([["Home", "/"], ["Learn", "/learn/"], [c.title, `/learn/${c.slug}/`]]),
      ],
    };

    write(
      `learn/${c.slug}/index.html`,
      page({
        path: `/learn/${c.slug}/`,
        bodyAttrs: ' data-page="learn"',
        extraModules: ["learn.js"],
        title: `${c.title} — PromptShare Learn`,
        description: metaDesc(`${c.tagline} ${c.description}`),
        extraHead: ldScript(courseLd),
        root: `<main class="wrap l-main" id="main" data-role="${c.roleAccent}">
  <nav class="crumbs" aria-label="Where you are">
    <a href="/learn/">Learn</a>${chevron}<span>${esc(c.title)}</span>
  </nav>

  <header class="l-path-hero">
    <div>
      <p class="l-eyebrow l-role-txt">Stage ${c.stage} of ${learnCourses.length} · ${esc(c.levelLabel)}</p>
      <h1 class="h1">${esc(c.title)}</h1>
      <p class="l-path-tag">${esc(c.tagline)}</p>
      <p class="lede">${esc(c.description)}</p>
    </div>
    <div class="panel l-path-stat">
      ${ringSvg({ size: 78, stroke: 5, label: `0/${c.modules.length}`, role: c.roleAccent, extraAttrs: `data-course-ring data-keys="${esc(keys)}"` })}
      <div class="l-path-nums">
        <div><b class="num">${c.modules.length}</b><span>deep lessons</span></div>
        <div><b class="num">${mins}</b><span>minutes total</span></div>
      </div>
    </div>
  </header>

  <div class="l-path-layout">
    <section>
      <h2 class="h2" style="margin-bottom:14px">Course syllabus</h2>
      <ol class="l-checklist" data-checklist>
        ${c.modules
          .map(
            (m, mi) => `<li class="l-check-item" data-lesson-key="${esc(lessonKey(c.slug, m.slug))}">
          <a href="/learn/${c.slug}/${m.slug}/">
            <span class="l-step-num num" data-step-num>${mi + 1}</span>
            <div class="l-check-body">
              <div class="l-check-top">
                <h3 class="h3">${esc(m.title)}</h3>
                <span class="fine num">${m.minutes} min</span>
              </div>
              <p class="fine">${esc(m.summary)}</p>
              <span class="l-next-hint l-role-txt" data-next-hint hidden>Start here →</span>
            </div>
          </a>
        </li>`,
          )
          .join("")}
      </ol>
    </section>

    <aside class="l-path-side">
      <div class="panel l-side-box">
        <p class="l-eyebrow l-role-txt">What you will master</p>
        <ul class="l-outcomes">
          ${c.outcomes.map((o) => `<li>${esc(o)}</li>`).join("")}
        </ul>
      </div>
      ${
        quiz
          ? `<div class="panel l-side-box">
        <p class="l-eyebrow">Course assessment</p>
        <h3 class="h3" style="margin-top:6px">${esc(quiz.title)} Quiz</h3>
        <p class="fine" style="margin-top:4px">${quiz.questions.length} scenario questions with detailed explanations.</p>
        <div class="l-side-quiz-row">
          <span class="l-qbadge num" data-quiz-best="${quiz.slug}">Not attempted</span>
          <a class="btn btn-solid btn-sm" href="/learn/quiz/${quiz.slug}/">Take quiz →</a>
        </div>
      </div>`
          : ""
      }
      <div class="panel l-side-box">
        <p class="l-eyebrow">Sources compiled (${courseSources.length})</p>
        <ul class="l-src-mini">
          ${courseSources
            .slice(0, 7)
            .map((s) => `<li><a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.publisher)}: ${esc(s.title)} ↗</a></li>`)
            .join("")}
        </ul>
        <a class="fine" href="/learn/sources/">View full source bibliography →</a>
      </div>
    </aside>
  </div>

  <nav class="l-adj" aria-label="Adjacent courses">
    ${prev ? `<a class="panel l-adj-card" href="/learn/${prev.slug}/"><span class="l-eyebrow">← Stage ${prev.stage}</span><strong>${esc(prev.title)}</strong></a>` : `<span></span>`}
    ${next ? `<a class="panel l-adj-card l-adj-right" href="/learn/${next.slug}/"><span class="l-eyebrow">Stage ${next.stage} →</span><strong>${esc(next.title)}</strong></a>` : capstoneExam ? `<a class="panel l-adj-card l-adj-right" href="/learn/quiz/${capstoneExam.slug}/"><span class="l-eyebrow">Final Exam →</span><strong>${esc(capstoneExam.title)}</strong></a>` : `<span></span>`}
  </nav>
</main>`,
      }),
    );
    createdUrls.push(`/learn/${c.slug}/`);

    /* -------------------------------------------------- 3. Lesson Pages */
    c.modules.forEach((m, mi) => {
      const key = lessonKey(c.slug, m.slug);
      const prevMod = c.modules[mi - 1];
      const nextMod = c.modules[mi + 1];
      const nextHref = nextMod
        ? `/learn/${c.slug}/${nextMod.slug}/`
        : quiz
          ? `/learn/quiz/${quiz.slug}/`
          : next
            ? `/learn/${next.slug}/`
            : "/learn/";
      const nextLabel = nextMod
        ? `Next: ${nextMod.title}`
        : quiz
          ? `Take the ${quiz.title} quiz`
          : next
            ? `Next course: ${next.title}`
            : "Back to Learn";

      const plate = m.plateId ? byId.get(m.plateId) : null;
      const srcs = resolveSources(m.sources || []);

      const lessonLd = {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "LearningResource",
            name: m.title,
            description: m.summary,
            url: `${ORIGIN}/learn/${c.slug}/${m.slug}/`,
            educationalLevel: c.levelLabel,
            inLanguage: "en",
            timeRequired: `PT${m.minutes}M`,
            isAccessibleForFree: true,
            isPartOf: { "@type": "Course", name: c.title, url: `${ORIGIN}/learn/${c.slug}/` },
            author: ORG_LD,
            publisher: ORG_LD,
            provider: ORG_LD,
          },
          crumbLd([
            ["Home", "/"],
            ["Learn", "/learn/"],
            [c.title, `/learn/${c.slug}/`],
            [m.title, `/learn/${c.slug}/${m.slug}/`],
          ]),
        ],
      };

      const actKindLabel =
        m.activity?.type === "write"
          ? "Live prompt coach sandbox · +25 XP"
          : m.activity?.type === "classify"
            ? "Interactive role dissector · +25 XP"
            : m.activity?.type === "upgrade"
              ? "Interactive prompt upgrade lab · +25 XP"
              : m.activity?.type === "builder"
                ? "Interactive director builder · +25 XP"
                : "Interactive diagnostic lab · +25 XP";

      write(
        `learn/${c.slug}/${m.slug}/index.html`,
        page({
          path: `/learn/${c.slug}/${m.slug}/`,
          bodyAttrs: ' data-page="learn"',
          ogType: "article",
          extraModules: ["learn.js"],
          title: `${m.title} — PromptShare Learn`,
          description: metaDesc(m.summary),
          extraHead: ldScript(lessonLd),
          root: `<main class="wrap l-main" id="main" data-role="${c.roleAccent}">
  <nav class="crumbs" aria-label="Where you are">
    <a href="/learn/">Learn</a>${chevron}<a href="/learn/${c.slug}/">${esc(c.title)}</a>${chevron}<span>${esc(m.title)}</span>
  </nav>

  <div class="l-lesson-layout">
    <aside class="l-sidebar">
      <div class="l-sticky">
        <a class="l-side-course l-role-txt" href="/learn/${c.slug}/">Stage ${c.stage} · ${esc(c.title)}</a>
        <ol class="l-side-nav" data-checklist>
          ${c.modules
            .map(
              (sm, si) => `<li class="l-side-item${sm.slug === m.slug ? " is-current" : ""}" data-lesson-key="${esc(lessonKey(c.slug, sm.slug))}">
            <a href="/learn/${c.slug}/${sm.slug}/" ${sm.slug === m.slug ? 'aria-current="page"' : ""}>
              <span class="l-mini-dot num" data-step-num>${si + 1}</span>
              <span>${esc(sm.title)}</span>
            </a>
          </li>`,
            )
            .join("")}
        </ol>
        ${quiz ? `<a class="l-side-quiz" href="/learn/quiz/${quiz.slug}/">Course quiz (${quiz.questions.length} Q) →</a>` : ""}
      </div>
    </aside>

    <article class="l-article">
      <p class="l-eyebrow l-role-txt">Lesson ${mi + 1} of ${c.modules.length} · ${esc(c.levelLabel)} · ${m.minutes} min read</p>
      <h1 class="h1 l-article-h1">${esc(m.title)}</h1>
      <p class="lede">${esc(m.summary)}</p>

      <section class="panel l-takeaways" aria-label="Key takeaways">
        <p class="l-eyebrow l-role-txt">Key takeaways</p>
        <ul>${m.keyTakeaways.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
      </section>

      ${plateStudyHtml(plate, esc, thumbOf)}

      <div class="l-sections">
        ${m.sections
          .map(
            (s, si) => `<section class="l-sec" id="s-${si}">
          <h2 class="h2"><span class="l-sec-num num l-role-txt">${String(si + 1).padStart(2, "0")}</span> ${esc(s.heading)}</h2>
          ${s.body.map((p) => `<p>${esc(p)}</p>`).join("")}
          ${s.bullets ? `<ul class="l-bullets">${s.bullets.map((b) => `<li>${esc(b)}</li>`).join("")}</ul>` : ""}
          ${tableHtml(s.table, esc)}
          ${evolutionHtml(s.evolution, esc)}
          ${
            s.callout
              ? `<div class="l-callout" data-kind="${esc(s.callout.type)}">
            <div class="l-callout-head">
              <span class="l-eyebrow">${esc(s.callout.type === "example" ? "Prompt example" : s.callout.type)}</span>
              ${s.callout.type === "example" ? `<button type="button" class="btn btn-quiet btn-sm" data-copy-callout>Copy</button>` : ""}
            </div>
            <p class="l-callout-text${s.callout.type === "example" ? " prompt" : ""}">${esc(s.callout.text)}</p>
          </div>`
              : ""
          }
        </section>`,
          )
          .join("")}
      </div>

      ${
        m.activity
          ? `<section class="panel l-activity" id="activity">
        <div class="l-act-head">
          <p class="l-eyebrow l-role-txt">${actKindLabel}</p>
          <h2 class="h2">${esc(m.activity.title)}</h2>
        </div>
        <div data-activity-host data-lesson-key="${esc(key)}"></div>
        <script type="application/json" data-activity-json>${safeJson(m.activity)}</script>
      </section>`
          : ""
      }

      ${
        srcs.length
          ? `<section class="l-sources-box" id="sources">
        <p class="l-eyebrow">Sources behind this lesson</p>
        <ul>
          ${srcs
            .map(
              (s) => `<li><a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.title)} ↗</a> <span class="fine">— ${esc(s.publisher)}${s.year ? `, ${s.year}` : ""}</span></li>`,
            )
            .join("")}
        </ul>
      </section>`
          : ""
      }

      <section class="panel l-finish">
        <div>
          <h2 class="h3">Finished this lesson?</h2>
          <p class="fine">Mark it complete to save your progress (+40 XP) in this browser.</p>
        </div>
        <div class="l-finish-actions">
          <button type="button" class="btn btn-solid" data-complete-btn="${esc(key)}">Mark lesson complete</button>
          <a class="btn" href="${esc(nextHref)}">${esc(nextLabel)} →</a>
        </div>
      </section>

      <nav class="l-adj" aria-label="Adjacent lessons">
        ${prevMod ? `<a class="panel l-adj-card" href="/learn/${c.slug}/${prevMod.slug}/"><span class="l-eyebrow">← Previous</span><strong>${esc(prevMod.title)}</strong></a>` : `<span></span>`}
        ${nextMod ? `<a class="panel l-adj-card l-adj-right" href="/learn/${c.slug}/${nextMod.slug}/"><span class="l-eyebrow">Next →</span><strong>${esc(nextMod.title)}</strong></a>` : `<span></span>`}
      </nav>
    </article>

    <aside class="l-toc" aria-label="On this page">
      <div class="l-sticky">
        <p class="l-eyebrow">On this page</p>
        <ul>
          ${m.sections.map((s, si) => `<li><a href="#s-${si}">${esc(s.heading)}</a></li>`).join("")}
          ${m.activity ? `<li><a href="#activity">Interactive lab</a></li>` : ""}
          ${srcs.length ? `<li><a href="#sources">Sources</a></li>` : ""}
        </ul>
      </div>
    </aside>
  </div>
</main>`,
        }),
      );
      createdUrls.push(`/learn/${c.slug}/${m.slug}/`);
    });
  });

  /* ---------------------------------------- 4. Course Quizzes & Capstone */
  allQuizzes.forEach((q) => {
    const ci = q.courseSlug ? learnCourses.findIndex((c) => c.slug === q.courseSlug) : -1;
    const c = ci >= 0 ? learnCourses[ci] : null;
    const nextCourse = ci >= 0 ? learnCourses[ci + 1] : null;
    const nextHref = q.isCapstone
      ? "/learn/"
      : nextCourse
        ? `/learn/${nextCourse.slug}/`
        : capstoneExam
          ? `/learn/quiz/${capstoneExam.slug}/`
          : "/learn/";
    const nextLabel = q.isCapstone
      ? "Return to Learn hub"
      : nextCourse
        ? `Next stage: ${nextCourse.title}`
        : capstoneExam
          ? "Take the Final Expert Capstone Exam"
          : "Back to Learn hub";

    const passText = q.isCapstone ? "80% to pass" : "70% to pass";
    const quizCrumbs = c
      ? [["Home", "/"], ["Learn", "/learn/"], [c.title, `/learn/${c.slug}/`], [`${q.title} Quiz`, `/learn/quiz/${q.slug}/`]]
      : [["Home", "/"], ["Learn", "/learn/"], [q.title, `/learn/quiz/${q.slug}/`]];
    const quizLd = {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": ["Quiz", "LearningResource"],
          name: q.title,
          description: q.description,
          url: `${ORIGIN}/learn/quiz/${q.slug}/`,
          educationalLevel: c ? c.levelLabel : "Expert",
          inLanguage: "en",
          isAccessibleForFree: true,
          provider: ORG_LD,
          ...(c ? { isPartOf: { "@type": "Course", name: c.title, url: `${ORIGIN}/learn/${c.slug}/` } } : {}),
        },
        crumbLd(quizCrumbs),
      ],
    };

    write(
      `learn/quiz/${q.slug}/index.html`,
      page({
        path: `/learn/quiz/${q.slug}/`,
        bodyAttrs: ' data-page="learn"',
        extraModules: ["learn.js"],
        title: `${q.title} — PromptShare Learn`,
        description: metaDesc(q.description),
        extraHead: ldScript(quizLd),
        root: `<main class="wrap l-main l-quiz-wrap" id="main" data-role="${c?.roleAccent || "camera"}">
  <nav class="crumbs" aria-label="Where you are">
    <a href="/learn/">Learn</a>${chevron}${c ? `<a href="/learn/${c.slug}/">${esc(c.title)}</a>${chevron}` : ""}<span>${q.isCapstone ? "Final Capstone Exam" : "Quiz"}</span>
  </nav>
  <header class="ph">
    <p class="l-eyebrow l-role-txt">${q.isCapstone ? "Final Certification Exam" : `Stage ${c?.stage || ""} Quiz`} · ${q.questions.length} Questions · ${passText}</p>
    <h1 class="h1">${esc(q.title)}</h1>
    <p class="lede">${esc(q.description)}</p>
  </header>
  <section data-quiz-root data-next-href="${esc(nextHref)}" data-next-label="${esc(nextLabel)}"></section>
  <script type="application/json" data-quiz-json>${safeJson(q)}</script>
</main>`,
      }),
    );
    createdUrls.push(`/learn/quiz/${q.slug}/`);
  });

  /* ---------------------------------------------- 5. /learn/sources/ Page */
  const sourcesDesc = `All ${learnSources.length} free public courses, official guides, open-weights docs, research papers, and standards compiled into PromptShare Learn.`;
  const sourcesLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        name: "PromptShare Learn Sources & Course Methodology",
        url: `${ORIGIN}/learn/sources/`,
        description: sourcesDesc,
        inLanguage: "en",
        publisher: ORG_LD,
      },
      crumbLd([["Home", "/"], ["Learn", "/learn/"], ["Sources", "/learn/sources/"]]),
    ],
  };

  write(
    "learn/sources/index.html",
    page({
      path: "/learn/sources/",
      bodyAttrs: ' data-page="learn"',
      extraModules: ["learn.js"],
      title: "Learn Sources & Course Methodology — PromptShare",
      description: metaDesc(sourcesDesc),
      extraHead: ldScript(sourcesLd),
      root: `<main class="wrap l-main l-sources-page" id="main">
  <nav class="crumbs" aria-label="Where you are">
    <a href="/learn/">Learn</a>${chevron}<span>Sources</span>
  </nav>
  <header class="ph">
    <p class="l-eyebrow">${learnSources.length} free public sources · ${learnCourses.length} courses · ${TOTAL_LESSONS} lessons</p>
    <h1 class="h1">Where our courses come from.</h1>
    <p class="lede">PromptShare compiled and synthesized these free public resources from MIT, Anthropic, OpenAI, Google, xAI (Grok), Midjourney, Runway, Black Forest Labs (FLUX), ComfyUI, Hugging Face, and foundational research papers—removing overlapping repetition so you can learn the strongest techniques across every source inside one cohesive Day-0-to-Expert curriculum.</p>
    <p class="fine" style="margin-top:10px;max-width:68ch">Every lesson is original instructional writing by PromptShare backed by official public documentation and peer-reviewed papers. Every source below is free to open directly if you want to inspect claims at the source or go even deeper.</p>
  </header>

  <nav class="l-src-nav" aria-label="Source categories">
    ${SOURCE_KINDS.map((k) => `<a class="chip" href="#kind-${k.id}">${esc(k.label)}</a>`).join("")}
  </nav>

  ${SOURCE_KINDS.map((k) => {
    const list = learnSources.filter((s) => s.kind === k.id);
    if (!list.length) return "";
    return `<section class="l-src-sec" id="kind-${k.id}">
      <h2 class="h2">${esc(k.label)} <small class="num fine">${list.length}</small></h2>
      <ul class="l-src-list panel">
        ${list
          .map((s) => {
            const uses = usesForSource(s.id);
            let host = "";
            try {
              host = new URL(s.url).hostname.replace(/^www\./, "");
            } catch {}
            return `<li>
              <a class="l-src-title" href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.title)} ↗</a>
              <p class="fine">${esc(s.publisher)}${s.year ? `, ${s.year}` : ""}${host ? ` · ${esc(host)}` : ""}</p>
              ${s.note ? `<p class="l-src-note">${esc(s.note)}</p>` : ""}
              ${
                uses.length
                  ? `<p class="l-src-uses fine"><b>Used in:</b> ${uses
                      .map((u) => `<a href="${esc(u.href)}">${esc(u.label)}</a>`)
                      .join(", ")}</p>`
                  : ""
              }
            </li>`;
          })
          .join("")}
      </ul>
    </section>`;
  }).join("")}

  <p class="fine" style="margin-top:36px">Notice an outdated link or have a great free educational resource to suggest? Email <a href="mailto:support@promptshare.co">support@promptshare.co</a>.</p>
</main>`,
    }),
  );
  createdUrls.push("/learn/sources/");

  return createdUrls;
}
