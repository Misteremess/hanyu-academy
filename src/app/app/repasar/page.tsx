"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { Brain, Eye, Plus, Volume2 } from "lucide-react";
import { useProgress } from "@/stores/progress";
import { useSettings } from "@/stores/settings";
import { dueCards } from "@/lib/derived";
import { masteryLabel } from "@/lib/srs";
import { vocabById, VOCABULARY } from "@/data/vocabulary";
import { charById, CHARACTERS } from "@/data/characters";
import { grammarById } from "@/data/grammar";
import { speak } from "@/lib/audio";
import { shuffle } from "@/lib/utils";
import type { SrsCard, SrsGrade } from "@/types";
import { Badge, Button, Card, EmptyState, PinyinText, ProgressBar, SectionHeader, StatCard } from "@/components/ui";

interface CardFace {
  front: React.ReactNode;
  back: React.ReactNode;
  audio?: string;
}

function faceFor(card: SrsCard): CardFace | null {
  if (card.kind === "word") {
    const w = vocabById(card.itemId);
    if (!w) return null;
    return {
      front: <span className="hanzi text-6xl" lang="zh-CN">{w.hanzi}</span>,
      back: (
        <div className="text-center">
          <PinyinText pinyin={w.pinyin} className="text-xl font-medium" />
          <p className="mt-1 text-lg">{w.translation}</p>
          {w.examples[0] && (
            <p className="hanzi mt-3 text-sm text-ink-soft" lang="zh-CN">
              {w.examples[0].hanzi} <span className="font-sans text-xs text-ink-faint">— {w.examples[0].translation}</span>
            </p>
          )}
        </div>
      ),
      audio: w.hanzi,
    };
  }
  if (card.kind === "character") {
    const c = charById(card.itemId);
    if (!c) return null;
    return {
      front: <span className="hanzi text-7xl" lang="zh-CN">{c.char}</span>,
      back: (
        <div className="text-center">
          <PinyinText pinyin={c.pinyin} className="text-xl font-medium" />
          <p className="mt-1 text-lg">{c.meaning}</p>
          <p className="mt-2 text-xs text-ink-faint">{c.strokes} trazos · radical {c.radical} ({c.radicalMeaning})</p>
        </div>
      ),
      audio: c.char,
    };
  }
  const g = grammarById(card.itemId);
  if (!g) return null;
  return {
    front: (
      <div className="text-center">
        <p className="text-sm text-ink-faint">¿Recuerdas esta estructura?</p>
        <p className="hanzi mt-2 text-2xl" lang="zh-CN">{g.pattern}</p>
        <p className="mt-1 text-sm text-ink-soft">{g.title}</p>
      </div>
    ),
    back: (
      <div className="text-center">
        <p className="text-sm leading-relaxed">{g.simpleExplanation}</p>
        {g.examples[0] && (
          <p className="hanzi mt-3 text-sm text-ink-soft" lang="zh-CN">
            {g.examples[0].hanzi} <span className="font-sans text-xs text-ink-faint">— {g.examples[0].translation}</span>
          </p>
        )}
      </div>
    ),
  };
}

const GRADES: { grade: SrsGrade; label: string; hint: string; cls: string }[] = [
  { grade: 0, label: "No lo recordaba", hint: "se repite hoy", cls: "border-danger text-danger" },
  { grade: 1, label: "Difícil", hint: "intervalo corto", cls: "border-warn text-warn" },
  { grade: 2, label: "Bien", hint: "intervalo normal", cls: "border-jade text-jade" },
  { grade: 3, label: "Fácil", hint: "intervalo largo", cls: "border-info text-info" },
];

export default function RepasarPage() {
  const progress = useProgress();
  const settings = useSettings();
  const [queue, setQueue] = useState<SrsCard[] | null>(null);
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [results, setResults] = useState<SrsGrade[]>([]);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const due = useMemo(() => dueCards(progress.srs), [progress.srs]);
  const allCards = Object.values(progress.srs);
  const mastered = allCards.filter((c) => c.mastery >= 85).length;

  if (!mounted) return null;

  /* ------------------------------ Session view ------------------------------ */
  if (queue) {
    if (index >= queue.length) {
      const again = results.filter((g) => g === 0).length;
      return (
        <div className="mx-auto max-w-md py-10 text-center animate-fade-up">
          <span className="seal-mark mx-auto flex h-16 w-16 text-3xl">忆</span>
          <h1 className="font-display mt-5 text-2xl font-bold">Sesión completada</h1>
          <p className="mt-2 text-ink-soft">
            {queue.length} tarjetas · {queue.length - again} recordadas
          </p>
          <div className="mt-8 flex justify-center gap-3">
            <Button variant="outline" onClick={() => { setQueue(null); setIndex(0); setResults([]); }}>
              Volver a repasos
            </Button>
            <Link href="/app/aprender"><Button>Seguir estudiando</Button></Link>
          </div>
        </div>
      );
    }

    const card = queue[index];
    const face = faceFor(card);
    if (!face) {
      // Orphan card (content changed): skip it.
      setIndex((i) => i + 1);
      return null;
    }

    return (
      <div className="mx-auto max-w-md">
        <div className="mb-6 flex items-center justify-between text-xs text-ink-faint">
          <span>{index + 1} / {queue.length}</span>
          <Badge>{card.kind === "word" ? "Palabra" : card.kind === "character" ? "Carácter" : "Gramática"}</Badge>
          <span>{masteryLabel(card.mastery)}</span>
        </div>
        <ProgressBar value={index} max={queue.length} className="mb-6" label="Progreso del repaso" />

        <Card className="flex min-h-72 flex-col items-center justify-center p-8 animate-brush-in" key={card.itemId + String(revealed)}>
          {!revealed ? face.front : face.back}
          {face.audio && revealed && (
            <button
              onClick={() => speak(face.audio!, { rate: settings.audioRate })}
              className="mt-4 rounded-full border border-line p-2.5 text-ink-faint hover:text-accent cursor-pointer"
              aria-label="Escuchar"
            >
              <Volume2 className="h-4 w-4" />
            </button>
          )}
        </Card>

        <div className="mt-6">
          {!revealed ? (
            <Button className="w-full" size="lg" onClick={() => {
              setRevealed(true);
              if (face.audio && settings.autoplayAudio) speak(face.audio, { rate: settings.audioRate });
            }}>
              <Eye className="h-4 w-4" /> Mostrar respuesta
            </Button>
          ) : (
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {GRADES.map((g) => (
                <button
                  key={g.grade}
                  onClick={() => {
                    progress.reviewCard(card.itemId, g.grade);
                    progress.logStudy(1, card.kind === "grammar" ? "grammar" : card.kind === "character" ? "characters" : "vocabulary", g.grade === 0 ? 1 : 3);
                    setResults((r) => [...r, g.grade]);
                    setRevealed(false);
                    if (g.grade === 0) {
                      // Repeat forgotten cards at the end of the session.
                      setQueue((q) => (q ? [...q, card] : q));
                    }
                    setIndex((i) => i + 1);
                  }}
                  className={`rounded-xl border bg-raised px-3 py-2.5 text-center cursor-pointer hover:bg-hover transition-colors ${g.cls}`}
                >
                  <span className="block text-sm font-semibold">{g.label}</span>
                  <span className="block text-[10px] opacity-70">{g.hint}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  }

  /* ------------------------------ Overview view ----------------------------- */
  return (
    <div className="animate-fade-up">
      <SectionHeader
        seal="忆"
        title="Repasar"
        subtitle="Repetición espaciada: cada elemento vuelve justo antes de que lo olvides."
        action={
          due.length > 0 && (
            <Button onClick={() => { setQueue(shuffle(due).slice(0, settings.maxReviewsPerDay)); setIndex(0); setResults([]); }}>
              <Brain className="h-4 w-4" /> Empezar sesión ({Math.min(due.length, settings.maxReviewsPerDay)})
            </Button>
          )
        }
      />

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard label="Pendientes hoy" value={due.length} />
        <StatCard label="En tu colección" value={allCards.length} />
        <StatCard label="Dominadas" value={mastered} sub="≥ 85% de dominio" />
        <StatCard
          label="Retención"
          value={
            allCards.length > 0
              ? `${Math.round((allCards.reduce((a, c) => a + c.mastery, 0) / allCards.length))}%`
              : "—"
          }
          sub="dominio medio"
        />
      </div>

      {allCards.length === 0 ? (
        <div className="mt-6">
          <EmptyState
            icon={<Brain className="h-10 w-10" />}
            title="Aún no tienes elementos en repaso"
            description="Completa lecciones o añade palabras y caracteres manualmente: se programarán automáticamente."
            action={
              <div className="flex gap-2">
                <Link href="/app/aprender"><Button>Ir a lecciones</Button></Link>
                <Button
                  variant="outline"
                  onClick={() => {
                    for (const w of VOCABULARY.slice(0, 8)) progress.ensureCard(w.id, "word");
                    for (const c of CHARACTERS.slice(0, 4)) progress.ensureCard(c.id, "character");
                  }}
                >
                  <Plus className="h-4 w-4" /> Añadir un mazo inicial
                </Button>
              </div>
            }
          />
        </div>
      ) : (
        due.length === 0 && (
          <Card className="mt-6 p-6 text-center">
            <p className="font-display text-lg font-semibold">Todo repasado por hoy ✓</p>
            <p className="mt-1 text-sm text-ink-soft">
              Vuelve mañana o añade material nuevo desde Vocabulario y Caracteres.
            </p>
          </Card>
        )
      )}
    </div>
  );
}
