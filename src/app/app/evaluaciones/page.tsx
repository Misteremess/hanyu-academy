"use client";

import { useMounted } from "@/lib/use-mounted";
import Link from "next/link";
import { Clock, PenTool, TrendingUp } from "lucide-react";
import { ASSESSMENTS } from "@/data/assessments";
import { useProgress } from "@/stores/progress";
import { Badge, HskBadge, SectionHeader, StatCard } from "@/components/ui";

const KIND_LABELS: Record<string, string> = {
  quick: "Test rápido",
  unit: "Evaluación de unidad",
  monthly: "Evaluación mensual",
  "hsk-mock": "Simulacro HSK",
  vocabulary: "Vocabulario",
  grammar: "Gramática",
  listening: "Listening",
};

export default function EvaluacionesPage() {
  const attempts = useProgress((s) => s.attempts);
  const mounted = useMounted();
  if (!mounted) return null;

  const passed = attempts.filter((a) => a.score >= 60).length;
  const avg = attempts.length > 0 ? Math.round(attempts.reduce((s, a) => s + a.score, 0) / attempts.length) : null;

  return (
    <div className="animate-fade-up">
      <SectionHeader seal="考" title="Evaluaciones" subtitle="Mide tu progreso con pruebas alineadas al formato HSK." />

      <div className="mb-6 grid grid-cols-2 gap-4 lg:grid-cols-3">
        <StatCard label="Intentos" value={attempts.length} icon={<PenTool className="h-4 w-4" />} />
        <StatCard label="Aprobadas" value={passed} icon={<TrendingUp className="h-4 w-4" />} />
        <StatCard label="Nota media" value={avg !== null ? `${avg}%` : "—"} />
      </div>

      <div className="grid gap-3 md:grid-cols-2">
        {ASSESSMENTS.map((a) => {
          const myAttempts = attempts.filter((x) => x.assessmentId === a.id);
          const best = myAttempts.reduce((m, x) => Math.max(m, x.score), 0);
          return (
            <Link key={a.id} href={`/app/evaluaciones/${a.id}`} className="rounded-xl border border-line bg-raised p-5 transition-colors hover:border-accent">
              <div className="flex items-start justify-between gap-2">
                <h2 className="font-display font-semibold">{a.title}</h2>
                <HskBadge hsk={a.hsk} />
              </div>
              <p className="mt-1 text-sm text-ink-soft">{a.description}</p>
              <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
                <Badge>{KIND_LABELS[a.kind]}</Badge>
                <Badge><Clock className="h-3 w-3" /> {a.durationMin} min</Badge>
                <Badge>{a.exercises.length} preguntas</Badge>
                {myAttempts.length > 0 && (
                  <Badge tone={best >= a.passScore ? "success" : "warn"}>Mejor: {best}%</Badge>
                )}
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
