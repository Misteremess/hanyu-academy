"use client";

import { useMounted } from "@/lib/use-mounted";
import Link from "next/link";
import { useMemo, useState } from "react";
import { CheckCircle2, PenLine, RefreshCw } from "lucide-react";
import { LESSONS } from "@/data/curriculum";
import { CHARACTERS } from "@/data/characters";
import { useProgress } from "@/stores/progress";
import { sample } from "@/lib/utils";
import type { Exercise } from "@/types";
import { Button, Card, SectionHeader, Tabs, Textarea } from "@/components/ui";
import { ExercisePlayer } from "@/components/app/exercise-player";
import { HanziPractice } from "@/components/app/hanzi-practice";

const PROMPTS = [
  "Preséntate: nombre, nacionalidad y ocupación (3-4 frases).",
  "Describe tu rutina de un día normal usando horas.",
  "Presenta a tu familia: cuántos sois y a qué se dedica cada uno.",
  "Escribe un pequeño diálogo comprando algo en una tienda.",
  "Escribe sobre por qué estudias chino.",
];

const RUBRIC = [
  "¿Usaste el orden Sujeto-Verbo-Objeto con el tiempo antes del verbo?",
  "¿Cada número lleva su clasificador (个, 本, 杯…)?",
  "¿Negaste con 不 (presente/hábito) o 没 (pasado) según correspondía?",
  "¿Evitaste usar 是 delante de adjetivos?",
  "¿Releíste el texto en voz alta y suena natural?",
];

export default function WritingPage() {
  const progress = useProgress();
  const [tab, setTab] = useState("ordenar");
  const [promptIndex, setPromptIndex] = useState(0);
  const [charSet, setCharSet] = useState(() => sample(CHARACTERS, 3));
  const [submitted, setSubmitted] = useState(false);
  const [text, setText] = useState("");
  const mounted = useMounted();

  // All order-words exercises from the curriculum for structured practice.
  const orderExercises = useMemo(() => {
    const out: Exercise[] = [];
    for (const l of LESSONS)
      for (const s of l.steps)
        if (s.exercise?.type === "order-words") out.push(s.exercise);
    return out;
  }, []);
  const [orderIndex, setOrderIndex] = useState(0);
  const [orderDone, setOrderDone] = useState(false);

  if (!mounted) return null;

  return (
    <div className="animate-fade-up">
      <SectionHeader seal="写" title="Writing" subtitle="De copiar caracteres a redactar textos: la escritura consolida todo lo demás." />

      <Tabs
        tabs={[
          { id: "ordenar", label: "Ordenar frases" },
          { id: "copiar", label: "Copiar caracteres" },
          { id: "redactar", label: "Redacción libre" },
        ]}
        active={tab}
        onChange={setTab}
        className="mb-6"
      />

      {tab === "ordenar" && (
        <div className="mx-auto max-w-xl">
          <Card className="p-6" key={orderExercises[orderIndex % orderExercises.length].id + String(orderIndex)}>
            <ExercisePlayer
              exercise={orderExercises[orderIndex % orderExercises.length]}
              onResult={(ok) => {
                setOrderDone(true);
                progress.logStudy(1, "writing", ok ? 5 : 1);
              }}
            />
          </Card>
          {orderDone && (
            <Button className="mt-4 w-full" onClick={() => { setOrderIndex((i) => i + 1); setOrderDone(false); }}>
              Siguiente frase
            </Button>
          )}
        </div>
      )}

      {tab === "copiar" && (
        <div>
          <div className="mb-4 flex items-center justify-between">
            <p className="text-sm text-ink-soft">Practica estos tres caracteres en la cuadrícula.</p>
            <Button variant="outline" size="sm" onClick={() => setCharSet(sample(CHARACTERS, 3))}>
              <RefreshCw className="h-4 w-4" /> Otros tres
            </Button>
          </div>
          <div className="flex flex-wrap justify-center gap-8">
            {charSet.map((c) => (
              <div key={c.id} className="text-center">
                <p className="mb-2 text-sm text-ink-soft">
                  <Link href={`/app/caracteres/${c.id}`} className="hanzi text-lg text-accent hover:underline" lang="zh-CN">{c.char}</Link>{" "}
                  {c.pinyin} · {c.meaning}
                </p>
                <HanziPractice
                  char={c.char}
                  size={200}
                  onQuizComplete={(m) => {
                    progress.ensureCard(c.id, "character");
                    progress.reviewCard(c.id, m === 0 ? 3 : m <= 2 ? 2 : 1);
                    progress.logStudy(2, "characters", m === 0 ? 8 : 4);
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === "redactar" && (
        <div className="mx-auto max-w-xl">
          <Card className="p-6">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-medium uppercase tracking-wide text-ink-faint">Propuesta</p>
                <p className="mt-1 font-medium">{PROMPTS[promptIndex % PROMPTS.length]}</p>
              </div>
              <Button variant="ghost" size="sm" onClick={() => { setPromptIndex((i) => i + 1); setSubmitted(false); setText(""); }}>
                <RefreshCw className="h-4 w-4" /> Otra
              </Button>
            </div>
            <div className="mt-4">
              <Textarea
                aria-label="Tu redacción"
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="写在这里… escribe aquí (usa un teclado chino o pinyin con conversión)"
                className="hanzi min-h-40 text-lg"
                lang="zh-CN"
              />
            </div>
            {!submitted ? (
              <Button className="mt-4" disabled={text.trim().length < 4} onClick={() => {
                setSubmitted(true);
                progress.setNote(`writing-${Date.now()}`, `${PROMPTS[promptIndex % PROMPTS.length]}\n---\n${text}`);
                progress.logStudy(5, "writing", 15);
              }}>
                <PenLine className="h-4 w-4" /> Entregar y autoevaluar
              </Button>
            ) : (
              <div className="mt-5 rounded-xl border border-line bg-sunken/50 p-4">
                <p className="flex items-center gap-1.5 text-sm font-semibold text-success">
                  <CheckCircle2 className="h-4 w-4" /> Entregada (+15 XP). Autoevaluación guiada:
                </p>
                <ul className="mt-2 space-y-1.5 text-sm text-ink-soft">
                  {RUBRIC.map((r, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <input type="checkbox" id={`rub-${i}`} className="mt-1 h-3.5 w-3.5 accent-[var(--accent)]" />
                      <label htmlFor={`rub-${i}`} className="cursor-pointer">{r}</label>
                    </li>
                  ))}
                </ul>
                <p className="mt-3 text-xs text-ink-faint">
                  La corrección automática de redacciones libres no está disponible: esta rúbrica es orientativa y tu
                  texto queda guardado en tus notas. También puedes pedir revisión de frases concretas al Tutor.
                </p>
              </div>
            )}
          </Card>
        </div>
      )}
    </div>
  );
}
