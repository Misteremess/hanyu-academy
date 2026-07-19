"use client";

import { useMounted } from "@/lib/use-mounted";
import { useEffect } from "react";
import { ACHIEVEMENTS } from "@/data/achievements";
import { useProgress } from "@/stores/progress";
import { cn } from "@/lib/utils";
import { Badge, SectionHeader, StatCard } from "@/components/ui";

const CATEGORY_LABELS: Record<string, string> = {
  inicio: "Primeros pasos",
  constancia: "Constancia",
  vocabulario: "Vocabulario",
  caracteres: "Caracteres",
  hsk: "Evaluaciones y HSK",
  habilidad: "Habilidad",
  dedicacion: "Dedicación",
};

export default function LogrosPage() {
  const progress = useProgress();
  const mounted = useMounted();
  useEffect(() => {
    progress.unlockAchievements();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  if (!mounted) return null;

  const unlocked = Object.keys(progress.achievements).length;
  const categories = [...new Set(ACHIEVEMENTS.map((a) => a.category))];

  return (
    <div className="animate-fade-up">
      <SectionHeader
        seal="章"
        title="Logros"
        subtitle="Sellos que marcan tu camino: cada uno otorga XP académico."
      />

      <div className="mb-6 grid grid-cols-2 gap-4 lg:grid-cols-3">
        <StatCard label="Desbloqueados" value={`${unlocked} / ${ACHIEVEMENTS.length}`} />
        <StatCard label="XP por logros" value={ACHIEVEMENTS.filter((a) => progress.achievements[a.id]).reduce((s, a) => s + a.xp, 0)} />
        <StatCard label="Racha actual" value={`${progress.streak} días`} />
      </div>

      {categories.map((cat) => (
        <section key={cat} className="mb-8">
          <h2 className="font-display mb-3 text-lg font-semibold">{CATEGORY_LABELS[cat]}</h2>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {ACHIEVEMENTS.filter((a) => a.category === cat).map((a) => {
              const unlockedAt = progress.achievements[a.id];
              return (
                <div
                  key={a.id}
                  className={cn(
                    "flex items-center gap-3.5 rounded-xl border p-4",
                    unlockedAt ? "border-line bg-raised" : "border-line bg-sunken/40 opacity-55"
                  )}
                >
                  <span className={cn("seal-mark h-12 w-12 shrink-0 text-xl", !unlockedAt && "grayscale")}>{a.seal}</span>
                  <div className="min-w-0">
                    <p className="font-medium">{a.title}</p>
                    <p className="text-xs text-ink-faint">{a.description}</p>
                    {unlockedAt ? (
                      <p className="mt-1 text-[11px] text-jade">
                        Conseguido el {new Date(unlockedAt).toLocaleDateString("es")} · +{a.xp} XP
                      </p>
                    ) : (
                      <Badge className="mt-1">+{a.xp} XP</Badge>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}
