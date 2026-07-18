"use client";

/**
 * Speech synthesis helper. Uses the browser's Web Speech API with a Chinese
 * voice when available. Designed so a recorded-audio backend can replace it
 * without touching call sites.
 */

let cachedVoice: SpeechSynthesisVoice | null = null;

function pickChineseVoice(): SpeechSynthesisVoice | null {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return null;
  if (cachedVoice) return cachedVoice;
  const voices = window.speechSynthesis.getVoices();
  cachedVoice =
    voices.find((v) => v.lang === "zh-CN" && v.localService) ??
    voices.find((v) => v.lang === "zh-CN") ??
    voices.find((v) => v.lang.startsWith("zh")) ??
    null;
  return cachedVoice;
}

if (typeof window !== "undefined" && "speechSynthesis" in window) {
  window.speechSynthesis.onvoiceschanged = () => {
    cachedVoice = null;
    pickChineseVoice();
  };
}

export function speechAvailable(): boolean {
  return typeof window !== "undefined" && "speechSynthesis" in window;
}

export function speak(text: string, opts: { rate?: number; onEnd?: () => void } = {}) {
  if (!speechAvailable()) return;
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = "zh-CN";
  const voice = pickChineseVoice();
  if (voice) utter.voice = voice;
  utter.rate = opts.rate ?? 0.85;
  if (opts.onEnd) utter.onend = opts.onEnd;
  window.speechSynthesis.speak(utter);
}

export function stopSpeaking() {
  if (speechAvailable()) window.speechSynthesis.cancel();
}
