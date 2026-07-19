"use client";

import { useMounted } from "@/lib/use-mounted";
import Link from "next/link";
import { Award, Calendar, Clock, Flame, Settings } from "lucide-react";
import { useAuth } from "@/lib/auth-context";
import { useProgress } from "@/stores/progress";
import { useSettings } from "@/stores/settings";
import { learnedCount, totalMinutes } from "@/lib/derived";
import { ACHIEVEMENTS } from "@/data/achievements";
import { GENERAL_LEVEL_LABELS } from "@/types";
import { Badge, Button, Card, SectionHeader, StatCard } from "@/components/ui";

export default function PerfilPage() {
  const { user } = useAuth();
  const progress = useProgress();
  const publicProfile = useSettings((s) => s.publicProfile);
  const mounted = useMounted();
  if (!mounted || !user) return null;

  const total = totalMinutes(progress.sessions);
  const hsk = progress.placement?.estimatedHsk ?? 1;
  const unlockedAchievements = ACHIEVEMENTS.filter((a) => progress.achievements[a.id]);
  const initials = user.displayName
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <div className="animate-fade-up">
      <SectionHeader
        title="Perfil"
        subtitle="Tu expediente de estudiante"
        action={
          <Link href="/app/ajustes">
            <Button variant="outline" size="sm"><Settings className="h-4 w-4" /> Editar en Ajustes</Button>
          </Link>
        }
      />

      <Card className="paper-texture p-6">
        <div className="flex flex-wrap items-center gap-5">
          <span className="flex h-20 w-20 items-center justify-center rounded-full bg-accent text-2xl font-bold text-accent-ink" aria-hidden>
            {initials}
          </span>
          <div className="min-w-0 flex-1">
            <h2 className="font-display text-2xl font-bold">{user.displayName}</h2>
            <p className="text-sm text-ink-faint">{user.email}</p>
            <div className="mt-2 flex flex-wrap gap-2">
              <Badge tone="accent">HSK {hsk === 7 ? "7-9" : hsk}</Badge>
              {progress.placement && <Badge>{GENERAL_LEVEL_LABELS[progress.placement.generalLevel]}</Badge>}
              <Badge tone="gold">Nivel {progress.levelFromXp()} · {progress.xp} XP</Badge>
              <Badge>{publicProfile ? "Perfil público" : "Perfil privado"}</Badge>
            </div>
          </div>
        </div>
        {progress.startedAt && (
          <p className="mt-4 flex items-center gap-1.5 text-xs text-ink-faint">
            <Calendar className="h-3.5 w-3.5" /> Estudiando desde el{" "}
            {new Date(progress.startedAt).toLocaleDateString("es", { day: "numeric", month: "long", year: "numeric" })}
          </p>
        )}
      </Card>

      <div className="mt-4 grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard label="Horas de estudio" value={Math.floor(total / 60)} sub={`${total % 60} min sueltos`} icon={<Clock className="h-4 w-4" />} />
        <StatCard label="Racha" value={`${progress.streak} días`} sub={`mejor: ${progress.bestStreak}`} icon={<Flame className="h-4 w-4" />} />
        <StatCard label="Palabras" value={learnedCount(progress.srs, "word")} />
        <StatCard label="Logros" value={`${unlockedAchievements.length}/${ACHIEVEMENTS.length}`} icon={<Award className="h-4 w-4" />} />
      </div>

      {unlockedAchievements.length > 0 && (
        <Card className="mt-4 p-5">
          <div className="flex items-center justify-between">
            <h2 className="font-display font-semibold">Vitrina de sellos</h2>
            <Link href="/app/logros" className="text-xs font-medium text-accent hover:underline">Ver todos</Link>
          </div>
          <div className="mt-4 flex flex-wrap gap-3">
            {unlockedAchievements.slice(0, 12).map((a) => (
              <span key={a.id} className="seal-mark h-12 w-12 text-xl" title={a.title}>{a.seal}</span>
            ))}
          </div>
        </Card>
      )}

      {progress.placement && (
        <Card className="mt-4 p-5">
          <h2 className="font-display font-semibold">Última evaluación de nivel</h2>
          <p className="mt-2 text-sm text-ink-soft">
            Realizada el {new Date(progress.placement.takenAt).toLocaleDateString("es")} ·{" "}
            {progress.placement.correctCount}/{progress.placement.answeredCount} correctas · confianza{" "}
            {progress.placement.confidence === "high" ? "alta" : progress.placement.confidence === "medium" ? "media" : "baja"}
          </p>
          <Link href="/app/prueba-nivel" className="mt-3 inline-block">
            <Button variant="outline" size="sm">Repetir prueba de nivel</Button>
          </Link>
        </Card>
      )}
    </div>
  );
}
