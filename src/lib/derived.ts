import { LESSONS, UNITS } from "@/data/curriculum";
import { isDue } from "@/lib/srs";
import type { LessonProgress } from "@/stores/progress";
import type { Lesson, SrsCard, StudySessionLog } from "@/types";

/** First not-completed lesson following curriculum order. */
export function nextLesson(lessons: Record<string, LessonProgress>): Lesson | null {
  const orderedUnits = [...UNITS].sort((a, b) => a.order - b.order);
  for (const unit of orderedUnits) {
    const unitLessons = LESSONS.filter((l) => l.unitId === unit.id).sort((a, b) => a.order - b.order);
    for (const lesson of unitLessons) {
      if (!lessons[lesson.id]?.completed) return lesson;
    }
  }
  return null;
}

export function dueCards(srs: Record<string, SrsCard>): SrsCard[] {
  return Object.values(srs).filter((c) => isDue(c));
}

export function todayLog(sessions: Record<string, StudySessionLog>): StudySessionLog | null {
  return sessions[new Date().toISOString().slice(0, 10)] ?? null;
}

/** Minutes per day for the last `days` days, oldest first. */
export function lastDays(sessions: Record<string, StudySessionLog>, days: number) {
  const out: { date: string; minutes: number; xp: number }[] = [];
  for (let i = days - 1; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const key = d.toISOString().slice(0, 10);
    const log = sessions[key];
    out.push({ date: key, minutes: log?.minutes ?? 0, xp: log?.xp ?? 0 });
  }
  return out;
}

export function totalMinutes(sessions: Record<string, StudySessionLog>): number {
  return Object.values(sessions).reduce((a, l) => a + l.minutes, 0);
}

export function learnedCount(srs: Record<string, SrsCard>, kind: SrsCard["kind"], minMastery = 30): number {
  return Object.values(srs).filter((c) => c.kind === kind && c.mastery >= minMastery).length;
}

export function xpForNextLevel(level: number): number {
  return level * level * 50;
}
