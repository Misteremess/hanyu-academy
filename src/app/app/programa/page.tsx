"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Lock } from "lucide-react";
import { COURSE, LEVELS, LESSONS, UNITS } from "@/data/curriculum";
import { useProgress } from "@/stores/progress";
import { Badge, Card, ProgressBar, SectionHeader } from "@/components/ui";

export default function ProgramaPage() {
  const lessons = useProgress((s) => s.lessons);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  return (
    <div className="animate-fade-up">
      <SectionHeader
        seal="程"
        title="Programa académico"
        subtitle={COURSE.description}
      />
      <div className="space-y-4">
        {LEVELS.map((level, i) => {
          const units = UNITS.filter((u) => u.levelId === level.id);
          const levelLessons = LESSONS.filter((l) => units.some((u) => u.id === l.unitId));
          const done = levelLessons.filter((l) => lessons[l.id]?.completed).length;
          const hasContent = units.length > 0;
          return (
            <Card key={level.id} className="p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex items-start gap-4">
                  <span className="seal-mark h-12 w-12 shrink-0 text-xl">{["一", "二", "三", "四", "五", "六", "七"][i]}</span>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="font-display text-lg font-semibold">{level.title}</h2>
                      <Badge tone="accent">{level.subtitle}</Badge>
                      {!hasContent && (
                        <Badge>
                          <Lock className="h-3 w-3" /> En preparación
                        </Badge>
                      )}
                    </div>
                    <p className="mt-1 max-w-2xl text-sm text-ink-soft">{level.description}</p>
                  </div>
                </div>
                <p className="text-xs text-ink-faint">≈ {level.estimatedHours} h</p>
              </div>

              <details className="mt-3 group">
                <summary className="cursor-pointer text-xs font-medium text-accent hover:underline">
                  Objetivos del nivel
                </summary>
                <ul className="mt-2 grid gap-1 text-sm text-ink-soft sm:grid-cols-2">
                  {level.objectives.map((o) => <li key={o}>· {o}</li>)}
                </ul>
              </details>

              {hasContent && (
                <>
                  <div className="mt-4 flex items-center gap-3">
                    <ProgressBar value={done} max={levelLessons.length} className="flex-1" label={`Progreso de ${level.title}`} />
                    <span className="text-xs text-ink-faint">{done}/{levelLessons.length} lecciones</span>
                  </div>
                  <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                    {units.sort((a, b) => a.order - b.order).map((unit) => {
                      const ul = LESSONS.filter((l) => l.unitId === unit.id);
                      const ud = ul.filter((l) => lessons[l.id]?.completed).length;
                      return (
                        <Link
                          key={unit.id}
                          href={`/app/unidad/${unit.id}`}
                          className="rounded-xl border border-line bg-sunken/40 p-4 transition-colors hover:border-accent"
                        >
                          <p className="text-xs text-ink-faint">Unidad {unit.order}</p>
                          <p className="mt-0.5 font-medium">{unit.title}</p>
                          <p className="text-xs text-ink-faint">{unit.subtitle}</p>
                          <div className="mt-3 flex items-center gap-2">
                            <ProgressBar value={ud} max={ul.length} className="flex-1" />
                            <span className="text-[10px] text-ink-faint">{ud}/{ul.length}</span>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </>
              )}
            </Card>
          );
        })}
      </div>
    </div>
  );
}
