"use client";

import { useMounted } from "@/lib/use-mounted";
import { useMemo, useState } from "react";
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { BookOpen, Clock, Flame, GraduationCap, Type } from "lucide-react";
import { useProgress } from "@/stores/progress";
import { lastDays, learnedCount, totalMinutes } from "@/lib/derived";
import { formatMinutes, todayISO } from "@/lib/utils";
import { LESSONS } from "@/data/curriculum";
import { GRAMMAR_POINTS } from "@/data/grammar";
import { SKILL_LABELS, type Skill } from "@/types";
import { Card, EmptyState, ProgressBar, SectionHeader, StatCard, Tabs } from "@/components/ui";

const RANGES = [
  { id: "7", label: "Semana" },
  { id: "30", label: "Mes" },
  { id: "90", label: "Trimestre" },
  { id: "365", label: "Año" },
];

export default function ProgresoPage() {
  const progress = useProgress();
  const [range, setRange] = useState("7");
  const mounted = useMounted();

  const days = useMemo(() => lastDays(progress.sessions, Number(range)), [progress.sessions, range]);
  const chartData = useMemo(
    () =>
      days.map((d) => ({
        name: new Date(d.date + "T12:00:00").toLocaleDateString("es", Number(range) <= 7 ? { weekday: "short" } : { day: "numeric", month: "short" }),
        minutos: d.minutes,
        xp: d.xp,
      })),
    [days, range]
  );

  if (!mounted) return null;

  const total = totalMinutes(progress.sessions);
  const daysStudied = Object.values(progress.sessions).filter((l) => l.minutes > 0).length;
  const words = learnedCount(progress.srs, "word");
  const chars = learnedCount(progress.srs, "character");
  const grammar = Object.values(progress.srs).filter((c) => c.kind === "grammar" && c.mastery >= 60).length;
  const lessonsDone = Object.values(progress.lessons).filter((l) => l.completed).length;
  const cards = Object.values(progress.srs);
  const retention = cards.length > 0 ? Math.round(cards.reduce((a, c) => a + c.mastery, 0) / cards.length) : null;
  const hasData = total > 0 || lessonsDone > 0 || cards.length > 0;

  const skillMinutes = Object.values(progress.sessions).reduce<Partial<Record<Skill, number>>>((acc, log) => {
    for (const [skill, min] of Object.entries(log.skills)) acc[skill as Skill] = (acc[skill as Skill] ?? 0) + (min ?? 0);
    return acc;
  }, {});
  const skillEntries = (Object.entries(skillMinutes) as [Skill, number][]).sort((a, b) => b[1] - a[1]);

  // Projection: average pace over the last 14 days → estimated date to finish HSK1 lessons.
  const last14 = lastDays(progress.sessions, 14);
  const avgPerDay = last14.reduce((a, d) => a + d.minutes, 0) / 14;
  const remainingLessons = LESSONS.length - lessonsDone;
  const remainingMinutes = LESSONS.filter((l) => !progress.lessons[l.id]?.completed).reduce((a, l) => a + l.durationMin, 0);
  const projectionDays = avgPerDay > 0 ? Math.ceil(remainingMinutes / avgPerDay) : null;

  return (
    <div className="animate-fade-up">
      <SectionHeader seal="进" title="Progreso" subtitle="Tu expediente académico: tiempo, retención y evolución." />

      {!hasData ? (
        <EmptyState
          icon={<GraduationCap className="h-10 w-10" />}
          title="Todavía no hay datos"
          description="Cuando completes lecciones y repasos, aquí verás tus estadísticas reales. No mostramos datos inventados."
        />
      ) : (
        <>
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            <StatCard label="Tiempo total" value={formatMinutes(total)} icon={<Clock className="h-4 w-4" />} />
            <StatCard label="Días estudiados" value={daysStudied} sub={`racha: ${progress.streak} · mejor: ${progress.bestStreak}`} icon={<Flame className="h-4 w-4" />} />
            <StatCard label="Lecciones" value={`${lessonsDone}/${LESSONS.length}`} icon={<GraduationCap className="h-4 w-4" />} />
            <StatCard label="Retención" value={retention !== null ? `${retention}%` : "—"} sub="dominio medio SRS" />
          </div>

          <div className="mt-4 grid grid-cols-2 gap-4 lg:grid-cols-4">
            <StatCard label="Palabras" value={words} icon={<BookOpen className="h-4 w-4" />} />
            <StatCard label="Caracteres" value={chars} icon={<Type className="h-4 w-4" />} />
            <StatCard label="Gramática dominada" value={`${grammar}/${GRAMMAR_POINTS.length}`} />
            <StatCard label="XP total" value={progress.xp} sub={`nivel ${progress.levelFromXp()}`} />
          </div>

          <Card className="mt-6 p-5">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-display font-semibold">Minutos de estudio</h2>
              <Tabs tabs={RANGES} active={range} onChange={setRange} className="border-0" />
            </div>
            <div className="h-56">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData} margin={{ top: 4, right: 4, bottom: 0, left: -20 }}>
                  <defs>
                    <linearGradient id="fillMin" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="var(--accent)" stopOpacity={0.35} />
                      <stop offset="100%" stopColor="var(--accent)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid stroke="var(--grid-line)" strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="name" tick={{ fill: "var(--ink-faint)", fontSize: 11 }} tickLine={false} axisLine={false} interval="preserveStartEnd" />
                  <YAxis tick={{ fill: "var(--ink-faint)", fontSize: 11 }} tickLine={false} axisLine={false} allowDecimals={false} />
                  <Tooltip
                    contentStyle={{ background: "var(--bg-raised)", border: "1px solid var(--line)", borderRadius: 8, fontSize: 12, color: "var(--ink)" }}
                    formatter={(v) => [`${v} min`, "Estudio"]}
                  />
                  <Area type="monotone" dataKey="minutos" stroke="var(--accent)" strokeWidth={2} fill="url(#fillMin)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </Card>

          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <Card className="p-5">
              <h2 className="font-display font-semibold">Tiempo por habilidad</h2>
              {skillEntries.length === 0 ? (
                <p className="mt-3 text-sm text-ink-faint">Sin datos aún.</p>
              ) : (
                <div className="mt-4 space-y-3">
                  {skillEntries.map(([skill, min]) => (
                    <div key={skill}>
                      <div className="flex justify-between text-xs">
                        <span className="text-ink-soft">{SKILL_LABELS[skill]}</span>
                        <span className="text-ink-faint">{formatMinutes(min)}</span>
                      </div>
                      <ProgressBar value={min} max={skillEntries[0][1]} className="mt-1" />
                    </div>
                  ))}
                </div>
              )}
            </Card>

            <Card className="p-5">
              <h2 className="font-display font-semibold">Proyección</h2>
              {projectionDays !== null && remainingLessons > 0 ? (
                <div className="mt-3 space-y-2 text-sm text-ink-soft">
                  <p>
                    A tu ritmo actual (~{Math.round(avgPerDay)} min/día), completarás las {remainingLessons} lecciones
                    restantes del nivel en unos <strong className="text-ink">{projectionDays} días</strong>.
                  </p>
                  <p className="text-xs text-ink-faint">
                    Fecha estimada:{" "}
                    {new Date(new Date(todayISO() + "T12:00:00").getTime() + projectionDays * 86400000).toLocaleDateString("es", { day: "numeric", month: "long", year: "numeric" })}.
                    Estimación orientativa basada en tus últimos 14 días.
                  </p>
                </div>
              ) : remainingLessons === 0 ? (
                <p className="mt-3 text-sm text-ink-soft">Nivel completado. Enhorabuena.</p>
              ) : (
                <p className="mt-3 text-sm text-ink-faint">
                  Estudia unos días seguidos y calcularemos tu fecha estimada para completar el nivel.
                </p>
              )}
            </Card>
          </div>

          {progress.difficultItemIds.length > 0 && (
            <Card className="mt-4 p-5">
              <h2 className="font-display font-semibold">Contenido marcado como difícil</h2>
              <p className="mt-2 text-sm text-ink-soft">
                Tienes {progress.difficultItemIds.length} elementos marcados. Dedícales una sesión extra de repaso esta semana.
              </p>
            </Card>
          )}
        </>
      )}
    </div>
  );
}
