"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type {
  AssessmentAttempt,
  GameResult,
  OnboardingData,
  PlacementResult,
  Skill,
  SrsCard,
  SrsGrade,
  SrsItemKind,
  StudySessionLog,
  StudyTask,
} from "@/types";
import { gradeCard, newCard } from "@/lib/srs";
import { todayISO } from "@/lib/utils";
import { ACHIEVEMENTS } from "@/data/achievements";

export interface LessonProgress {
  lessonId: string;
  step: number;
  completed: boolean;
  startedAt: string;
  completedAt?: string;
}

interface ProgressState {
  xp: number;
  streak: number;
  bestStreak: number;
  lastStudyDate: string | null;
  startedAt: string | null;
  onboarding: OnboardingData;
  placement: PlacementResult | null;
  lessons: Record<string, LessonProgress>;
  srs: Record<string, SrsCard>;
  sessions: Record<string, StudySessionLog>;
  achievements: Record<string, string>; // id -> unlockedAt ISO
  tasks: StudyTask[];
  gameResults: GameResult[];
  attempts: AssessmentAttempt[];
  savedWordIds: string[];
  difficultItemIds: string[];
  notes: Record<string, string>; // itemId -> note

  addXp: (amount: number) => void;
  logStudy: (minutes: number, skill: Skill, xp?: number) => void;
  setOnboarding: (patch: Partial<OnboardingData>) => void;
  setPlacement: (r: PlacementResult) => void;
  startLesson: (lessonId: string) => void;
  setLessonStep: (lessonId: string, step: number) => void;
  completeLesson: (lessonId: string, xp: number) => void;
  ensureCard: (itemId: string, kind: SrsItemKind) => void;
  reviewCard: (itemId: string, grade: SrsGrade) => void;
  addTask: (t: StudyTask) => void;
  updateTask: (id: string, patch: Partial<StudyTask>) => void;
  removeTask: (id: string) => void;
  addGameResult: (r: GameResult) => void;
  addAttempt: (a: AssessmentAttempt) => void;
  toggleSaved: (wordId: string) => void;
  toggleDifficult: (itemId: string) => void;
  setNote: (itemId: string, note: string) => void;
  unlockAchievements: () => string[];
  levelFromXp: () => number;
  resetAll: () => void;
}

function updateStreak(state: ProgressState): Partial<ProgressState> {
  const today = todayISO();
  if (state.lastStudyDate === today) return {};
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const yISO = yesterday.toISOString().slice(0, 10);
  const streak = state.lastStudyDate === yISO ? state.streak + 1 : 1;
  return {
    streak,
    bestStreak: Math.max(streak, state.bestStreak),
    lastStudyDate: today,
    startedAt: state.startedAt ?? new Date().toISOString(),
  };
}

const initialOnboarding: OnboardingData = { completed: false, step: 0 };

export const useProgress = create<ProgressState>()(
  persist(
    (set, get) => ({
      xp: 0,
      streak: 0,
      bestStreak: 0,
      lastStudyDate: null,
      startedAt: null,
      onboarding: initialOnboarding,
      placement: null,
      lessons: {},
      srs: {},
      sessions: {},
      achievements: {},
      tasks: [],
      gameResults: [],
      attempts: [],
      savedWordIds: [],
      difficultItemIds: [],
      notes: {},

      addXp: (amount) => set((s) => ({ xp: s.xp + amount })),

      logStudy: (minutes, skill, xp = 0) =>
        set((s) => {
          const today = todayISO();
          const existing = s.sessions[today] ?? { date: today, minutes: 0, xp: 0, skills: {} };
          const log: StudySessionLog = {
            ...existing,
            minutes: existing.minutes + minutes,
            xp: existing.xp + xp,
            skills: { ...existing.skills, [skill]: (existing.skills[skill] ?? 0) + minutes },
          };
          return {
            sessions: { ...s.sessions, [today]: log },
            xp: s.xp + xp,
            ...updateStreak(s),
          };
        }),

      setOnboarding: (patch) =>
        set((s) => ({ onboarding: { ...s.onboarding, ...patch } })),

      setPlacement: (r) => set({ placement: r }),

      startLesson: (lessonId) =>
        set((s) => ({
          lessons: {
            ...s.lessons,
            [lessonId]: s.lessons[lessonId] ?? {
              lessonId,
              step: 0,
              completed: false,
              startedAt: new Date().toISOString(),
            },
          },
        })),

      setLessonStep: (lessonId, step) =>
        set((s) => ({
          lessons: {
            ...s.lessons,
            [lessonId]: { ...(s.lessons[lessonId] ?? { lessonId, completed: false, startedAt: new Date().toISOString() }), step },
          },
        })),

      completeLesson: (lessonId, xp) =>
        set((s) => ({
          lessons: {
            ...s.lessons,
            [lessonId]: {
              ...(s.lessons[lessonId] ?? { lessonId, step: 0, startedAt: new Date().toISOString() }),
              completed: true,
              completedAt: new Date().toISOString(),
            },
          },
          xp: s.xp + xp,
          ...updateStreak(s),
        })),

      ensureCard: (itemId, kind) =>
        set((s) =>
          s.srs[itemId] ? {} : { srs: { ...s.srs, [itemId]: newCard(itemId, kind) } }
        ),

      reviewCard: (itemId, grade) =>
        set((s) => {
          const card = s.srs[itemId];
          if (!card) return {};
          return { srs: { ...s.srs, [itemId]: gradeCard(card, grade) } };
        }),

      addTask: (t) => set((s) => ({ tasks: [...s.tasks, t] })),
      updateTask: (id, patch) =>
        set((s) => ({ tasks: s.tasks.map((t) => (t.id === id ? { ...t, ...patch } : t)) })),
      removeTask: (id) => set((s) => ({ tasks: s.tasks.filter((t) => t.id !== id) })),

      addGameResult: (r) =>
        set((s) => ({ gameResults: [...s.gameResults, r].slice(-200) })),

      addAttempt: (a) => set((s) => ({ attempts: [...s.attempts, a] })),

      toggleSaved: (wordId) =>
        set((s) => ({
          savedWordIds: s.savedWordIds.includes(wordId)
            ? s.savedWordIds.filter((w) => w !== wordId)
            : [...s.savedWordIds, wordId],
        })),

      toggleDifficult: (itemId) =>
        set((s) => ({
          difficultItemIds: s.difficultItemIds.includes(itemId)
            ? s.difficultItemIds.filter((w) => w !== itemId)
            : [...s.difficultItemIds, itemId],
        })),

      setNote: (itemId, note) =>
        set((s) => ({ notes: { ...s.notes, [itemId]: note } })),

      unlockAchievements: () => {
        const s = get();
        const unlocked: string[] = [];
        const totalMinutes = Object.values(s.sessions).reduce((a, l) => a + l.minutes, 0);
        const wordsLearned = Object.values(s.srs).filter(
          (c) => c.kind === "word" && c.mastery >= 30
        ).length;
        const charsLearned = Object.values(s.srs).filter(
          (c) => c.kind === "character" && c.mastery >= 30
        ).length;
        const lessonsDone = Object.values(s.lessons).filter((l) => l.completed).length;
        const examsPassed = s.attempts.filter((a) => a.score >= 60).length;

        const metrics: Record<string, number> = {
          lessons: lessonsDone,
          streak: s.streak,
          words: wordsLearned,
          characters: charsLearned,
          hours: Math.floor(totalMinutes / 60),
          exams: examsPassed,
          games: s.gameResults.length,
          xp: s.xp,
        };

        const next = { ...s.achievements };
        for (const a of ACHIEVEMENTS) {
          if (next[a.id]) continue;
          const v = metrics[a.condition.type];
          if (v !== undefined && v >= a.condition.value) {
            next[a.id] = new Date().toISOString();
            unlocked.push(a.id);
          }
        }
        if (unlocked.length > 0) {
          const bonus = unlocked.reduce(
            (acc, id) => acc + (ACHIEVEMENTS.find((x) => x.id === id)?.xp ?? 0),
            0
          );
          set({ achievements: next, xp: s.xp + bonus });
        }
        return unlocked;
      },

      levelFromXp: () => Math.floor(Math.sqrt(get().xp / 50)) + 1,

      resetAll: () =>
        set({
          xp: 0,
          streak: 0,
          bestStreak: 0,
          lastStudyDate: null,
          startedAt: null,
          onboarding: initialOnboarding,
          placement: null,
          lessons: {},
          srs: {},
          sessions: {},
          achievements: {},
          tasks: [],
          gameResults: [],
          attempts: [],
          savedWordIds: [],
          difficultItemIds: [],
          notes: {},
        }),
    }),
    { name: "hanyu-progress" }
  )
);
