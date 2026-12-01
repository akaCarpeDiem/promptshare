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
  for (const q of Object.values(state.quizzes)) {
    xp += (Number(q?.best) || 0) * 15;
    if (q?.passed) xp += 50;
  }
  return xp;
}

function rankOf(xp) {
  if (xp >= 1800) return "Prompt Expert";
  if (xp >= 1100) return "Visual Director";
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

  // Hub summary widget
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

  // Course rings
  $$("[data-course-ring]").forEach((el) => {
    const keys = (el.dataset.keys || "").split(",").filter(Boolean);
    const done = keys.filter((k) => state.completed[k]).length;
    setRing(el, keys.length ? done / keys.length : 0);
    const lbl = el.querySelector("[data-ring-label]");
    if (lbl) lbl.textContent = `${done}/${keys.length}`;
  });

  // Quiz best badges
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

  // Module checklist items (course page & lesson sidebar)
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

  // Lesson completion toggle button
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

  // Copy buttons on callout prompt examples
  $$("[data-copy-callout]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const box = btn.closest(".l-callout");
      const text = box?.querySelector(".l-callout-text")?.textContent?.trim() || "";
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

  // Only show roles used in this exercise + 2 realistic distractors (keeps UI tidy)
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

  // Deterministic option order seeded by question id
  const questions = (raw.questions || []).map((q) => {
    const order = q.options.map((_, i) => i).sort((a, b) => hashStr(`${q.id}:${a}`) - hashStr(`${q.id}:${b}`));
    return { ...q, options: order.map((i) => q.options[i]), answer: order.indexOf(q.answer) };
  });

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
    const passed = score / total >= 0.7;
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
      const passed = score / total >= 0.7;
      root.innerHTML = `
        <div class="l-quiz-res">
          <p class="l-eyebrow">${esc(raw.title)} · Results</p>
          <p class="l-quiz-score num">${score}<span>/${total}</span></p>
          <h2 class="h2">${pct === 100 ? "Perfect score." : passed ? "Course quiz passed." : "Almost there."}</h2>
          <p class="lede">${
            passed
              ? `You scored ${pct}% — saved to your browser progress.`
              : `You scored ${pct}%. Score 70% (${Math.ceil(total * 0.7)}/${total}) or higher to pass. Review the explanations below and try again.`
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

/* ------------------------------------------------------------------- Boot */

wireProgressControls();
syncProgressUI();
initActivity();
initQuiz();
