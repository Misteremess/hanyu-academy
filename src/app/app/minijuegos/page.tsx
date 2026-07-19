"use client";

import { useMounted } from "@/lib/use-mounted";
import Link from "next/link";
import { useMemo } from "react";
import { Lock, Trophy } from "lucide-react";
import { GAMES } from "@/data/games";
import { useProgress } from "@/stores/progress";
import { Badge, SectionHeader, StatCard } from "@/components/ui";
import { cn } from "@/lib/utils";

export default function MinijuegosPage() {
  const gameResults = useProgress((s) => s.gameResults);
  const mounted = useMounted();

  const bestScores = useMemo(() => {
    const best: Record<string, number> = {};
    for (const r of gameResults) best[r.gameId] = Math.max(best[r.gameId] ?? 0, r.score);
    return best;
  }, [gameResults]);

  if (!mounted) return null;

  return (
    <div className="animate-fade-up">
      <SectionHeader
        seal="戏"
        title="Minijuegos"
        subtitle="Entrenamiento rápido y serio: cada partida alimenta tu progreso real."
      />

      <div className="mb-6 grid grid-cols-2 gap-4 lg:grid-cols-3">
        <StatCard label="Partidas jugadas" value={gameResults.length} icon={<Trophy className="h-4 w-4" />} />
        <StatCard
          label="Precisión media"
          value={
            gameResults.length > 0
              ? `${Math.round(gameResults.reduce((a, r) => a + r.accuracy, 0) / gameResults.length)}%`
              : "—"
          }
        />
        <StatCard label="Juegos disponibles" value={GAMES.filter((g) => g.available).length} sub={`de ${GAMES.length} totales`} />
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {GAMES.map((g) => {
          const inner = (
            <div
              className={cn(
                "h-full rounded-xl border bg-raised p-5 transition-colors",
                g.available ? "border-line hover:border-accent" : "border-line opacity-60"
              )}
            >
              <div className="flex items-start justify-between">
                <span className="seal-mark h-11 w-11 text-lg">{g.hanzi}</span>
                {g.available ? (
                  bestScores[g.id] !== undefined && <Badge tone="gold">Récord: {bestScores[g.id]}</Badge>
                ) : (
                  <Badge><Lock className="h-3 w-3" /> Próximamente</Badge>
                )}
              </div>
              <h2 className="font-display mt-3 font-semibold">{g.title}</h2>
              <p className="mt-1 text-sm text-ink-soft">{g.description}</p>
              <p className="mt-2 text-xs text-ink-faint">{g.skill}</p>
            </div>
          );
          return g.available ? (
            <Link key={g.id} href={`/app/minijuegos/${g.id}`}>{inner}</Link>
          ) : (
            <div key={g.id} aria-disabled>{inner}</div>
          );
        })}
      </div>
    </div>
  );
}
