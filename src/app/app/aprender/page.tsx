"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { ArrowRight, Play } from "lucide-react";
import { LESSONS, UNITS, unitById } from "@/data/curriculum";
import { useProgress } from "@/stores/progress";
import { nextLesson } from "@/lib/derived";
import { Button, Card, ProgressBar, SectionHeader } from "@/components/ui";

export default function AprenderPage() {
  const progress = useProgress();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const lesson = useMemo(() => nextLesson(progress.lessons), [progress.lessons]);
  if (!mounted) return null;

  const completedCount = Object.values(progress.lessons).filter((l) => l.completed).length;
  const inProgress = Object.values(progress.lessons)
    .filter((l) => !l.completed)
    .map((l) => LESSONS.find((x) => x.id === l.lessonId))
    .filter(Boolean)
    .slice(0, 3);

  return (
    <div className="animate-fade-up">
      <SectionHeader seal="学" title="Aprender" subtitle={`${completedCount} de ${LESSONS.length} lecciones completadas`} />

      {lesson ? (
        <Card className="paper-texture p-6">
          <p className="text-xs font-medium uppercase tracking-wide text-ink-faint">Tu siguiente clase</p>
          <h2 className="font-display mt-2 text-2xl font-bold">{lesson.title}</h2>
          <p className="mt-1 text-ink-soft">{lesson.subtitle}</p>
          <p className="mt-1 text-sm text-ink-faint">
            {unitById(lesson.unitId)?.title} · {lesson.durationMin} min · +{lesson.xp} XP
          </p>
          <Link href={`/app/leccion/${lesson.id}`} className="mt-5 inline-block">
            <Button size="lg"><Play className="h-4 w-4" /> {progress.lessons[lesson.id] ? "Continuar lección" : "Empezar lección"}</Button>
          </Link>
        </Card>
      ) : (
        <Card className="p-6 text-center">
          <p className="font-display text-lg font-semibold">Has completado todo el contenido disponible 🎓</p>
          <p className="mt-1 text-sm text-ink-soft">Repasa, juega o espera nuevas unidades del programa.</p>
        </Card>
      )}

      {inProgress.length > 0 && (
        <div className="mt-6">
          <h3 className="mb-3 text-sm font-semibold text-ink-soft">Lecciones en curso</h3>
          <div className="grid gap-3 sm:grid-cols-2">
            {inProgress.map((l) => (
              <Link key={l!.id} href={`/app/leccion/${l!.id}`}>
                <Card className="p-4 transition-colors hover:border-accent">
                  <p className="font-medium">{l!.title}</p>
                  <p className="text-xs text-ink-faint">{unitById(l!.unitId)?.title}</p>
                  <div className="mt-2 flex items-center gap-2">
                    <ProgressBar value={(progress.lessons[l!.id]?.step ?? 0) + 1} max={l!.steps.length} className="flex-1" />
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      )}

      <div className="mt-6">
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-sm font-semibold text-ink-soft">Unidades del nivel actual</h3>
          <Link href="/app/programa" className="flex items-center gap-1 text-xs font-medium text-accent hover:underline">
            Programa completo <ArrowRight className="h-3 w-3" />
          </Link>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {UNITS.map((unit) => {
            const ul = LESSONS.filter((l) => l.unitId === unit.id);
            const done = ul.filter((l) => progress.lessons[l.id]?.completed).length;
            return (
              <Link key={unit.id} href={`/app/unidad/${unit.id}`}>
                <Card className="p-4 transition-colors hover:border-accent">
                  <p className="text-xs text-ink-faint">Unidad {unit.order}</p>
                  <p className="mt-0.5 font-medium">{unit.title}</p>
                  <p className="text-xs text-ink-faint">{unit.subtitle}</p>
                  <div className="mt-3 flex items-center gap-2">
                    <ProgressBar value={done} max={ul.length} className="flex-1" />
                    <span className="text-[10px] text-ink-faint">{done}/{ul.length}</span>
                  </div>
                </Card>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
