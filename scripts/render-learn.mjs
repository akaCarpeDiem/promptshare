/**
 * Static HTML generator for PromptShare Learn (/learn/*).
 * Called by scripts/build-site.mjs so every course, lesson, quiz, and source
 * page renders cleanly into overlay/learn/ using PromptShare's exact design system.
 */
import {
  learnCourses,
  learnQuizzes,
  QUIZ_BY_SLUG,
  learnSources,
  SOURCE_KINDS,
  resolveSources,
  lessonKey,
  TOTAL_LESSONS,
  TOTAL_MINUTES,
  TOTAL_QUIZZES,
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

function ldScript(obj) {
  return `\n    <script type="application/ld+json">${safeJson(obj)}</script>`;
}

export function buildLearnSite({ write, page, esc, byId, thumbOf, wordsByRole }) {
  const createdUrls = [];
  const totalHours = (TOTAL_MINUTES / 60).toFixed(1).replace(/\.0$/, "");

  /* ------------------------------------------------------ 1. /learn/ Hub */
  const hubLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "PromptShare Learn — AI Image & Video Prompting Courses",
    description: `${learnCourses.length} structured courses and ${TOTAL_LESSONS} interactive lessons from absolute beginner to expert in AI image and video prompting.`,
    numberOfItems: learnCourses.length,
    itemListElement: learnCourses.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "Course",
        name: c.title,
        description: c.description,
        url: `${ORIGIN}/learn/${c.slug}/`,
        educationalLevel: c.levelLabel,
        isAccessibleForFree: true,
        provider: { "@type": "Organization", name: "PromptShare", url: ORIGIN },
      },
    })),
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
      title: "Learn AI Image & Video Prompting — PromptShare",
      description: `${learnCourses.length} free courses, ${TOTAL_LESSONS} lessons with interactive labs, and ${TOTAL_QUIZZES} graded quizzes taking you from complete novice to expert in AI image and video prompting.`,
      extraHead: ldScript(hubLd),
      root: `<main class="wrap l-main" id="main">
  <section class="l-hero">
    <div class="l-hero-copy">
      <p class="l-eyebrow">Learn · ${learnCourses.length} courses · ${TOTAL_LESSONS} lessons · ${TOTAL_QUIZZES} quizzes · Free</p>
      <h1 class="display l-display">From curious novice to visual director.</h1>
      <p class="lede">Structured, hands-on courses built to take you from zero to expert in generative AI image and video prompting. About ${totalHours} hours end to end—pairing real PromptShare plates with interactive labs, exercises, and graded quizzes.</p>
      <p class="fine l-method-note">Compiled and synthesized from free public courses, official guides, and research by <strong>MIT, Anthropic, OpenAI, Google, xAI (Grok), Midjourney, Runway, and Hugging Face</strong>—removing duplicate overlap into one cohesive curriculum. <a href="/learn/sources/">See all ${learnSources.length} sources →</a></p>
      <div class="hero-go">
        <a class="btn btn-solid" href="/learn/${learnCourses[0].slug}/">Start from zero</a>
        <a class="btn" href="#courses">Browse all courses</a>
        <a class="btn" href="/learn/sources/">Sources (${learnSources.length})</a>
      </div>
    </div>
    <div class="l-dash panel" data-learn-summary data-total-lessons="${TOTAL_LESSONS}">
      <div class="l-dash-top">
        <span class="l-eyebrow">Your progress</span>
        <button type="button" class="l-reset" data-sum-reset hidden>Reset</button>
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
          <div><b class="num" data-sum-quizzes>0</b><span>of ${TOTAL_QUIZZES} quizzes</span></div>
          <div><b class="num" data-sum-xp>0</b><span>XP · <em data-sum-rank>Novice</em></span></div>
        </div>
      </div>
      <p class="fine">Saves automatically in this browser. No account or sign-in needed.</p>
    </div>
  </section>

  <section class="l-journey" aria-label="Learning roadmap">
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
      <h2 class="h2">Courses: Novice to Expert</h2>
      <span class="fine num">${learnCourses.length} stages · ${TOTAL_MINUTES} min total</span>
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
              <span class="fine num">${c.modules.length} lessons · ${mins} min · 1 quiz</span>
              <a class="l-open" href="/learn/${c.slug}/">Open course →</a>
            </div>
          </article>`;
        })
        .join("")}
    </div>
  </section>

  <section class="l-band" id="quizzes">
    <div class="row-head">
      <h2 class="h2">Course Quizzes</h2>
      <span class="fine">6 scenario questions each · 70% to pass · best score saved</span>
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
  </section>

  <section class="l-band l-info-row">
    <a class="panel l-info-card" href="/learn/sources/">
      <span class="l-eyebrow">Transparent bibliography</span>
      <h2 class="h2">Sources &amp; how we compiled Learn →</h2>
      <p class="fine">All ${learnSources.length} free public courses, official guides, papers, and standards from MIT, Anthropic, OpenAI, Google, xAI (Grok), Midjourney, Runway, and Hugging Face—mapped directly to the lessons they inform.</p>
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
      "@type": "Course",
      name: c.title,
      description: c.description,
      url: `${ORIGIN}/learn/${c.slug}/`,
      educationalLevel: c.levelLabel,
      isAccessibleForFree: true,
      provider: { "@type": "Organization", name: "PromptShare", url: ORIGIN },
      hasCourseInstance: { "@type": "CourseInstance", courseMode: "online", courseWorkload: `PT${mins}M` },
    };

    write(
      `learn/${c.slug}/index.html`,
      page({
        path: `/learn/${c.slug}/`,
        bodyAttrs: ' data-page="learn"',
        title: `${c.title} — PromptShare Learn`,
        description: c.description,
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
        <div><b class="num">${c.modules.length}</b><span>lessons &amp; labs</span></div>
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
        <p class="fine" style="margin-top:4px">${quiz.questions.length} scenario questions with explanations.</p>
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
            .slice(0, 6)
            .map((s) => `<li><a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.publisher)}: ${esc(s.title)} ↗</a></li>`)
            .join("")}
        </ul>
        <a class="fine" href="/learn/sources/">View full source bibliography →</a>
      </div>
    </aside>
  </div>

  <nav class="l-adj" aria-label="Adjacent courses">
    ${prev ? `<a class="panel l-adj-card" href="/learn/${prev.slug}/"><span class="l-eyebrow">← Stage ${prev.stage}</span><strong>${esc(prev.title)}</strong></a>` : `<span></span>`}
    ${next ? `<a class="panel l-adj-card l-adj-right" href="/learn/${next.slug}/"><span class="l-eyebrow">Stage ${next.stage} →</span><strong>${esc(next.title)}</strong></a>` : `<span></span>`}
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
        "@type": "LearningResource",
        name: m.title,
        description: m.summary,
        url: `${ORIGIN}/learn/${c.slug}/${m.slug}/`,
        educationalLevel: c.levelLabel,
        timeRequired: `PT${m.minutes}M`,
        isAccessibleForFree: true,
        isPartOf: { "@type": "Course", name: c.title, url: `${ORIGIN}/learn/${c.slug}/` },
        provider: { "@type": "Organization", name: "PromptShare", url: ORIGIN },
      };

      write(
        `learn/${c.slug}/${m.slug}/index.html`,
        page({
          path: `/learn/${c.slug}/${m.slug}/`,
          bodyAttrs: ' data-page="learn"',
          title: `${m.title} · ${c.title} — PromptShare Learn`,
          description: m.summary,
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
          <p class="l-eyebrow l-role-txt">Interactive activity · +25 XP</p>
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
          ${m.activity ? `<li><a href="#activity">Interactive activity</a></li>` : ""}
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

  /* --------------------------------------------------- 4. Course Quizzes */
  learnQuizzes.forEach((q) => {
    const ci = learnCourses.findIndex((c) => c.slug === q.courseSlug);
    const c = learnCourses[ci];
    const nextCourse = learnCourses[ci + 1];
    const nextHref = nextCourse ? `/learn/${nextCourse.slug}/` : "/learn/";
    const nextLabel = nextCourse ? `Next stage: ${nextCourse.title}` : "Back to Learn hub";

    write(
      `learn/quiz/${q.slug}/index.html`,
      page({
        path: `/learn/quiz/${q.slug}/`,
        bodyAttrs: ' data-page="learn"',
        title: `${q.title} Quiz — PromptShare Learn`,
        description: q.description,
        root: `<main class="wrap l-main l-quiz-wrap" id="main" data-role="${c?.roleAccent || "camera"}">
  <nav class="crumbs" aria-label="Where you are">
    <a href="/learn/">Learn</a>${chevron}${c ? `<a href="/learn/${c.slug}/">${esc(c.title)}</a>${chevron}` : ""}<span>Quiz</span>
  </nav>
  <header class="ph">
    <p class="l-eyebrow l-role-txt">Stage ${c?.stage || ""} Quiz · ${q.questions.length} Questions · 70% to pass</p>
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
  write(
    "learn/sources/index.html",
    page({
      path: "/learn/sources/",
      bodyAttrs: ' data-page="learn"',
      title: "Learn Sources & Course Methodology — PromptShare",
      description: `All ${learnSources.length} free public courses, official guides, research papers, and standards from MIT, Anthropic, OpenAI, Google, xAI (Grok), Midjourney, Runway, and Hugging Face compiled into PromptShare Learn.`,
      root: `<main class="wrap l-main l-sources-page" id="main">
  <nav class="crumbs" aria-label="Where you are">
    <a href="/learn/">Learn</a>${chevron}<span>Sources</span>
  </nav>
  <header class="ph">
    <p class="l-eyebrow">${learnSources.length} free public sources · ${learnCourses.length} courses · ${TOTAL_LESSONS} lessons</p>
    <h1 class="h1">Where our courses come from.</h1>
    <p class="lede">PromptShare compiled and synthesized these free public resources from MIT, Anthropic, OpenAI, Google, xAI (Grok), Midjourney, Runway, Hugging Face, and foundational research papers—removing overlapping repetition so you can learn the strongest techniques across every source inside one cohesive Beginner-to-Expert curriculum.</p>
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
