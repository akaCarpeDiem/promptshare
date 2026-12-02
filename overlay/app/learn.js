// Interactive runtime for PromptShare Learn (/learn/*).
// Loaded only when <body data-page="learn">. Zero dependencies; persists progress in localStorage.
import { esc, $, $$, toast } from "./ui.js";
import { ROLES, ROLE } from "./roles.js";

const KEY = "ps-learn-progress";

function readProgress() {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) || "{}");
    return {
      completed: raw && typeof raw.completed === "object" && raw.completed ? raw.completed : {},
      activities: raw && typeof raw.activities === "object" && raw.activities ? raw.activities : {},
      quizzes: raw && typeof raw.quizzes === "object" && raw.quizzes ? raw.quizzes : {},
    };
  } catch {
    return { completed: {}, activities: {}, quizzes: {} };
  }
}

function writeProgress(state) {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {}
}

function calcXp(state) {
  let xp = Object.keys(state.completed).length * 40 + Object.keys(state.activities).length * 25;
  for (const [slug, q] of Object.entries(state.quizzes)) {
    xp += (Number(q?.best) || 0) * 15;
    if (q?.passed) xp += slug === "expert-capstone" ? 200 : 60;
  }
  return xp;
}

function rankOf(xp) {
  if (xp >= 3200) return "Absolute Expert";
  if (xp >= 2200) return "Visual Director";
  if (xp >= 1200) return "Senior Practitioner";
  if (xp >= 500) return "Practitioner";
  if (xp >= 150) return "Apprentice";
  return "Novice";
}

function hashStr(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function copyText(text, btn) {
  navigator.clipboard?.writeText(text).catch(() => {});
  if (btn) {
    const prev = btn.textContent;
    btn.textContent = "Copied";
    setTimeout(() => (btn.textContent = prev), 1400);
  }
  toast("Prompt copied");
}

function setRing(el, ratio) {
  const circle = el.querySelector("[data-ring-fill]");
  if (!circle) return;
  const r = Number(circle.getAttribute("r")) || 20;
  const c = 2 * Math.PI * r;
  circle.style.strokeDasharray = `${c}`;
  circle.style.strokeDashoffset = `${c * (1 - Math.max(0, Math.min(1, ratio)))}`;
}

/* ----------------------------------------------------- Progress Hydration */

function syncProgressUI() {
  const state = readProgress();
  const doneCount = Object.keys(state.completed).length;
  const passedQuizzes = Object.values(state.quizzes).filter((q) => q?.passed).length;
  const xp = calcXp(state);
  const rank = rankOf(xp);

  const summary = $("[data-learn-summary]");
  if (summary) {
    const totalLessons = Number(summary.dataset.totalLessons) || 1;
    const pct = doneCount / totalLessons;
    setRing(summary, pct);
    const pctEl = summary.querySelector("[data-sum-pct]");
    const doneEl = summary.querySelector("[data-sum-done]");
    const quizEl = summary.querySelector("[data-sum-quizzes]");
    const xpEl = summary.querySelector("[data-sum-xp]");
    const rankEl = summary.querySelector("[data-sum-rank]");
    const resetBtn = summary.querySelector("[data-sum-reset]");
    if (pctEl) pctEl.textContent = `${Math.round(pct * 100)}%`;
    if (doneEl) doneEl.textContent = String(doneCount);
    if (quizEl) quizEl.textContent = String(passedQuizzes);
    if (xpEl) xpEl.textContent = String(xp);
    if (rankEl) rankEl.textContent = rank;
    if (resetBtn) resetBtn.hidden = doneCount === 0 && Object.keys(state.quizzes).length === 0 && Object.keys(state.activities).length === 0;
  }

  $$("[data-course-ring]").forEach((el) => {
    const keys = (el.dataset.keys || "").split(",").filter(Boolean);
    const done = keys.filter((k) => state.completed[k]).length;
    setRing(el, keys.length ? done / keys.length : 0);
    const lbl = el.querySelector("[data-ring-label]");
    if (lbl) lbl.textContent = `${done}/${keys.length}`;
  });

  $$("[data-quiz-best]").forEach((el) => {
    const slug = el.dataset.quizBest;
    const rec = state.quizzes[slug];
    if (!rec) {
      el.textContent = "Not attempted";
      el.dataset.state = "idle";
    } else {
      el.textContent = rec.passed ? `Passed · ${rec.best}/${rec.total}` : `Best ${rec.best}/${rec.total}`;
      el.dataset.state = rec.passed ? "passed" : "tried";
    }
  });

  $$("[data-checklist]").forEach((list) => {
    const items = $$("[data-lesson-key]", list);
    let markedNext = false;
    items.forEach((item, idx) => {
      const key = item.dataset.lessonKey;
      const done = Boolean(state.completed[key]);
      item.classList.toggle("is-done", done);
      const numEl = item.querySelector("[data-step-num]");
      if (numEl) numEl.innerHTML = done ? "&#10003;" : String(idx + 1);
      const nextHint = item.querySelector("[data-next-hint]");
      if (!done && !markedNext) {
        markedNext = true;
        item.classList.add("is-next");
        if (nextHint) {
          nextHint.hidden = false;
          nextHint.textContent = idx === 0 ? "Start here →" : "Up next →";
        }
      } else {
        item.classList.remove("is-next");
        if (nextHint) nextHint.hidden = true;
      }
    });
  });

  $$("[data-complete-btn]").forEach((btn) => {
    const key = btn.dataset.completeBtn;
    const done = Boolean(state.completed[key]);
    btn.classList.toggle("is-done", done);
    btn.setAttribute("aria-pressed", String(done));
    btn.innerHTML = done ? "&#10003; Completed" : "Mark lesson complete";
  });
}

function wireProgressControls() {
  const resetBtn = $("[data-sum-reset]");
  resetBtn?.addEventListener("click", () => {
    if (!confirm("Reset all Learn progress, activity checkmarks, and quiz scores on this browser?")) return;
    writeProgress({ completed: {}, activities: {}, quizzes: {} });
    syncProgressUI();
    toast("Learn progress reset");
  });

  $$("[data-complete-btn]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.dataset.completeBtn;
      const state = readProgress();
      if (state.completed[key]) {
        delete state.completed[key];
      } else {
        state.completed[key] = Date.now();
        toast("Lesson marked complete (+40 XP)");
      }
      writeProgress(state);
      syncProgressUI();
    });
  });

  $$("[data-copy-callout]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const box = btn.closest(".l-callout, .l-evo-card");
      const text = box?.querySelector(".l-callout-text, .l-evo-prompt")?.textContent?.trim() || "";
      if (text) copyText(text, btn);
    });
  });
}

function markActivityDone(lessonKey) {
  if (!lessonKey) return;
  const state = readProgress();
  if (!state.activities[lessonKey]) {
    state.activities[lessonKey] = true;
    writeProgress(state);
    syncProgressUI();
    toast("Activity completed (+25 XP)");
  }
}

/* ------------------------------------------------ Interactive Activities */

function initActivity() {
  const host = $("[data-activity-host]");
  const script = $("[data-activity-json]");
  if (!host || !script) return;
  let act;
  try {
    act = JSON.parse(script.textContent || "{}");
  } catch {
    return;
  }
  const key = host.dataset.lessonKey || "";
  if (act.type === "fix") renderFixActivity(host, act, key);
  else if (act.type === "classify") renderClassifyActivity(host, act, key);
  else if (act.type === "upgrade") renderUpgradeActivity(host, act, key);
  else if (act.type === "builder") renderBuilderActivity(host, act, key);
  else if (act.type === "write") renderWriteActivity(host, act, key);
}

function renderFixActivity(host, act, key) {
  const indexed = (act.options || []).map((o, i) => ({ ...o, orig: i }));
  indexed.sort((a, b) => hashStr(`${key}:${a.orig}`) - hashStr(`${key}:${b.orig}`));

  host.innerHTML = `
    <p class="l-act-prompt">${esc(act.prompt)}</p>
    <div class="l-act-opts">
      ${indexed
        .map(
          (o, idx) => `<button type="button" class="l-opt" data-opt="${idx}">
            <span class="l-opt-key">${String.fromCharCode(65 + idx)}</span>
            <span class="l-opt-text">${esc(o.text)}</span>
          </button>`,
        )
        .join("")}
    </div>
    <div class="l-act-fb" hidden></div>
  `;

  const fb = host.querySelector(".l-act-fb");
  const btns = $$(".l-opt", host);
  btns.forEach((btn, idx) => {
    btn.addEventListener("click", () => {
      const opt = indexed[idx];
      btns.forEach((b) => b.classList.remove("is-picked", "is-ok", "is-bad"));
      btn.classList.add("is-picked", opt.correct ? "is-ok" : "is-bad");
      fb.hidden = false;
      fb.dataset.state = opt.correct ? "ok" : "bad";
      fb.innerHTML = `<strong>${opt.correct ? "Spot on." : "Try another angle."}</strong> ${esc(opt.explain)}`;
      if (opt.correct) markActivityDone(key);
    });
  });
}

function renderClassifyActivity(host, act, key) {
  const items = act.items || [];
  let active = 0;
  const solved = new Set();

  const usedIds = new Set(items.map((x) => x.role));
  const pool = ROLES.filter((r) => usedIds.has(r.id));
  for (const r of ROLES) if (pool.length < Math.min(6, ROLES.length) && !usedIds.has(r.id)) pool.push(r);

  function draw(feedbackHtml = "", fbState = "") {
    const cur = items[active];
    host.innerHTML = `
      <p class="fine">${esc(act.instruction || "Select a phrase, then pick the role it performs.")}</p>
      <div class="l-cls-phrases">
        ${items
          .map((it, i) => {
            const ok = solved.has(i);
            return `<button type="button" class="l-cls-chip${i === active ? " is-active" : ""}${ok ? " is-ok" : ""}" data-p="${i}" ${ok ? `data-role="${esc(it.role)}"` : ""}>
              <span class="mono">${esc(it.phrase)}</span>
              ${ok ? `<small>${esc(ROLE[it.role]?.name || it.role)}</small>` : ""}
            </button>`;
          })
          .join("")}
      </div>
      ${
        solved.size < items.length
          ? `<div class="l-cls-pick">
              <p class="fine">Which role does <code class="mono">"${esc(cur.phrase)}"</code> perform?</p>
              <div class="l-cls-roles">
                ${pool
                  .map(
                    (r) => `<button type="button" class="l-role-btn" data-role="${r.id}" data-pick="${r.id}">
                      <i class="role-dot"></i>${esc(r.name)}
                    </button>`,
                  )
                  .join("")}
              </div>
            </div>`
          : ""
      }
      <div class="l-act-fb" ${feedbackHtml ? "" : "hidden"} data-state="${esc(fbState)}">${feedbackHtml}</div>
    `;

    $$("[data-p]", host).forEach((b) => {
      b.addEventListener("click", () => {
        active = Number(b.dataset.p);
        draw();
      });
    });

    $$("[data-pick]", host).forEach((b) => {
      b.addEventListener("click", () => {
        const pick = b.dataset.pick;
        const target = items[active];
        if (pick === target.role) {
          solved.add(active);
          if (solved.size === items.length) {
            markActivityDone(key);
            draw(`<strong>All ${items.length} phrases classified!</strong> ${esc(target.explain)}`, "ok");
          } else {
            const nextUnsolved = items.findIndex((_, idx) => !solved.has(idx));
            if (nextUnsolved >= 0) active = nextUnsolved;
            draw(`<strong>Correct (${esc(ROLE[target.role]?.name)}).</strong> ${esc(target.explain)}`, "ok");
          }
        } else {
          draw(
            `<strong>Not ${esc(ROLE[pick]?.name || pick)}.</strong> Think about what <em>"${esc(target.phrase)}"</em> actually controls in the frame—try again.`,
            "bad",
          );
        }
      });
    });
  }

  draw();
}

function renderUpgradeActivity(host, act, key) {
  const steps = act.steps || [];
  const active = new Set();

  function draw() {
    const chosen = steps.filter((_, i) => active.has(i));
    const assembled = chosen.length ? chosen.map((s) => s.phrase).join(", ") + "." : act.basePrompt;
    host.innerHTML = `
      <div class="l-upg-before">
        <span class="l-tag">Starting draft</span>
        <p class="prompt">${esc(act.basePrompt)}</p>
      </div>
      <div class="l-upg-steps">
        ${steps
          .map((s, i) => {
            const on = active.has(i);
            return `<button type="button" class="l-upg-btn${on ? " is-on" : ""}" data-step="${i}" data-role="${esc(s.role)}">
              <span class="l-upg-head">
                <b>${on ? "✓" : "+"} ${esc(s.label)}</b>
                <span class="l-role-pill" data-role="${esc(s.role)}">${esc(ROLE[s.role]?.name || s.role)}</span>
              </span>
              <span class="l-upg-phrase mono">${esc(s.phrase)}</span>
              ${on ? `<span class="l-upg-why">${esc(s.explain)}</span>` : ""}
            </button>`;
          })
          .join("")}
      </div>
      <div class="l-upg-out">
        <div class="l-upg-out-head">
          <span class="l-tag">${chosen.length ? `Upgraded prompt (${chosen.length}/${steps.length} layers active)` : "Click steps above to upgrade the prompt"}</span>
          <button type="button" class="btn btn-sm" data-upg-copy>Copy prompt</button>
        </div>
        <p class="prompt">${
          chosen.length
            ? chosen.map((s) => `<span class="mk" data-role="${esc(s.role)}">${esc(s.phrase)}</span>`).join(", ") + "."
            : esc(act.basePrompt)
        }</p>
      </div>
    `;

    $$("[data-step]", host).forEach((b) => {
      b.addEventListener("click", () => {
        const idx = Number(b.dataset.step);
        if (active.has(idx)) active.delete(idx);
        else active.add(idx);
        if (active.size === steps.length) markActivityDone(key);
        draw();
      });
    });

    host.querySelector("[data-upg-copy]")?.addEventListener("click", (e) => copyText(assembled, e.currentTarget));
  }

  draw();
}

function renderBuilderActivity(host, act, key) {
  const slots = act.slots || [];
  const chosen = slots.map(() => 0);
  let interacted = false;

  function draw() {
    const parts = slots.map((s, i) => ({ role: s.role, text: s.options[chosen[i]] }));
    const plain = parts.map((p) => p.text).join(", ") + ".";
    host.innerHTML = `
      <p class="fine">${esc(act.instruction || "Combine one choice from each row to compose a clean prompt.")}</p>
      <div class="l-bld-slots">
        ${slots
          .map(
            (s, si) => `<div class="l-bld-row">
              <span class="l-bld-label" data-role="${esc(s.role)}"><i class="role-dot"></i>${esc(s.label)}</span>
              <div class="l-bld-opts">
                ${s.options
                  .map(
                    (opt, oi) =>
                      `<button type="button" class="l-bld-chip${chosen[si] === oi ? " is-on" : ""}" data-si="${si}" data-oi="${oi}" data-role="${esc(s.role)}">${esc(opt)}</button>`,
                  )
                  .join("")}
              </div>
            </div>`,
          )
          .join("")}
      </div>
      <div class="l-upg-out">
        <div class="l-upg-out-head">
          <span class="l-tag">Assembled director prompt</span>
          <button type="button" class="btn btn-solid btn-sm" data-bld-copy>Copy prompt</button>
        </div>
        <p class="prompt">${parts.map((p) => `<span class="mk" data-role="${esc(p.role)}">${esc(p.text)}</span>`).join(", ")}.</p>
      </div>
    `;

    $$("[data-si]", host).forEach((b) => {
      b.addEventListener("click", () => {
        chosen[Number(b.dataset.si)] = Number(b.dataset.oi);
        if (!interacted) {
          interacted = true;
          markActivityDone(key);
        }
        draw();
      });
    });

    host.querySelector("[data-bld-copy]")?.addEventListener("click", (e) => {
      markActivityDone(key);
      copyText(plain, e.currentTarget);
    });
  }

  draw();
}

/* ------------------------------------ Live Prompt Analyzer & Coach Sandbox */

const ROLE_HINTS = {
  subject: /\b(woman|man|person|courier|potter|baker|chef|traveler|astronaut|cat|dog|fox|bird|koi|boat|skiff|ferry|train|lantern|robot|architect|violinist|dancer|botanist|reader|fisherwoman|shopkeeper|barista|cyclist|watchmaker|librarian|hiker|sculptor|artisan|figure|silhouette|portrait)\b/i,
  setting: /\b(alley|street|market|harbor|harbour|library|workshop|studio|cafe|café|bookstore|station|platform|rooftop|bridge|coast|lake|river|desert|mesa|forest|mountain|kitchen|pier|canal|plaza|courtyard|dome|atrium|hall|greenhouse|room|train|interior|skyline|souk|lane)\b/i,
  style: /\b(photoreal|documentary|editorial|film|analog|35mm|kodak|comic|ink|halftone|gouache|watercolor|oil|impasto|anime|cel|illustration|charcoal|blueprint|miniature|stop-motion|cinematic|monochrome|noir|woodblock)\b/i,
  light: /\b(dusk|dawn|sunrise|sunset|golden hour|blue hour|overcast|window light|lantern|lamp|candle|neon|backlight|rim light|chiaroscuro|sunbeam|sun shaft|moonlight|fog|mist|rain|twilight|shadow|glow|warm|cool|diffused|soft light)\b/i,
  camera: /\b(wide|close-up|closeup|medium shot|macro|overhead|top-down|bird's-eye|low-angle|low angle|high-angle|elevated|eye-level|street-level|dutch tilt|24mm|35mm|50mm|85mm|135mm|200mm|telephoto|bokeh|shallow depth|panoramic|panorama|symmetrical|rule of thirds|establishing|framing)\b/i,
  motion: /\b(slow|gentle|steady|unhurried|push-in|push in|dolly|pull-back|tracking|pan|tilt|crane|orbit|locked-off|static|drift|glides|rippl|flutter|sway|curl|steam|falling|drifting|turning|pouring|steps|walks|blowing|slow-motion|rack focus|handheld)\b/i,
  detail: /\b(wet|reflections|freckles|brass|linen|wool|clay|dust|motes|condensation|dew|frost|steam|weathered|worn|chipped|scuffed|wake|ripples|glass|raindrops|velvet|leather|terracotta|ceramic|cobblestone|wood|grain|stray hairs|tortoiseshell|scarf|texture)\b/i,
  guard: /\b(no text|no watermark|no watermarks|no logos|no readable|no people|no vehicles|no music|no background music|not street level|no extra|empty|without text|without watermarks|--no\b)\b/i,
};

const BUZZWORDS = /\b(8k|16k|masterpiece|best quality|ultra realistic|hyperrealistic|hyper-realistic|trending on artstation|octane render|unreal engine 5|award winning|epic masterpiece)\b/gi;
const VAGUE_WORDS = /\b(really cool|very nice|super awesome|amazingly beautiful|looks awesome)\b/gi;

function analyzeUserPrompt(text, act) {
  const clean = text.trim();
  const words = clean ? clean.split(/\s+/).length : 0;
  const targetRoles = act.targetRoles || ["subject", "setting", "camera", "light", "detail"];
  const hitRoles = {};
  for (const r of targetRoles) {
    hitRoles[r] = Boolean(ROLE_HINTS[r]?.test(clean));
  }
  const hitCount = Object.values(hitRoles).filter(Boolean).length;

  const warnings = [];
  const buzz = [...new Set((clean.match(BUZZWORDS) || []).map((m) => m.toLowerCase()))];
  if (buzz.length) warnings.push(`Cut filler buzzwords (${buzz.join(", ")}) — replace them with concrete light, lens, or surface textures.`);

  const vague = [...new Set((clean.match(VAGUE_WORDS) || []).map((m) => m.toLowerCase()))];
  if (vague.length) warnings.push(`Replace vague praise (${vague.join(", ")}) with visible nouns and physical descriptions.`);

  if (/\b(static|locked-off|tripod)\b/i.test(clean) && /\b(drone|orbit|sweeping|tracking|crane|zoom)\b/i.test(clean)) {
    warnings.push("Conflicting camera moves detected (static/locked-off combined with moving camera). Commit to ONE trajectory.");
  }

  if (act.mode === "video" && /--(ar|stylize|chaos|sref|no|v)\b/i.test(clean)) {
    warnings.push("Midjourney CLI flags (--ar / --stylize) don't belong in natural-language video prompts.");
  }

  if (act.mode === "midjourney" && !/--(ar|s|stylize|no|sref|c|chaos|w|weird)\b/i.test(clean)) {
    warnings.push("Add at least one Midjourney parameter (such as --ar 16:9, --stylize, or --no) to practice native Midjourney control.");
  }

  const negMatches = clean.match(/\bno\s+[a-z]+/gi) || [];
  if (negMatches.length >= 4) {
    warnings.push("Pink-elephant risk: 4+ 'no ...' phrases in one prompt. Flip most into positive descriptions and keep 1–2 guardrails.");
  }

  if (words > 0 && words < 10) {
    warnings.push("Very short draft (< 10 words) — add framing, light motivation, and 1 tactile detail.");
  }
  if (words > 95) {
    warnings.push("Prompt is getting long (> 95 words) — tighten phrasing so attention stays crisp.");
  }

  let score = 0;
  if (words >= 12) score += 20;
  else if (words >= 6) score += 10;
  score += Math.round((hitCount / Math.max(1, targetRoles.length)) * 70);
  if (warnings.length === 0 && words >= 12) score += 10;
  score -= Math.min(35, warnings.length * 12);
  score = Math.max(0, Math.min(100, score));

  return { words, targetRoles, hitRoles, hitCount, warnings, score };
}

function renderWriteActivity(host, act, key) {
  let showSample = false;

  host.innerHTML = `
    <div class="l-write-brief">
      <span class="l-tag">Your creative brief</span>
      <p class="l-act-prompt" style="margin:6px 0 0">${esc(act.brief)}</p>
    </div>
    <label class="sr" for="l-write-box">Write your prompt</label>
    <textarea id="l-write-box" class="l-write-box prompt" rows="4" placeholder="${esc(act.placeholder || "Write your structured prompt here...")}">${esc(act.starter || "")}</textarea>
    <div class="l-write-meter">
      <div class="l-write-score-row">
        <span class="fine">Prompt readiness score</span>
        <strong class="num" data-w-score>0 / 100</strong>
      </div>
      <div class="l-write-bar"><span data-w-bar style="width:0%"></span></div>
    </div>
    <div class="l-write-roles" data-w-roles></div>
    <div class="l-write-warn" data-w-warn hidden></div>
    <div class="l-write-actions">
      <button type="button" class="btn btn-sm" data-w-copy>Copy my prompt</button>
      <button type="button" class="btn btn-quiet btn-sm" data-w-toggle>Reveal expert reference</button>
    </div>
    <div class="l-write-sample" data-w-sample hidden>
      <div class="l-upg-out-head">
        <span class="l-tag">Expert reference solution</span>
        <button type="button" class="btn btn-sm" data-w-copy-ref>Copy reference</button>
      </div>
      <p class="prompt" style="margin-top:8px">${esc(act.reference || "")}</p>
      ${act.referenceWhy ? `<p class="fine" style="margin-top:8px">${esc(act.referenceWhy)}</p>` : ""}
    </div>
  `;

  const box = host.querySelector("#l-write-box");
  const scoreEl = host.querySelector("[data-w-score]");
  const barEl = host.querySelector("[data-w-bar]");
  const rolesEl = host.querySelector("[data-w-roles]");
  const warnEl = host.querySelector("[data-w-warn]");
  const sampleEl = host.querySelector("[data-w-sample]");
  const toggleBtn = host.querySelector("[data-w-toggle]");

  function update() {
    const res = analyzeUserPrompt(box.value, act);
    scoreEl.textContent = `${res.score} / 100 · ${res.words} words`;
    barEl.style.width = `${res.score}%`;
    barEl.dataset.tier = res.score >= 80 ? "high" : res.score >= 50 ? "mid" : "low";

    rolesEl.innerHTML = res.targetRoles
      .map((r) => {
        const ok = res.hitRoles[r];
        return `<span class="l-wrole${ok ? " is-hit" : ""}" data-role="${r}">
          <i>${ok ? "✓" : "○"}</i> ${esc(ROLE[r]?.name || r)}
        </span>`;
      })
      .join("");

    if (res.warnings.length) {
      warnEl.hidden = false;
      warnEl.dataset.state = "bad";
      warnEl.innerHTML = `<strong>Coaching notes:</strong><ul>${res.warnings.map((w) => `<li>${esc(w)}</li>`).join("")}</ul>`;
    } else if (res.score >= 80) {
      warnEl.hidden = false;
      warnEl.dataset.state = "ok";
      warnEl.innerHTML = `<strong>Strong production-ready prompt!</strong> Clean role coverage, concrete visual language, and zero linter warnings.`;
      markActivityDone(key);
    } else if (res.words > 0) {
      const missing = res.targetRoles.filter((r) => !res.hitRoles[r]).map((r) => ROLE[r]?.name || r);
      warnEl.hidden = false;
      warnEl.dataset.state = "idle";
      warnEl.innerHTML = missing.length
        ? `<strong>Next step:</strong> Try adding ${esc(missing.join(", "))} to push your score above 80.`
        : `<strong>Almost there:</strong> Add a touch more visual specificity.`;
    } else {
      warnEl.hidden = true;
    }
  }

  box.addEventListener("input", update);
  host.querySelector("[data-w-copy]")?.addEventListener("click", (e) => copyText(box.value.trim(), e.currentTarget));
  host.querySelector("[data-w-copy-ref]")?.addEventListener("click", (e) => copyText(act.reference || "", e.currentTarget));
  toggleBtn?.addEventListener("click", () => {
    showSample = !showSample;
    sampleEl.hidden = !showSample;
    toggleBtn.textContent = showSample ? "Hide expert reference" : "Reveal expert reference";
  });

  update();
}

/* ----------------------------------------------------- Course Quiz Runner */

function initQuiz() {
  const root = $("[data-quiz-root]");
  const script = $("[data-quiz-json]");
  if (!root || !script) return;
  let raw;
  try {
    raw = JSON.parse(script.textContent || "{}");
  } catch {
    return;
  }

  const questions = (raw.questions || []).map((q) => {
    const order = q.options.map((_, i) => i).sort((a, b) => hashStr(`${q.id}:${a}`) - hashStr(`${q.id}:${b}`));
    return { ...q, options: order.map((i) => q.options[i]), answer: order.indexOf(q.answer) };
  });

  const passRatio = raw.isCapstone ? 0.8 : 0.7;
  const nextHref = root.dataset.nextHref || "/learn/";
  const nextLabel = root.dataset.nextLabel || "Back to Learn";
  let idx = 0;
  let picked = questions.map(() => null);
  let finished = false;

  function scoreNow() {
    return picked.filter((p, i) => p === questions[i].answer).length;
  }

  function finishQuiz() {
    finished = true;
    const score = scoreNow();
    const total = questions.length;
    const passed = score / total >= passRatio;
    const state = readProgress();
    const prev = state.quizzes[raw.slug];
    state.quizzes[raw.slug] = {
      best: Math.max(score, prev?.best || 0),
      total,
      passed: Boolean(prev?.passed || passed),
    };
    writeProgress(state);
    syncProgressUI();
    render();
  }

  function pick(choice) {
    if (finished || picked[idx] !== null) return;
    picked[idx] = choice;
    render();
  }

  function advance() {
    if (finished || picked[idx] === null) return;
    if (idx < questions.length - 1) {
      idx += 1;
      render();
    } else {
      finishQuiz();
    }
  }

  function render() {
    const total = questions.length;
    if (finished) {
      const score = scoreNow();
      const pct = Math.round((score / total) * 100);
      const passed = score / total >= passRatio;
      const reqCount = Math.ceil(total * passRatio);
      root.innerHTML = `
        <div class="l-quiz-res">
          <p class="l-eyebrow">${esc(raw.title)} · Results</p>
          <p class="l-quiz-score num">${score}<span>/${total}</span></p>
          <h2 class="h2">${
            raw.isCapstone && passed
              ? "Expert Capstone Passed — Visual Prompting Master."
              : pct === 100
                ? "Perfect score."
                : passed
                  ? "Course quiz passed."
                  : "Almost there."
          }</h2>
          <p class="lede">${
            passed
              ? `You scored ${pct}% — saved to your browser progress.`
              : `You scored ${pct}%. Score ${Math.round(passRatio * 100)}% (${reqCount}/${total}) or higher to pass. Review every explanation below and try again.`
          }</p>
          <div class="l-quiz-actions">
            <button type="button" class="btn" data-q-restart>Try again</button>
            <a class="btn btn-solid" href="${esc(nextHref)}">${esc(nextLabel)} →</a>
          </div>
        </div>
        <ol class="l-quiz-review">
          ${questions
            .map((qq, i) => {
              const ok = picked[i] === qq.answer;
              return `<li class="l-rev-item ${ok ? "is-ok" : "is-bad"}">
                <span class="l-rev-mark">${ok ? "✓" : "×"}</span>
                <div>
                  <p class="l-rev-q">${esc(qq.prompt)}</p>
                  ${!ok ? `<p class="fine">Your answer: <span class="l-bad-txt">${esc(qq.options[picked[i]])}</span></p>` : ""}
                  <p class="fine">Correct: <strong class="l-ok-txt">${esc(qq.options[qq.answer])}</strong></p>
                  <p class="l-rev-exp">${esc(qq.explanation)}</p>
                </div>
              </li>`;
            })
            .join("")}
        </ol>
      `;
      root.querySelector("[data-q-restart]")?.addEventListener("click", () => {
        idx = 0;
        picked = questions.map(() => null);
        finished = false;
        render();
      });
      return;
    }

    const q = questions[idx];
    const choice = picked[idx];
    const answered = choice !== null;
    const progressPct = ((idx + (answered ? 1 : 0)) / total) * 100;

    root.innerHTML = `
      <div class="l-quiz-card">
        <div class="l-quiz-bar"><span style="width:${progressPct}%"></span></div>
        <div class="l-quiz-top">
          <div class="l-quiz-dots" aria-label="Question progress">
            ${questions
              .map((qq, i) => {
                const p = picked[i];
                const cls = p === null ? (i === idx ? "is-cur" : "") : p === qq.answer ? "is-ok" : "is-bad";
                return `<span class="l-qdot ${cls}"></span>`;
              })
              .join("")}
          </div>
          <span class="fine num">Question ${idx + 1} of ${total}</span>
        </div>
        <h2 class="l-quiz-q">${esc(q.prompt)}</h2>
        <div class="l-act-opts">
          ${q.options
            .map((opt, i) => {
              let cls = "";
              if (answered) {
                if (i === q.answer) cls = " is-ok";
                else if (i === choice) cls = " is-bad";
              }
              return `<button type="button" class="l-opt${cls}" data-q-opt="${i}" ${answered ? "disabled" : ""}>
                <span class="l-opt-key">${String.fromCharCode(65 + i)}</span>
                <span class="l-opt-text">${esc(opt)}</span>
              </button>`;
            })
            .join("")}
        </div>
        ${
          answered
            ? `<div class="l-act-fb" data-state="${choice === q.answer ? "ok" : "bad"}">
                <strong>${choice === q.answer ? "Correct." : "Not quite."}</strong> ${esc(q.explanation)}
              </div>
              <div class="l-quiz-next">
                <span class="fine">Tip: press <kbd>Enter</kbd> to continue</span>
                <button type="button" class="btn btn-solid" data-q-next>${idx < total - 1 ? "Next question →" : "See results →"}</button>
              </div>`
            : `<p class="fine" style="margin-top:14px">Shortcuts: press <kbd>1</kbd>–<kbd>4</kbd> or <kbd>A</kbd>–<kbd>D</kbd> to choose.</p>`
        }
      </div>
    `;

    $$("[data-q-opt]", root).forEach((b) => b.addEventListener("click", () => pick(Number(b.dataset.qOpt))));
    root.querySelector("[data-q-next]")?.addEventListener("click", advance);
  }

  addEventListener("keydown", (e) => {
    if (finished || /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName)) return;
    const n = "1234".indexOf(e.key);
    const l = "abcd".indexOf(e.key.toLowerCase());
    const i = n >= 0 ? n : l;
    if (i >= 0 && i < questions[idx].options.length) pick(i);
    if (e.key === "Enter" && picked[idx] !== null) {
      e.preventDefault();
      advance();
    }
  });

  render();
}

/* ---------------------------------------- Cross-Device Sync / Backup Code */

function readManifest() {
  const el = $("[data-learn-manifest]");
  if (!el) return null;
  try {
    return JSON.parse(el.textContent || "null");
  } catch {
    return null;
  }
}

function encodeBits(keys, map) {
  let bits = 0n;
  keys.forEach((k, i) => {
    if (map[k]) bits |= 1n << BigInt(i);
  });
  return bits.toString(36).toUpperCase();
}

function decodeBits(str, keys) {
  if (!/^[0-9A-Z]+$/i.test(str)) return null;
  let bits = 0n;
  for (const ch of str.toUpperCase()) {
    const v = parseInt(ch, 36);
    if (Number.isNaN(v)) return null;
    bits = bits * 36n + BigInt(v);
  }
  const out = {};
  keys.forEach((k, i) => {
    if ((bits >> BigInt(i)) & 1n) out[k] = true;
  });
  return out;
}

function encodeProgressCode(state, manifest) {
  const cPart = encodeBits(manifest.lessons, state.completed);
  const aPart = encodeBits(manifest.lessons, state.activities);
  const qPart = manifest.quizzes
    .map((q) => {
      const rec = state.quizzes[q.slug];
      if (!rec || typeof rec.best !== "number") return "_";
      const clamped = Math.max(0, Math.min(q.total, Math.round(rec.best)));
      return clamped.toString(36).toUpperCase();
    })
    .join("");
  return `PS1-${cPart}-${aPart}-${qPart}`;
}

function extractSyncCode(raw) {
  const s = String(raw || "").trim();
  if (!s) return "";
  const hashMatch = /[#?&]sync=([^&\s]+)/i.exec(s);
  const candidate = hashMatch ? decodeURIComponent(hashMatch[1]) : s;
  const codeMatch = /(PS1-[0-9A-Z]+-[0-9A-Z]+-[0-9A-Z_]+)/i.exec(candidate);
  return codeMatch ? codeMatch[1].toUpperCase() : "";
}

function decodeProgressCode(raw, manifest) {
  const code = extractSyncCode(raw);
  if (!code) return null;
  const match = /^PS1-([0-9A-Z]+)-([0-9A-Z]+)-([0-9A-Z_]+)$/.exec(code);
  if (!match) return null;
  const [, cStr, aStr, qStr] = match;
  if (qStr.length !== manifest.quizzes.length) return null;
  const completed = decodeBits(cStr, manifest.lessons);
  const activities = decodeBits(aStr, manifest.lessons);
  if (!completed || !activities) return null;

  const quizzes = {};
  for (let i = 0; i < manifest.quizzes.length; i++) {
    const ch = qStr[i];
    if (ch === "_") continue;
    const score = parseInt(ch, 36);
    const q = manifest.quizzes[i];
    if (Number.isNaN(score) || score < 0 || score > q.total) return null;
    quizzes[q.slug] = { best: score, total: q.total, passed: score / q.total >= q.pass };
  }
  return { completed, activities, quizzes };
}

function mergeProgress(incoming) {
  const cur = readProgress();
  const now = Date.now();
  let addedLessons = 0;
  let addedQuizzes = 0;

  for (const k of Object.keys(incoming.completed)) {
    if (!cur.completed[k]) {
      cur.completed[k] = now;
      addedLessons++;
    }
  }
  for (const k of Object.keys(incoming.activities)) {
    cur.activities[k] = true;
  }
  for (const [slug, rec] of Object.entries(incoming.quizzes)) {
    const prev = cur.quizzes[slug];
    if (!prev || rec.best > (prev.best || 0)) {
      cur.quizzes[slug] = {
        best: Math.max(rec.best, prev?.best || 0),
        total: rec.total,
        passed: Boolean(prev?.passed || rec.passed),
      };
      addedQuizzes++;
    }
  }
  writeProgress(cur);
  syncProgressUI();
  return { addedLessons, addedQuizzes, totalLessons: Object.keys(cur.completed).length };
}

function initSyncDialog() {
  const manifest = readManifest();
  const dlg = $("[data-sync-dialog]");
  const openBtn = $("[data-sync-open]");
  if (!manifest || !dlg || !openBtn) return;

  const codeEl = dlg.querySelector("[data-sync-code]");
  const inputEl = dlg.querySelector("[data-sync-input]");
  const msgEl = dlg.querySelector("[data-sync-msg]");
  const copyCodeBtn = dlg.querySelector("[data-sync-copy-code]");
  const copyLinkBtn = dlg.querySelector("[data-sync-copy-link]");
  const importBtn = dlg.querySelector("[data-sync-import]");
  const closeBtn = dlg.querySelector("[data-sync-close]");

  const refreshCode = () => {
    const code = encodeProgressCode(readProgress(), manifest);
    if (codeEl) codeEl.textContent = code;
    return code;
  };

  openBtn.addEventListener("click", () => {
    refreshCode();
    if (inputEl) inputEl.value = "";
    if (msgEl) msgEl.textContent = "Merges safely—won't erase lessons already done here.";
    dlg.showModal?.();
  });

  closeBtn?.addEventListener("click", () => dlg.close());
  dlg.addEventListener("click", (e) => {
    if (e.target === dlg) dlg.close();
  });

  copyCodeBtn?.addEventListener("click", () => {
    const code = refreshCode();
    navigator.clipboard?.writeText(code).catch(() => {});
    const prev = copyCodeBtn.textContent;
    copyCodeBtn.textContent = "Copied";
    setTimeout(() => (copyCodeBtn.textContent = prev), 1400);
    toast("Sync code copied");
  });

  copyLinkBtn?.addEventListener("click", () => {
    const code = refreshCode();
    const link = `${location.origin}/learn/#sync=${encodeURIComponent(code)}`;
    navigator.clipboard?.writeText(link).catch(() => {});
    const prev = copyLinkBtn.textContent;
    copyLinkBtn.textContent = "Copied link";
    setTimeout(() => (copyLinkBtn.textContent = prev), 1400);
    toast("Sync link copied");
  });

  const runImport = () => {
    const parsed = decodeProgressCode(inputEl?.value || "", manifest);
    if (!parsed) {
      if (msgEl) msgEl.textContent = "That doesn't look like a valid PS1-... sync code or link.";
      return;
    }
    const res = mergeProgress(parsed);
    refreshCode();
    if (inputEl) inputEl.value = "";
    if (msgEl) {
      msgEl.textContent = `Synced! ${res.totalLessons} lessons now saved on this device.`;
    }
    toast("Progress merged cleanly");
  };

  importBtn?.addEventListener("click", runImport);
  inputEl?.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      runImport();
    }
  });

  // Auto-import when opening a #sync=PS1-... link on another device
  if (location.hash && /sync=PS1-/i.test(location.hash)) {
    const parsed = decodeProgressCode(location.hash, manifest);
    if (parsed) {
      const res = mergeProgress(parsed);
      try {
        history.replaceState(null, "", location.pathname + location.search);
      } catch {}
      toast(`Synced ${res.totalLessons} completed lesson${res.totalLessons === 1 ? "" : "s"} from link`);
    }
  }
}

/* ------------------------------------------------------------------- Boot */

wireProgressControls();
syncProgressUI();
initSyncDialog();
initActivity();
initQuiz();
