/** Core domain types for HanYu Academy. Language-agnostic where possible so
 *  additional languages can be added without reshaping the model. */

export type LanguageCode = "zh";

export type HskLevel = 1 | 2 | 3 | 4 | 5 | 6 | 7;

export type GeneralLevel =
  | "beginner"
  | "elementary"
  | "intermediate"
  | "advanced"
  | "mastery";

export const HSK_TO_GENERAL: Record<HskLevel, GeneralLevel> = {
  1: "beginner",
  2: "elementary",
  3: "intermediate",
  4: "intermediate",
  5: "advanced",
  6: "advanced",
  7: "mastery",
};

export const GENERAL_LEVEL_LABELS: Record<GeneralLevel, string> = {
  beginner: "Principiante",
  elementary: "Básico",
  intermediate: "Intermedio",
  advanced: "Avanzado",
  mastery: "Dominio profesional",
};

export type Skill =
  | "pronunciation"
  | "listening"
  | "speaking"
  | "reading"
  | "writing"
  | "vocabulary"
  | "grammar"
  | "characters"
  | "culture";

export const SKILL_LABELS: Record<Skill, string> = {
  pronunciation: "Pronunciación",
  listening: "Comprensión auditiva",
  speaking: "Expresión oral",
  reading: "Lectura",
  writing: "Escritura",
  vocabulary: "Vocabulario",
  grammar: "Gramática",
  characters: "Caracteres",
  culture: "Cultura",
};

/* ------------------------------ Content ------------------------------ */

export interface Course {
  id: string;
  language: LanguageCode;
  title: string;
  description: string;
  levelIds: string[];
  status: "published" | "draft";
}

export interface Level {
  id: string;
  courseId: string;
  hsk: HskLevel;
  title: string;
  subtitle: string;
  description: string;
  objectives: string[];
  unitIds: string[];
  estimatedHours: number;
}

export interface Unit {
  id: string;
  levelId: string;
  order: number;
  title: string;
  subtitle: string;
  description: string;
  lessonIds: string[];
  skills: Skill[];
}

export type LessonStepType =
  | "intro"
  | "objectives"
  | "explanation"
  | "dialogue"
  | "vocabulary"
  | "grammar"
  | "pronunciation"
  | "writing"
  | "exercise"
  | "summary";

export interface DialogueLine {
  speaker: string;
  hanzi: string;
  pinyin: string;
  translation: string;
}

export interface LessonStep {
  id: string;
  type: LessonStepType;
  title: string;
  /** Markdown-ish body paragraphs */
  body?: string[];
  dialogue?: DialogueLine[];
  vocabIds?: string[];
  grammarIds?: string[];
  characterIds?: string[];
  exercise?: Exercise;
}

export interface Lesson {
  id: string;
  unitId: string;
  order: number;
  title: string;
  subtitle: string;
  durationMin: number;
  skills: Skill[];
  steps: LessonStep[];
  xp: number;
}

export type ExerciseType =
  | "multiple-choice"
  | "listening-choice"
  | "tone-id"
  | "order-words"
  | "fill-blank"
  | "match-pairs"
  | "translate-choice"
  | "write-pinyin";

export interface ExerciseOption {
  id: string;
  label: string;
  sublabel?: string;
}

export interface Exercise {
  id: string;
  type: ExerciseType;
  prompt: string;
  /** Hanzi or audio text depending on type */
  subject?: string;
  subjectPinyin?: string;
  audioText?: string;
  options?: ExerciseOption[];
  /** For order-words: token list; correct = ordered ids */
  tokens?: ExerciseOption[];
  correct: string | string[];
  explanation?: string;
  skill: Skill;
  hsk: HskLevel;
}

/* ----------------------------- Vocabulary ---------------------------- */

export type Tone = 0 | 1 | 2 | 3 | 4;

export interface VocabWord {
  id: string;
  hanzi: string;
  traditional?: string;
  pinyin: string;
  tones: Tone[];
  translation: string;
  pos: string; // part of speech
  hsk: HskLevel;
  meanings: string[];
  examples: { hanzi: string; pinyin: string; translation: string }[];
  classifier?: string;
  synonyms?: string[];
  antonyms?: string[];
  related?: string[];
  register?: "neutral" | "formal" | "informal";
  frequency: 1 | 2 | 3 | 4 | 5; // 5 = very frequent
  tags: string[];
}

export interface HanziChar {
  id: string;
  char: string;
  traditional?: string;
  pinyin: string;
  tone: Tone;
  meaning: string;
  strokes: number;
  radical: string;
  radicalMeaning: string;
  components: string[];
  hsk: HskLevel;
  words: string[]; // vocab ids containing this char
  similar?: string[]; // visually similar chars
  mnemonic?: string;
}

/* ------------------------------ Grammar ------------------------------ */

export interface GrammarPoint {
  id: string;
  title: string;
  pattern: string;
  hsk: HskLevel;
  difficulty: 1 | 2 | 3 | 4 | 5;
  simpleExplanation: string;
  technicalExplanation: string;
  usage: string;
  avoidWhen: string;
  examples: { hanzi: string; pinyin: string; translation: string }[];
  negativeExamples: { hanzi: string; note: string }[];
  commonMistakes: string[];
  comparedWith?: { pointId: string; note: string }[];
  dependsOn?: string[];
}

/* ------------------------------ Readings ------------------------------ */

export interface Reading {
  id: string;
  title: string;
  type: "sentences" | "conversation" | "story" | "news" | "culture" | "professional";
  hsk: HskLevel;
  wordCount: number;
  paragraphs: { hanzi: string; pinyin: string; translation: string }[];
  questions: Exercise[];
  summary: string;
}

/* --------------------------- Conversations ---------------------------- */

export interface ConversationScenario {
  id: string;
  title: string;
  context: string;
  hsk: HskLevel;
  formality: "informal" | "neutral" | "formal";
  turns: {
    speaker: "tutor" | "user";
    hanzi: string;
    pinyin: string;
    translation: string;
    /** For user turns: acceptable choices */
    choices?: { hanzi: string; pinyin: string; translation: string; natural: boolean; feedback: string }[];
  }[];
}

/* -------------------------------- SRS -------------------------------- */

export type SrsGrade = 0 | 1 | 2 | 3; // again / hard / good / easy

export type SrsItemKind = "word" | "character" | "grammar";

export interface SrsCard {
  itemId: string;
  kind: SrsItemKind;
  ease: number;
  intervalDays: number;
  repetitions: number;
  lapses: number;
  due: string; // ISO date
  lastReviewed?: string;
  /** 0-100 heuristic mastery */
  mastery: number;
}

/* ------------------------------- User -------------------------------- */

export type ThemeId = "scholar" | "ink" | "jade" | "midnight" | "paper" | "focus";

export interface OnboardingData {
  completed: boolean;
  step: number;
  motivation?: string;
  experience?: "none" | "some-pinyin" | "hsk1-2" | "hsk3-4" | "hsk5plus";
  minutesPerDay?: number;
  daysPerWeek?: number;
  goal?: string;
  intensity?: "light" | "balanced" | "intensive" | "academy";
  method?: "visual" | "audio" | "reading" | "practice" | "mixed";
  reminders?: boolean;
}

export interface PlacementResult {
  estimatedHsk: HskLevel;
  generalLevel: GeneralLevel;
  confidence: "low" | "medium" | "high";
  strengths: Skill[];
  weaknesses: Skill[];
  notEvaluated: Skill[];
  recommendedUnitId: string;
  suggestedHoursPerWeek: number;
  answeredCount: number;
  correctCount: number;
  takenAt: string;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  /** Chinese seal character shown on the badge */
  seal: string;
  category: "inicio" | "constancia" | "vocabulario" | "caracteres" | "hsk" | "habilidad" | "dedicacion";
  condition: { type: string; value: number };
  xp: number;
}

export interface StudyTask {
  id: string;
  title: string;
  description: string;
  skill: Skill;
  type: "lesson" | "vocabulary" | "writing" | "listening" | "speaking" | "reading" | "review" | "exam";
  dueDate: string; // ISO date
  estimatedMin: number;
  priority: "low" | "medium" | "high";
  status: "pending" | "in-progress" | "done" | "overdue";
  linkedRoute?: string;
  createdAt: string;
  completedAt?: string;
}

export interface StudySessionLog {
  date: string; // ISO date (day)
  minutes: number;
  xp: number;
  skills: Partial<Record<Skill, number>>; // minutes per skill
}

export interface AssessmentDef {
  id: string;
  title: string;
  description: string;
  kind: "quick" | "unit" | "monthly" | "hsk-mock" | "vocabulary" | "grammar" | "listening";
  hsk: HskLevel;
  durationMin: number;
  exercises: Exercise[];
  passScore: number; // percentage
}

export interface AssessmentAttempt {
  id: string;
  assessmentId: string;
  startedAt: string;
  finishedAt?: string;
  score: number;
  correct: number;
  total: number;
  timeSec: number;
  bySkill: Partial<Record<Skill, { correct: number; total: number }>>;
  wrongExerciseIds: string[];
}

export interface GameResult {
  gameId: string;
  playedAt: string;
  score: number;
  accuracy: number;
  durationSec: number;
}
