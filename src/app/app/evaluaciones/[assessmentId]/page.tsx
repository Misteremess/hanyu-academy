"use client";

import { useMounted } from "@/lib/use-mounted";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useMemo, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Play, RotateCcw } from "lucide-react";
import { assessmentById } from "@/data/assessments";
import { useProgress } from "@/stores/progress";
import { SKILL_LABELS, type AssessmentAttempt, type Skill } from "@/types";
import { Badge, Button, Card, EmptyState, ProgressBar } from "@/components/ui";
import { ExercisePlayer } from "@/components/app/exercise-player";

type Phase = "intro" | "running" | "result";

export default function AssessmentPage() {
  const { assessmentId } = useParams<{ assessmentId: string }>();
  const assessment = assessmentById(assessmentId);
  const progress = useProgress();
  const [phase, setPhase] = useState<Phase>("intro");
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, boolean>>({});
  const [answered, setAnswered] = useState(false);
  const [attempt, setAttempt] = useState<AssessmentAttempt | null>(null);
  const startRef = useRef(0);
  const mounted = useMounted();

  const previous = useMemo(
    () => progress.attempts.filter((a) => a.assessmentId === assessmentId).sort((a, b) => a.startedAt.localeCompare(b.startedAt)),
    [progress.attempts, assessmentId]
  );

  if (!mounted) return null;

  if (!assessment) {
    return (
      <EmptyState
        title="Evaluación no encontrada"
        action={<Link href="/app/evaluaciones"><Button>Volver</Button></Link>}
      />
    );
  }

  function finish(finalAnswers: Record<string, boolean>) {
    const total = assessment!.exercises.length;
    const correct = Object.values(finalAnswers).filter(Boolean).length;
    const score = Math.round((correct / total) * 100);
    const bySkill: Partial<Record<Skill, { correct: number; total: number }>> = {};
    const wrong: string[] = [];
    for (const ex of assessment!.exercises) {
      const s = bySkill[ex.skill] ?? { correct: 0, total: 0 };
      s.total += 1;
      if (finalAnswers[ex.id]) s.correct += 1;
      else wrong.push(ex.id);
      bySkill[ex.skill] = s;
    }
    const a: AssessmentAttempt = {
      id: `att-${Date.now()}`,
      assessmentId: assessment!.id,
      startedAt: new Date(startRef.current).toISOString(),
      finishedAt: new Date().toISOString(),
      score,
      correct,
      total,
      timeSec: Math.round((Date.now() - startRef.current) / 1000),
      bySkill,
      wrongExerciseIds: wrong,
    };
    progress.addAttempt(a);
    progress.logStudy(Math.max(1, Math.round(a.timeSec / 60)), "grammar", score >= assessment!.passScore ? 40 : 15);
    progress.unlockAchievements();
    setAttempt(a);
    setPhase("result");
  }

  /* --------------------------------- Intro --------------------------------- */
  if (phase === "intro") {
    return (
      <div className="mx-auto max-w-xl animate-fade-up">
        <Link href="/app/evaluaciones" className="mb-4 inline-flex items-center gap-1.5 text-sm text-ink-faint hover:text-ink">
          <ArrowLeft className="h-4 w-4" /> Evaluaciones
        </Link>
        <Card className="p-8 text-center">
          <span className="seal-mark mx-auto flex h-16 w-16 text-3xl">考</span>
          <h1 className="font-display mt-4 text-2xl font-bold">{assessment.title}</h1>
          <p className="mt-2 text-ink-soft">{assessment.description}</p>
          <div className="mt-4 flex justify-center gap-2">
            <Badge>{assessment.exercises.length} preguntas</Badge>
            <Badge>≈ {assessment.durationMin} min</Badge>
            <Badge>Aprobado: {assessment.passScore}%</Badge>
          </div>
          {previous.length > 0 && (
            <p className="mt-4 text-xs text-ink-faint">
              Intentos anteriores: {previous.map((p) => `${p.score}%`).join(" · ")}
            </p>
          )}
          <Button
            size="lg"
            className="mt-6"
            onClick={() => {
              startRef.current = Date.now();
              setAnswers({});
              setIndex(0);
              setAnswered(false);
              setPhase("running");
            }}
          >
            <Play className="h-4 w-4" /> Empezar
          </Button>
        </Card>
      </div>
    );
  }

  /* -------------------------------- Running -------------------------------- */
  if (phase === "running") {
    const ex = assessment.exercises[index];
    return (
      <div className="mx-auto max-w-xl">
        <div className="mb-4 flex items-center justify-between text-xs text-ink-faint">
          <span>Pregunta {index + 1} / {assessment.exercises.length}</span>
          <span>{SKILL_LABELS[ex.skill]}</span>
        </div>
        <ProgressBar value={index} max={assessment.exercises.length} className="mb-6" label="Progreso de la evaluación" />
        <Card className="p-6" key={ex.id}>
          <ExercisePlayer
            exercise={ex}
            onResult={(ok) => {
              setAnswers((a) => ({ ...a, [ex.id]: ok }));
              setAnswered(true);
            }}
          />
        </Card>
        {answered && (
          <Button
            className="mt-4 w-full"
            onClick={() => {
              setAnswered(false);
              if (index + 1 >= assessment.exercises.length) finish({ ...answers });
              else setIndex((i) => i + 1);
            }}
          >
            {index + 1 >= assessment.exercises.length ? "Ver resultado" : "Siguiente"} <ArrowRight className="h-4 w-4" />
          </Button>
        )}
      </div>
    );
  }

  /* --------------------------------- Result --------------------------------- */
  const a = attempt!;
  const passedNow = a.score >= assessment.passScore;
  const prevBest = previous.slice(0, -1).reduce((m, x) => Math.max(m, x.score), 0);

  return (
    <div className="mx-auto max-w-xl animate-fade-up">
      <div className="text-center">
        <span className="seal-mark mx-auto flex h-16 w-16 text-3xl">{passedNow ? "合" : "再"}</span>
        <h1 className="font-display mt-4 text-2xl font-bold">{passedNow ? "Aprobado" : "A seguir practicando"}</h1>
        <p className="font-display mt-3 text-5xl font-bold text-accent">{a.score}%</p>
        <p className="mt-1 text-sm text-ink-faint">
          {a.correct}/{a.total} correctas · {Math.floor(a.timeSec / 60)}:{String(a.timeSec % 60).padStart(2, "0")} min
          {previous.length > 1 && a.score > prevBest && " · mejora tu marca anterior"}
        </p>
      </div>

      <Card className="mt-6 p-5">
        <h2 className="text-sm font-semibold">Resultado por habilidad</h2>
        <div className="mt-3 space-y-2.5">
          {Object.entries(a.bySkill).map(([skill, s]) => (
            <div key={skill}>
              <div className="flex justify-between text-xs">
                <span className="text-ink-soft">{SKILL_LABELS[skill as Skill]}</span>
                <span className="text-ink-faint">{s!.correct}/{s!.total}</span>
              </div>
              <ProgressBar value={s!.correct} max={s!.total} className="mt-1" />
            </div>
          ))}
        </div>
      </Card>

      <Card className="mt-4 p-5">
        <h2 className="text-sm font-semibold">Recomendación</h2>
        <p className="mt-2 text-sm text-ink-soft">
          {passedNow
            ? "Buen resultado. Continúa con la siguiente unidad y repite este examen dentro de una semana para consolidar."
            : `Repasa los contenidos de ${Object.entries(a.bySkill)
                .filter(([, s]) => s!.correct < s!.total)
                .map(([skill]) => SKILL_LABELS[skill as Skill].toLowerCase())
                .join(", ")} y vuelve a intentarlo en 2-3 días.`}
        </p>
      </Card>

      {previous.length > 1 && (
        <Card className="mt-4 p-5">
          <h2 className="text-sm font-semibold">Evolución</h2>
          <div className="mt-3 flex items-end gap-2" role="img" aria-label="Evolución de tus notas en esta evaluación">
            {previous.map((p, i) => (
              <div key={p.id} className="flex flex-1 flex-col items-center gap-1">
                <span className="text-[10px] text-ink-faint">{p.score}%</span>
                <div className="w-full max-w-12 rounded-t bg-accent" style={{ height: `${Math.max(6, p.score * 0.6)}px` }} />
                <span className="text-[10px] text-ink-faint">#{i + 1}</span>
              </div>
            ))}
          </div>
        </Card>
      )}

      <div className="mt-6 flex justify-center gap-3">
        <Link href="/app/evaluaciones"><Button variant="outline">Volver</Button></Link>
        <Button onClick={() => setPhase("intro")}><RotateCcw className="h-4 w-4" /> Repetir</Button>
      </div>
    </div>
  );
}
