"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { ThemeId } from "@/types";

export interface SettingsState {
  theme: ThemeId;
  fontSize: "sm" | "md" | "lg" | "xl";
  hanziSize: "md" | "lg" | "xl";
  showPinyin: boolean;
  showTranslation: boolean;
  characterSet: "simplified" | "traditional";
  audioRate: number;
  autoplayAudio: boolean;
  soundEffects: boolean;
  dailyGoalMin: number;
  newWordsPerDay: number;
  maxReviewsPerDay: number;
  reduceMotion: boolean;
  highContrast: boolean;
  density: "comfortable" | "compact";
  focusMode: boolean;
  dailyReminder: boolean;
  reminderTime: string;
  weeklySummary: boolean;
  streakAlerts: boolean;
  publicProfile: boolean;
  showStats: boolean;
  hiddenWidgets: string[];
  set: (patch: Partial<Omit<SettingsState, "set" | "toggleWidget">>) => void;
  toggleWidget: (id: string) => void;
}

export const THEMES: { id: ThemeId; name: string; description: string }[] = [
  { id: "scholar", name: "Scholar Light", description: "Marfil, tinta y rojo sello. Editorial." },
  { id: "ink", name: "Ink Dark", description: "Carbón, piedra y rojo oscuro." },
  { id: "jade", name: "Jade", description: "Verde jade, piedra y crema." },
  { id: "midnight", name: "Midnight Study", description: "Azul noche para estudiar sin luz." },
  { id: "paper", name: "Paper", description: "Cuaderno, papel y caligrafía." },
  { id: "focus", name: "Focus", description: "Sin decoración. Solo contenido." },
];

export const useSettings = create<SettingsState>()(
  persist(
    (set) => ({
      theme: "scholar",
      fontSize: "md",
      hanziSize: "lg",
      showPinyin: true,
      showTranslation: true,
      characterSet: "simplified",
      audioRate: 0.85,
      autoplayAudio: true,
      soundEffects: true,
      dailyGoalMin: 30,
      newWordsPerDay: 8,
      maxReviewsPerDay: 60,
      reduceMotion: false,
      highContrast: false,
      density: "comfortable",
      focusMode: false,
      dailyReminder: true,
      reminderTime: "19:00",
      weeklySummary: true,
      streakAlerts: true,
      publicProfile: false,
      showStats: true,
      hiddenWidgets: [],
      set: (patch) => set(patch),
      toggleWidget: (id) =>
        set((s) => ({
          hiddenWidgets: s.hiddenWidgets.includes(id)
            ? s.hiddenWidgets.filter((w) => w !== id)
            : [...s.hiddenWidgets, id],
        })),
    }),
    { name: "hanyu-settings" }
  )
);
