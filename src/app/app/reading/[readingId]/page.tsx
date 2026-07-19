"use client";

import { useMounted } from "@/lib/use-mounted";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useMemo, useState } from "react";
import { ArrowLeft, Eye, EyeOff, Volume2, X } from "lucide-react";
import { readingById } from "@/data/readings";
import { VOCABULARY } from "@/data/vocabulary";
import { useProgress } from "@/stores/progress";
import { useSettings } from "@/stores/settings";
import { speak } from "@/lib/audio";
import { cn } from "@/lib/utils";
import type { VocabWord } from "@/types";
import { Button, Card, EmptyState, PinyinText, SectionHeader } from "@/components/ui";
import { ExercisePlayer } from "@/components/app/exercise-player";
import { VocabCard } from "@/components/app/vocab-card";

/** Greedy longest-match segmentation against the course dictionary. */
function segment(text: string): { token: string; word: VocabWord | null }[] {
  const out: { token: string; word: VocabWord | null }[] = [];
  let i = 0;
  while (i < text.length) {
    let match: VocabWord | null = null;
    for (let len = Math.min(4, text.length - i); len >= 1; len--) {
      const slice = text.slice(i, i + len);
      const w = VOCABULARY.find((v) => v.hanzi === slice);
      if (w) { match = w; break; }
    }
    if (match) {
      out.push({ token: match.hanzi, word: match });
      i += match.hanzi.length;
    } else {
      out.push({ token: text[i], word: null });
      i += 1;
    }
  }
  return out;
}

export default function ReadingDetailPage() {
  const { readingId } = useParams<{ readingId: string }>();
  const reading = readingById(readingId);
  const progress = useProgress();
  const settings = useSettings();
  const [selected, setSelected] = useState<VocabWord | null>(null);
  const [showQuestions, setShowQuestions] = useState(false);
  const mounted = useMounted();

  const segments = useMemo(
    () => reading?.paragraphs.map((p) => segment(p.hanzi)) ?? [],
    [reading]
  );

  if (!mounted) return null;

  if (!reading) {
    return (
      <EmptyState
        title="Lectura no encontrada"
        action={<Link href="/app/reading"><Button>Volver a lecturas</Button></Link>}
      />
    );
  }

  return (
    <div className="mx-auto max-w-2xl animate-fade-up">
      <Link href="/app/reading" className="mb-4 inline-flex items-center gap-1.5 text-sm text-ink-faint hover:text-ink">
        <ArrowLeft className="h-4 w-4" /> Lecturas
      </Link>

      <SectionHeader
        title={reading.title}
        subtitle={reading.summary}
        action={
          <div className="flex gap-1">
            <button
              onClick={() => settings.set({ showPinyin: !settings.showPinyin })}
              aria-pressed={settings.showPinyin}
              className={cn("rounded-lg px-2.5 py-1.5 text-xs font-medium cursor-pointer hover:bg-hover", settings.showPinyin ? "text-accent" : "text-ink-faint")}
            >
              pīn
            </button>
            <button
              onClick={() => settings.set({ showTranslation: !settings.showTranslation })}
              aria-pressed={settings.showTranslation}
              className={cn("rounded-lg p-2 cursor-pointer hover:bg-hover", settings.showTranslation ? "text-accent" : "text-ink-faint")}
              title="Mostrar/ocultar traducción"
            >
              {settings.showTranslation ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
            </button>
          </div>
        }
      />

      <p className="mb-4 text-xs text-ink-faint">Pulsa cualquier palabra subrayada para ver su ficha y guardarla.</p>

      <div className="space-y-5">
        {reading.paragraphs.map((p, i) => (
          <Card key={i} className="p-5">
            <div className="flex items-start justify-between gap-3">
              <p className={cn("hanzi leading-relaxed", settings.hanziSize === "xl" ? "text-3xl" : settings.hanziSize === "lg" ? "text-2xl" : "text-xl")} lang="zh-CN">
                {segments[i]?.map((seg, j) =>
                  seg.word ? (
                    <button
                      key={j}
                      onClick={() => setSelected(seg.word)}
                      className="cursor-pointer rounded decoration-accent/50 underline-offset-4 hover:bg-accent-soft hover:underline"
                    >
                      {seg.token}
                    </button>
                  ) : (
                    <span key={j}>{seg.token}</span>
                  )
                )}
              </p>
              <button
                onClick={() => speak(p.hanzi, { rate: settings.audioRate })}
                className="mt-1 shrink-0 rounded p-1.5 text-ink-faint hover:text-accent cursor-pointer"
                aria-label="Escuchar párrafo"
              >
                <Volume2 className="h-4 w-4" />
              </button>
            </div>
            {settings.showPinyin && <PinyinText pinyin={p.pinyin} className="mt-2 block text-sm" />}
            {settings.showTranslation && <p className="mt-1 text-sm text-ink-faint">{p.translation}</p>}
          </Card>
        ))}
      </div>

      {!showQuestions ? (
        <Button className="mt-6 w-full" onClick={() => setShowQuestions(true)}>
          Preguntas de comprensión
        </Button>
      ) : (
        <div className="mt-6 space-y-4">
          {reading.questions.map((q) => (
            <Card key={q.id} className="p-5">
              <ExercisePlayer
                exercise={q}
                onResult={(ok) => {
                  progress.logStudy(2, "reading", ok ? 8 : 2);
                  progress.unlockAchievements();
                }}
              />
            </Card>
          ))}
        </div>
      )}

      {/* Word popup */}
      {selected && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/40 p-4 sm:items-center" onClick={(e) => e.target === e.currentTarget && setSelected(null)}>
          <div className="w-full max-w-md animate-fade-up">
            <div className="relative">
              <button
                onClick={() => setSelected(null)}
                aria-label="Cerrar"
                className="absolute -top-2 right-2 z-10 rounded-full border border-line bg-raised p-1.5 text-ink-faint hover:text-ink cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
              <VocabCard word={selected} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
