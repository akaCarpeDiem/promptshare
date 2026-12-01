/**
 * PromptShare Learn curriculum index.
 * Six cohesive Novice -> Expert courses (30 lessons, 30 interactive activities, 6 quizzes).
 */
import { courses12 } from "./courses-1-2.mjs";
import { courses34 } from "./courses-3-4.mjs";
import { courses56 } from "./courses-5-6.mjs";
import { learnQuizzes, QUIZ_BY_SLUG } from "./quizzes.mjs";
import { learnSources, SOURCE_KINDS, SOURCE_BY_ID, resolveSources } from "./sources.mjs";

export const learnCourses = [...courses12, ...courses34, ...courses56];
export { learnQuizzes, QUIZ_BY_SLUG, learnSources, SOURCE_KINDS, SOURCE_BY_ID, resolveSources };

export const lessonKey = (courseSlug, moduleSlug) => `${courseSlug}/${moduleSlug}`;

export const TOTAL_LESSONS = learnCourses.reduce((n, c) => n + c.modules.length, 0);
export const TOTAL_MINUTES = learnCourses.reduce((n, c) => n + c.modules.reduce((m, x) => m + x.minutes, 0), 0);
export const TOTAL_QUIZZES = learnQuizzes.length;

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
