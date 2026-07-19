"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useClientSnapshot, useMounted } from "@/lib/use-mounted";
import {
  ArrowRight,
  Award,
  BookOpen,
  Brain,
  ClipboardList,
  Eye,
  EyeOff,
  Flame,
  Play,
  Target,
  Type,
} from "lucide-react";
import { useAuth } from "@/lib/auth-context";
import { useProgress } from "@/stores/progress";
import { useSettings } from "@/stores/settings";
import { dueCards, lastDays, learnedCount, nextLesson, todayLog, xpForNextLevel } from "@/lib/derived";
import { unitById } from "@/data/curriculum";
import { ACHIEVEMENTS } from "@/data/achievements";
import { GENERAL_LEVEL_LABELS, SKILL_LABELS, type Skill } from "@/types";
import { Badge, Button, Card, EmptyState, ProgressBar, StatCard } from "@/components/ui";
import { cn, formatMinutes } from "@/lib/utils";

const WIDGETS = [
  { id: "weekly", label: "Actividad semanal" },
  { id: "skills", label: "Tiempo por habilidad" },
  { id: "tasks", label: "Tareas" },
  { id: "achievements", label: "Logros recientes" },
];

export default function DashboardPage() {
  const { user } = useAuth();
  const progress = useProgress();
  const settings = useSettings();
  const [customize, setCustomize] = useState(false);
  const mounted = useMounted();
  const hour = useClientSnapshot(() => new Date().getHours(), 12);

  useEffect(() => {
    const t = setTimeout(() => progress.unlockAchievements(), 0);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const lesson = useMemo(() => nextLesson(progress.lessons), [progress.lessons]);
  const due = useMemo(() => dueCards(progress.srs), [progress.srs]);
  const today = todayLog(progress.sessions);
  const week = useMemo(() => lastDays(progress.sessions, 7), [progress.sessions]);
  const level = progress.levelFromXp();
  const nextLevelXp = xpForNextLevel(level);
  const wordsLearned = learnedCount(progress.srs, "word");
  const charsLearned = learnedCount(progress.srs, "character");
  const pendingTasks = progress.tasks.filter((t) => t.status !== "done");
  const recentAchievements = Object.entries(progress.achievements)
    .sort((a, b) => b[1].localeCompare(a[1]))
    .slice(0, 4)
    .map(([id]) => ACHIEVEMENTS.find((a) => a.id === id))
    .filter(Boolean);

  if (!mounted) return null;

  const greeting = hour < 6 ? "Buenas noches" : hour < 13 ? "Buenos días" : hour < 21 ? "Buenas tardes" : "Buenas noches";
  const firstName = user?.displayName?.split(" ")[0] ?? "estudiante";
  const goalPct = Math.min(100, ((today?.minutes ?? 0) / settings.dailyGoalMin) * 100);
  const hsk = progress.placement?.estimatedHsk ?? 1;

  const skillMinutes: [Skill, number][] = Object.entries(
    Object.values(progress.sessions).reduce<Partial<Record<Skill, number>>>((acc, log) => {
      for (const [skill, min] of Object.entries(log.skills)) {
        acc[skill as Skill] = (acc[skill as Skill] ?? 0) + (min ?? 0);
      }
      return acc;
    }, {})
  ).sort((a, b) => b[1] - a[1]) as [Skill, number][];

  const hidden = (id: string) => settings.hiddenWidgets.includes(id);

  return (
    <div className="space-y-6 animate-fade-up">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm text-ink-faint">
            {greeting}, <span className="font-medium text-ink-soft">{firstName}</span> ·{" "}
            <span className="hanzi" lang="zh-CN">加油！</span>
          </p>
          <h1 className="font-display mt-1 text-2xl font-bold">Tu academia</h1>
          <div className="mt-2 flex flex-wrap items-center gap-2">
            <Badge tone="accent">HSK {hsk === 7 ? "7-9" : hsk}</Badge>
            {progress.placement && <Badge>{GENERAL_LEVEL_LABELS[progress.placement.generalLevel]}</Badge>}
            <Badge tone="gold">Nivel {level}</Badge>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="ghost" size="sm" onClick={() => setCustomize(!customize)}>
            {customize ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
            {customize ? "Hecho" : "Personalizar"}
          </Button>
          {lesson && (
            <Link href={`/app/leccion/${lesson.id}`}>
              <Button>
                <Play className="h-4 w-4" /> Continuar estudiando
              </Button>
            </Link>
          )}
        </div>
      </div>

      {customize && (
        <Card className="p-4">
          <p className="text-sm font-medium">Widgets visibles</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {WIDGETS.map((w) => (
              <button
                key={w.id}
                onClick={() => settings.toggleWidget(w.id)}
                className={cn(
                  "rounded-full border px-3 py-1 text-xs font-medium cursor-pointer transition-colors",
                  hidden(w.id) ? "border-line text-ink-faint" : "border-accent bg-accent-soft text-accent"
                )}
              >
                {w.label}
              </button>
            ))}
          </div>
        </Card>
      )}

      {/* Stats row */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard label="Racha" value={`${progress.streak} días`} sub={`Mejor: ${progress.bestStreak}`} icon={<Flame className="h-4 w-4" />} />
        <StatCard
          label="Hoy"
          value={formatMinutes(today?.minutes ?? 0)}
          sub={`Objetivo: ${formatMinutes(settings.dailyGoalMin)}`}
          icon={<Target className="h-4 w-4" />}
        />
        <StatCard label="Palabras" value={wordsLearned} sub="aprendidas" icon={<BookOpen className="h-4 w-4" />} />
        <StatCard label="Caracteres" value={charsLearned} sub="aprendidos" icon={<Type className="h-4 w-4" />} />
      </div>

      {/* Daily goal + XP */}
      <div className="grid gap-4 md:grid-cols-2">
        <Card className="p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium">Objetivo diario</p>
            <p className="text-xs text-ink-faint">
              {today?.minutes ?? 0} / {settings.dailyGoalMin} min
            </p>
          </div>
          <ProgressBar className="mt-3" value={goalPct} label="Progreso del objetivo diario" />
          <p className="mt-2 text-xs text-ink-faint">
            {goalPct >= 100 ? "Objetivo cumplido. 干得好 — buen trabajo." : "Cada minuto cuenta para tu racha."}
          </p>
        </Card>
        <Card className="p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium">XP académico</p>
            <p className="text-xs text-ink-faint">
              {progress.xp} / {nextLevelXp} XP
            </p>
          </div>
          <ProgressBar className="mt-3" value={progress.xp} max={nextLevelXp} label="Progreso hacia el siguiente nivel" />
          <p className="mt-2 text-xs text-ink-faint">Nivel {level} → {level + 1}</p>
        </Card>
      </div>

      {/* Continue + reviews */}
      <div className="grid gap-4 md:grid-cols-2">
        <Card className="p-5">
          <p className="text-xs font-medium uppercase tracking-wide text-ink-faint">Próxima clase</p>
          {lesson ? (
            <>
              <h2 className="font-display mt-2 text-lg font-semibold">{lesson.title}</h2>
              <p className="text-sm text-ink-faint">
                {unitById(lesson.unitId)?.title} · {lesson.durationMin} min · +{lesson.xp} XP
              </p>
              <Link href={`/app/leccion/${lesson.id}`} className="mt-4 inline-block">
                <Button size="sm">
                  {progress.lessons[lesson.id] ? "Continuar lección" : "Empezar lección"} <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </>
          ) : (
            <p className="mt-2 text-sm text-ink-soft">Has completado todas las lecciones disponibles. 太棒了！</p>
          )}
        </Card>
        <Card className="p-5">
          <p className="text-xs font-medium uppercase tracking-wide text-ink-faint">Repasos pendientes</p>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="font-display text-3xl font-bold">{due.length}</span>
            <span className="text-sm text-ink-faint">elementos por repasar</span>
          </div>
          <Link href="/app/repasar" className="mt-4 inline-block">
            <Button size="sm" variant={due.length > 0 ? "primary" : "outline"}>
              <Brain className="h-4 w-4" /> {due.length > 0 ? "Repasar ahora" : "Ir a repasos"}
            </Button>
          </Link>
        </Card>
      </div>

      {/* Weekly activity */}
      {!hidden("weekly") && (
        <Card className="p-5">
          <p className="text-sm font-medium">Actividad de los últimos 7 días</p>
          <div className="mt-4 flex h-28 items-end gap-2" role="img" aria-label="Gráfico de minutos estudiados por día esta semana">
            {week.map((d) => {
              const max = Math.max(...week.map((x) => x.minutes), settings.dailyGoalMin);
              const h = d.minutes > 0 ? Math.max(8, (d.minutes / max) * 100) : 4;
              const dayName = new Date(d.date + "T12:00:00").toLocaleDateString("es", { weekday: "short" });
              return (
                <div key={d.date} className="flex flex-1 flex-col items-center gap-1.5">
                  <span className="text-[10px] text-ink-faint">{d.minutes > 0 ? `${d.minutes}m` : ""}</span>
                  <div
                    className={cn("w-full max-w-10 rounded-t", d.minutes > 0 ? "bg-accent" : "bg-sunken")}
                    style={{ height: `${h}%` }}
                  />
                  <span className="text-[10px] uppercase text-ink-faint">{dayName}</span>
                </div>
              );
            })}
          </div>
        </Card>
      )}

      <div className="grid gap-4 md:grid-cols-2">
        {/* Skill distribution */}
        {!hidden("skills") && (
          <Card className="p-5">
            <p className="text-sm font-medium">Tiempo por habilidad</p>
            {skillMinutes.length === 0 ? (
              <p className="mt-3 text-sm text-ink-faint">Cuando empieces a estudiar verás aquí tu distribución de tiempo.</p>
            ) : (
              <div className="mt-3 space-y-2.5">
                {skillMinutes.slice(0, 6).map(([skill, min]) => (
                  <div key={skill}>
                    <div className="flex justify-between text-xs">
                      <span className="text-ink-soft">{SKILL_LABELS[skill]}</span>
                      <span className="text-ink-faint">{formatMinutes(min)}</span>
                    </div>
                    <ProgressBar className="mt-1" value={min} max={skillMinutes[0][1]} />
                  </div>
                ))}
              </div>
            )}
          </Card>
        )}

        {/* Tasks */}
        {!hidden("tasks") && (
          <Card className="p-5">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium">Tareas pendientes</p>
              <Link href="/app/tareas" className="text-xs font-medium text-accent hover:underline">
                Ver todas
              </Link>
            </div>
            {pendingTasks.length === 0 ? (
              <EmptyState
                icon={<ClipboardList className="h-8 w-8" />}
                title="Sin tareas pendientes"
                description="Crea tareas o genera un plan desde el planificador."
              />
            ) : (
              <ul className="mt-3 space-y-2">
                {pendingTasks.slice(0, 4).map((t) => (
                  <li key={t.id} className="flex items-center justify-between rounded-lg border border-line px-3 py-2">
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium">{t.title}</p>
                      <p className="text-xs text-ink-faint">
                        {new Date(t.dueDate + "T12:00:00").toLocaleDateString("es", { day: "numeric", month: "short" })} · {t.estimatedMin} min
                      </p>
                    </div>
                    <Badge tone={t.priority === "high" ? "danger" : t.priority === "medium" ? "warn" : "neutral"}>
                      {t.priority === "high" ? "Alta" : t.priority === "medium" ? "Media" : "Baja"}
                    </Badge>
                  </li>
                ))}
              </ul>
            )}
          </Card>
        )}
      </div>

      {/* Achievements */}
      {!hidden("achievements") && recentAchievements.length > 0 && (
        <Card className="p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium">Logros recientes</p>
            <Link href="/app/logros" className="text-xs font-medium text-accent hover:underline">
              Ver todos
            </Link>
          </div>
          <div className="mt-3 flex flex-wrap gap-3">
            {recentAchievements.map((a) => (
              <div key={a!.id} className="flex items-center gap-2.5 rounded-lg border border-line px-3 py-2">
                <span className="seal-mark h-8 w-8 text-sm">{a!.seal}</span>
                <div>
                  <p className="text-sm font-medium">{a!.title}</p>
                  <p className="text-xs text-ink-faint">+{a!.xp} XP</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* Recommendation */}
      <Card className="flex flex-wrap items-center justify-between gap-4 p-5">
        <div className="flex items-center gap-3">
          <Award className="h-5 w-5 shrink-0 text-gold" />
          <div>
            <p className="text-sm font-medium">Recomendación del día</p>
            <p className="text-sm text-ink-soft">
              {due.length > 5
                ? `Tienes ${due.length} repasos acumulados: dedícales 10 minutos antes de la lección nueva.`
                : progress.placement?.weaknesses?.[0]
                  ? `Refuerza tu punto débil: ${SKILL_LABELS[progress.placement.weaknesses[0]]}.`
                  : "Un minijuego de tonos es la mejor forma de calentar el oído antes de estudiar."}
            </p>
          </div>
        </div>
        <Link href={due.length > 5 ? "/app/repasar" : "/app/minijuegos"}>
          <Button size="sm" variant="outline">
            Ir ahora <ArrowRight className="h-4 w-4" />
          </Button>
        </Link>
      </Card>
    </div>
  );
}
