"use client";

import { useEffect, type ReactNode } from "react";
import { useSettings } from "@/stores/settings";

/** Applies theme, font-size and motion preferences to <html>. */
export function ThemeProvider({ children }: { children: ReactNode }) {
  const theme = useSettings((s) => s.theme);
  const fontSize = useSettings((s) => s.fontSize);
  const reduceMotion = useSettings((s) => s.reduceMotion);
  const focusMode = useSettings((s) => s.focusMode);

  useEffect(() => {
    const el = document.documentElement;
    el.dataset.theme = focusMode ? "focus" : theme;
    el.dataset.fontsize = fontSize;
    if (reduceMotion) el.dataset.motion = "reduced";
    else delete el.dataset.motion;
  }, [theme, fontSize, reduceMotion, focusMode]);

  return <>{children}</>;
}
