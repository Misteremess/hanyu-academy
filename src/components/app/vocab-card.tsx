"use client";

import { Bookmark, BookmarkCheck, Brain, Volume2 } from "lucide-react";
import type { VocabWord } from "@/types";
import { speak } from "@/lib/audio";
import { useProgress } from "@/stores/progress";
import { useSettings } from "@/stores/settings";
import { cn } from "@/lib/utils";
import { HskBadge, PinyinText } from "@/components/ui";

export function VocabCard({ word, compact }: { word: VocabWord; compact?: boolean }) {
  const audioRate = useSettings((s) => s.audioRate);
  const showPinyin = useSettings((s) => s.showPinyin);
  const showTranslation = useSettings((s) => s.showTranslation);
  const characterSet = useSettings((s) => s.characterSet);
  const savedWordIds = useProgress((s) => s.savedWordIds);
  const toggleSaved = useProgress((s) => s.toggleSaved);
  const ensureCard = useProgress((s) => s.ensureCard);
  const srs = useProgress((s) => s.srs);

  const saved = savedWordIds.includes(word.id);
  const inSrs = !!srs[word.id];
  const hanzi = characterSet === "traditional" && word.traditional ? word.traditional : word.hanzi;

  return (
    <div className={cn("rounded-xl border border-line bg-raised", compact ? "p-3" : "p-4")}>
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <span className={cn("hanzi font-medium", compact ? "text-2xl" : "text-3xl")} lang="zh-CN">
              {hanzi}
            </span>
            {showPinyin && <PinyinText pinyin={word.pinyin} className="text-sm font-medium" />}
          </div>
          {showTranslation && (
            <p className="mt-1 text-sm text-ink-soft">
              {word.translation} <span className="text-ink-faint">· {word.pos}</span>
            </p>
          )}
        </div>
        <div className="flex shrink-0 items-center gap-1">
          <button
            onClick={() => speak(word.hanzi, { rate: audioRate })}
            aria-label={`Escuchar ${word.hanzi}`}
            className="rounded-lg p-2 text-ink-faint hover:bg-hover hover:text-accent cursor-pointer"
          >
            <Volume2 className="h-4 w-4" />
          </button>
          <button
            onClick={() => toggleSaved(word.id)}
            aria-label={saved ? "Quitar de guardadas" : "Guardar palabra"}
            aria-pressed={saved}
            className={cn("rounded-lg p-2 cursor-pointer hover:bg-hover", saved ? "text-accent" : "text-ink-faint")}
          >
            {saved ? <BookmarkCheck className="h-4 w-4" /> : <Bookmark className="h-4 w-4" />}
          </button>
          <button
            onClick={() => ensureCard(word.id, "word")}
            disabled={inSrs}
            aria-label={inSrs ? "Ya en repaso" : "Añadir al repaso"}
            className={cn(
              "rounded-lg p-2 cursor-pointer hover:bg-hover disabled:cursor-default",
              inSrs ? "text-jade" : "text-ink-faint"
            )}
            title={inSrs ? "En tu repaso" : "Añadir al repaso"}
          >
            <Brain className="h-4 w-4" />
          </button>
        </div>
      </div>
      {!compact && word.examples[0] && (
        <div className="mt-3 border-t border-line pt-3 text-sm">
          <p className="hanzi text-base" lang="zh-CN">{word.examples[0].hanzi}</p>
          {showPinyin && <PinyinText pinyin={word.examples[0].pinyin} className="text-xs" />}
          {showTranslation && <p className="mt-0.5 text-xs text-ink-faint">{word.examples[0].translation}</p>}
        </div>
      )}
    </div>
  );
}
