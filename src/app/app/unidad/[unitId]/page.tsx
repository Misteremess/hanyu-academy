"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowLeft, CheckCircle2, Circle, Clock, Play } from "lucide-react";
import { lessonsOfUnit, levelById, unitById } from "@/data/curriculum";
import { useProgress } from "@/stores/progress";
import { SKILL_LABELS } from "@/types";
import { Badge, Button, Card, EmptyState, SectionHeader } from "@/components/ui";

export default function UnidadPage() {
  const { unitId } = useParams<{ unitId: string }>();
  const unit = unitById(unitId);
  const lessons = useProgress((s) => s.lessons);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  if (!unit) {
    return (
      <EmptyState
        title="Unidad no encontrada"
        action={<Link href="/app/programa"><Button>Volver al programa</Button></Link>}
      />
    );
  }

  const level = levelById(unit.levelId);
  const unitLessons = lessonsOfUnit(unit.id);
  const next = unitLessons.find((l) => !lessons[l.id]?.completed);

  return (
    <div className="animate-fade-up">
      <Link href="/app/programa" className="mb-4 inline-flex items-center gap-1.5 text-sm text-ink-faint hover:text-ink">
        <ArrowLeft className="h-4 w-4" /> {level?.title}
      </Link>
      <SectionHeader
        seal={String(unit.order)}
        title={unit.title}
        subtitle={unit.description}
        action={
          next && (
            <Link href={`/app/leccion/${next.id}`}>
              <Button><Play className="h-4 w-4" /> {lessons[next.id] ? "Continuar" : "Empezar"}</Button>
            </Link>
          )
        }
      />
      <div className="mb-4 flex flex-wrap gap-2">
        {unit.skills.map((s) => <Badge key={s}>{SKILL_LABELS[s]}</Badge>)}
      </div>

      <div className="space-y-3">
        {unitLessons.map((lesson) => {
          const state = lessons[lesson.id];
          const completed = state?.completed;
          const inProgress = state && !completed;
          return (
            <Link key={lesson.id} href={`/app/leccion/${lesson.id}`}>
              <Card className="mb-3 flex items-center gap-4 p-4 transition-colors hover:border-accent">
                {completed ? (
                  <CheckCircle2 className="h-6 w-6 shrink-0 text-success" aria-label="Completada" />
                ) : (
                  <Circle className="h-6 w-6 shrink-0 text-ink-faint" aria-label="Pendiente" />
                )}
                <div className="min-w-0 flex-1">
                  <p className="font-medium">{lesson.order}. {lesson.title}</p>
                  <p className="text-sm text-ink-faint">{lesson.subtitle}</p>
                </div>
                <div className="flex shrink-0 items-center gap-3 text-xs text-ink-faint">
                  {inProgress && <Badge tone="warn">En curso</Badge>}
                  <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> {lesson.durationMin} min</span>
                  <span>+{lesson.xp} XP</span>
                </div>
              </Card>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
