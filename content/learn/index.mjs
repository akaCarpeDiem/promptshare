/**
 * PromptShare Learn curriculum index — Deep-Dive Edition.
 * 8 courses (Day 0 Novice -> Expert), 40 deep lessons, 40 interactive labs
 * (including Live Prompt Coach sandboxes), 8x8 course quizzes + 20-question
 * Final Expert Capstone Exam (84 graded questions), and 34 verified free sources.
 */
import { courses12 } from "./courses-1-2.mjs";
import { courses34 } from "./courses-3-4.mjs";
import { courses56 } from "./courses-5-6.mjs";
import { courses78 } from "./courses-7-8.mjs";
import { learnQuizzes, QUIZ_BY_SLUG, capstoneExam } from "./quizzes.mjs";
import { learnSources, SOURCE_KINDS, SOURCE_BY_ID, resolveSources } from "./sources.mjs";

export const learnCourses = [...courses12, ...courses34, ...courses56, ...courses78];
export { learnQuizzes, QUIZ_BY_SLUG, capstoneExam, learnSources, SOURCE_KINDS, SOURCE_BY_ID, resolveSources };

export const lessonKey = (courseSlug, moduleSlug) => `${courseSlug}/${moduleSlug}`;

export const TOTAL_LESSONS = learnCourses.reduce((n, c) => n + c.modules.length, 0);
export const TOTAL_MINUTES = learnCourses.reduce((n, c) => n + c.modules.reduce((m, x) => m + x.minutes, 0), 0);
export const TOTAL_QUIZZES = learnQuizzes.length + (capstoneExam ? 1 : 0);
export const TOTAL_QUESTIONS =
  learnQuizzes.reduce((n, q) => n + q.questions.length, 0) + (capstoneExam ? capstoneExam.questions.length : 0);

export function usesForSource(sourceId) {
  const uses = [];
  for (const c of learnCourses) {
    for (const m of c.modules) {
      if ((m.sources || []).includes(sourceId)) {
        uses.push({ label: m.title, courseTitle: c.title, href: `/learn/${c.slug}/${m.slug}/` });
      }
    }
  }
  return uses;
}
