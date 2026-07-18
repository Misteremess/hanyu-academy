"use client";

import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight, CheckCircle2, Ear, Volume2, XCircle } from "lucide-react";
import { PLACEMENT_BANK, type PlacementQuestion } from "@/data/placement";
import { useProgress } from "@/stores/progress";
import { useSettings } from "@/stores/settings";
import { speak } from "@/lib/audio";
import { cn, shuffle } from "@/lib/utils";
import { Badge, Button, Card, ProgressBar } from "@/components/ui";
import { GENERAL_LEVEL_LABELS, HSK_TO_GENERAL, SKILL_LABELS, type HskLevel, type PlacementResult, type Skill, type StudyTask } from "@/types";

const MAX_QUESTIONS = 12;

const BAND_TO_HSK: Record<number, HskLevel> = { 1: 1, 2: 1, 3: 2, 4: 3, 5: 4, 6: 5 };

function startBand(experience?: string): number {
  switch (experience) {
    case "hsk1-2": return 2;
    case "hsk3-4": return 4;
    case "hsk5plus": return 5;
    default: return 1;
  }
}

interface Answer {
  q: PlacementQuestion;
  correct: boolean;
}

function buildResult(answers: Answer[], skipped: boolean): PlacementResult {
  const answered = answers.length;
  const correct = answers.filter((a) => a.correct).length;

  // Estimated band: weighted toward the highest bands answered correctly.
  const correctBands = answers.filter((a) => a.correct).map((a) => a.q.band);
  const estBand = correctBands.length > 0 ? Math.round(correctBands.reduce((a, b) => a + b, 0) / correctBands.length) : 1;
  const estimatedHsk = BAND_TO_HSK[Math.max(1, Math.min(6, estBand))] ?? 1;

  const bySkill = new Map<Skill, { c: number; t: number }>();
  for (const a of answers) {
    const s = bySkill.get(a.q.skill) ?? { c: 0, t: 0 };
    s.t += 1;
    if (a.correct) s.c += 1;
    bySkill.set(a.q.skill, s);
  }
  const strengths: Skill[] = [];
  const weaknesses: Skill[] = [];
  for (const [skill, { c, t }] of bySkill) {
    if (t >= 2 && c / t >= 0.75) strengths.push(skill);
    if (t >= 2 && c / t <= 0.4) weaknesses.push(skill);
  }
  const evaluated = new Set(answers.map((a) => a.q.skill));
  const notEvaluated = (["speaking", "writing", "characters", "pronunciation", "listening", "reading", "vocabulary", "grammar"] as Skill[]).filter(
    (s) => !evaluated.has(s)
  );

  const confidence: PlacementResult["confidence"] = skipped || answered < 6 ? "low" : answered < 10 ? "medium" : "high";

  return {
    estimatedHsk,
    generalLevel: HSK_TO_GENERAL[estimatedHsk],
    confidence,
    strengths,
    weaknesses,
    notEvaluated,
    recommendedUnitId: estimatedHsk === 1 ? (correct <= 3 ? "u-pinyin" : "u-saludos") : "u-rutinas",
    suggestedHoursPerWeek: Math.max(2, Math.min(14, Math.round((answered > 0 ? 4 : 3) + estimatedHsk))),
    answeredCount: answered,
    correctCount: correct,
    takenAt: new Date().toISOString(),
  };
}

function planTasks(result: PlacementResult, minutesPerDay: number): StudyTask[] {
  const mk = (dayOffset: number, t: Omit<StudyTask, "id" | "dueDate" | "status" | "createdAt">): StudyTask => {
    const d = new Date();
    d.setDate(d.getDate() + dayOffset);
    return {
      ...t,
      id: `task-${Date.now()}-${dayOffset}-${Math.random().toString(36).slice(2, 7)}`,
      dueDate: d.toISOString().slice(0, 10),
      status: "pending",
      createdAt: new Date().toISOString(),
    };
  };
  return [
    mk(0, { title: "Primera lección del itinerario", description: "Empieza por tu unidad recomendada.", skill: "vocabulary", type: "lesson", estimatedMin: 20, priority: "high", linkedRoute: "/app/aprender" }),
    mk(1, { title: "Sesión de repaso", description: "Repasa el vocabulario nuevo con el sistema de repetición espaciada.", skill: "vocabulary", type: "review", estimatedMin: 10, priority: "medium", linkedRoute: "/app/repasar" }),
    mk(2, { title: "Entrenamiento de tonos", description: "Una ronda de Tone Master para afinar el oído.", skill: "pronunciation", type: "listening", estimatedMin: Math.min(15, minutesPerDay), priority: "medium", linkedRoute: "/app/minijuegos/tone-master" }),
    mk(4, { title: "Práctica de escritura", description: "Practica los primeros caracteres en la cuadrícula.", skill: "characters", type: "writing", estimatedMin: 15, priority: "medium", linkedRoute: "/app/caracteres" }),
    mk(6, { title: "Test rápido de fundamentos", description: "Comprueba tu progreso de la primera semana.", skill: "grammar", type: "exam", estimatedMin: 10, priority: "low", linkedRoute: "/app/evaluaciones" }),
  ];
}

export default function PruebaNivelPage() {
  const router = useRouter();
  const progress = useProgress();
  const audioRate = useSettings((s) => s.audioRate);

  const [answers, setAnswers] = useState<Answer[]>([]);
  const [band, setBand] = useState(() => startBand(progress.onboarding.experience));
  const [current, setCurrent] = useState<PlacementQuestion | null>(null);
  const [picked, setPicked] = useState<string | null>(null);
  const [finished, setFinished] = useState(false);
  const [result, setResult] = useState<PlacementResult | null>(null);
  const usedIds = useRef(new Set<string>());
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const options = useMemo(() => (current ? shuffle(current.options ?? []) : []), [current]);

  // Pick next question from the closest available band.
  useEffect(() => {
    if (finished || current) return;
    if (answers.length >= MAX_QUESTIONS) {
      finish(false);
      return;
    }
    for (let dist = 0; dist <= 5; dist++) {
      for (const b of [band - dist, band + dist]) {
        if (b < 1 || b > 6) continue;
        const candidates = PLACEMENT_BANK.filter((q) => q.band === b && !usedIds.current.has(q.id));
        if (candidates.length > 0) {
          const q = shuffle(candidates)[0];
          usedIds.current.add(q.id);
          setCurrent(q);
          return;
        }
      }
    }
    finish(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [current, answers.length, band, finished]);

  function finish(skipped: boolean) {
    const r = buildResult(answers, skipped);
    setResult(r);
    setFinished(true);
  }

  function answer(optionId: string) {
    if (!current || picked) return;
    setPicked(optionId);
    const correct = optionId === current.correct;
    setAnswers((a) => [...a, { q: current, correct }]);
    setBand((b) => Math.max(1, Math.min(6, b + (correct ? 1 : -1))));
    setTimeout(() => {
      setPicked(null);
      setCurrent(null);
    }, 900);
  }

  function acceptResult() {
    if (!result) return;
    progress.setPlacement(result);
    progress.setOnboarding({ completed: true });
    if (progress.tasks.length === 0) {
      for (const t of planTasks(result, progress.onboarding.minutesPerDay ?? 30)) {
        progress.addTask(t);
      }
    }
    router.push("/app");
  }

  if (!mounted) return null;

  /* -------------------------------- Results -------------------------------- */
  if (finished && result) {
    return (
      <main className="mx-auto max-w-xl px-4 py-10 animate-fade-up">
        <div className="text-center">
          <span className="seal-mark mx-auto h-14 w-14 text-2xl">级</span>
          <h1 className="font-display mt-4 text-2xl font-bold">Tu resultado</h1>
          <p className="mt-1 text-sm text-ink-faint">
            {result.answeredCount} preguntas · {result.correctCount} correctas
          </p>
        </div>

        <Card className="mt-6 p-6 text-center">
          <p className="text-xs font-medium uppercase tracking-wide text-ink-faint">Nivel estimado</p>
          <p className="font-display mt-2 text-4xl font-bold text-accent">
            HSK {result.estimatedHsk === 7 ? "7-9" : result.estimatedHsk}
          </p>
          <p className="mt-1 text-sm text-ink-soft">{GENERAL_LEVEL_LABELS[result.generalLevel]}</p>
          <div className="mt-3 flex justify-center">
            <Badge tone={result.confidence === "high" ? "success" : result.confidence === "medium" ? "warn" : "neutral"}>
              Confianza {result.confidence === "high" ? "alta" : result.confidence === "medium" ? "media" : "baja — resultado orientativo"}
            </Badge>
          </div>
          {result.confidence !== "high" && (
            <p className="mt-3 text-xs text-ink-faint">
              Con pocas respuestas la estimación es orientativa: el itinerario se irá ajustando con tu rendimiento real.
            </p>
          )}
        </Card>

        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <Card className="p-5">
            <p className="flex items-center gap-1.5 text-sm font-medium text-success">
              <CheckCircle2 className="h-4 w-4" /> Fortalezas
            </p>
            {result.strengths.length > 0 ? (
              <ul className="mt-2 space-y-1 text-sm text-ink-soft">
                {result.strengths.map((s) => <li key={s}>· {SKILL_LABELS[s]}</li>)}
              </ul>
            ) : (
              <p className="mt-2 text-sm text-ink-faint">Aún sin datos suficientes.</p>
            )}
          </Card>
          <Card className="p-5">
            <p className="flex items-center gap-1.5 text-sm font-medium text-danger">
              <XCircle className="h-4 w-4" /> A reforzar
            </p>
            {result.weaknesses.length > 0 ? (
              <ul className="mt-2 space-y-1 text-sm text-ink-soft">
                {result.weaknesses.map((s) => <li key={s}>· {SKILL_LABELS[s]}</li>)}
              </ul>
            ) : (
              <p className="mt-2 text-sm text-ink-faint">Ningún punto débil claro detectado.</p>
            )}
          </Card>
        </div>

        {result.notEvaluated.length > 0 && (
          <p className="mt-4 rounded-lg bg-sunken px-4 py-3 text-xs text-ink-faint">
            No evaluado en esta prueba: {result.notEvaluated.map((s) => SKILL_LABELS[s]).join(", ")}. Estas habilidades
            se medirán durante el estudio.
          </p>
        )}

        <Card className="mt-4 p-5">
          <p className="text-sm font-medium">Tu plan recomendado</p>
          <ul className="mt-2 space-y-1 text-sm text-ink-soft">
            <li>· Unidad inicial: {result.recommendedUnitId === "u-pinyin" ? "El sistema de sonidos (pinyin y tonos)" : result.recommendedUnitId === "u-saludos" ? "Primeras palabras (saludos)" : "Mi día a día"}</li>
            <li>· Dedicación sugerida: {result.suggestedHoursPerWeek} h/semana</li>
            <li>· Primera semana de tareas generada automáticamente</li>
          </ul>
        </Card>

        <Button className="mt-6 w-full" size="lg" onClick={acceptResult}>
          Crear mi plan y empezar <ArrowRight className="h-4 w-4" />
        </Button>
      </main>
    );
  }

  /* -------------------------------- Question ------------------------------- */
  return (
    <main className="mx-auto flex min-h-screen max-w-xl flex-col px-4 py-10">
      <div className="mb-8">
        <div className="flex items-center justify-between text-xs text-ink-faint">
          <span>Pregunta {Math.min(answers.length + 1, MAX_QUESTIONS)} de {MAX_QUESTIONS}</span>
          <button onClick={() => finish(true)} className="font-medium text-accent hover:underline cursor-pointer">
            Terminar ahora
          </button>
        </div>
        <ProgressBar className="mt-2" value={answers.length} max={MAX_QUESTIONS} label="Progreso de la prueba" />
      </div>

      {current && (
        <div className="animate-brush-in" key={current.id}>
          <p className="text-xs font-medium uppercase tracking-wide text-ink-faint">{SKILL_LABELS[current.skill]}</p>
          <h1 className="font-display mt-2 text-xl font-semibold">{current.prompt}</h1>

          {current.audioText && (
            <button
              onClick={() => speak(current.audioText!, { rate: audioRate })}
              className="mt-4 flex items-center gap-2 rounded-xl border border-line bg-raised px-4 py-3 text-sm font-medium hover:bg-hover cursor-pointer"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-accent text-accent-ink">
                <Volume2 className="h-4 w-4" />
              </span>
              Reproducir audio
              <Ear className="h-4 w-4 text-ink-faint" />
            </button>
          )}

          <div className="mt-6 space-y-2.5">
            {options.map((o) => {
              const isPicked = picked === o.id;
              const showResult = picked !== null;
              const isCorrect = o.id === current.correct;
              return (
                <button
                  key={o.id}
                  disabled={showResult}
                  onClick={() => answer(o.id)}
                  className={cn(
                    "w-full rounded-xl border px-4 py-3 text-left transition-colors cursor-pointer disabled:cursor-default",
                    showResult && isCorrect && "border-success bg-accent-soft",
                    showResult && isPicked && !isCorrect && "border-danger",
                    !showResult && "border-line bg-raised hover:border-line-strong hover:bg-hover"
                  )}
                >
                  <span className="hanzi text-base font-medium" lang="zh-CN">{o.label}</span>
                  {o.sublabel && <span className="mt-0.5 block text-xs text-ink-faint">{o.sublabel}</span>}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </main>
  );
}
