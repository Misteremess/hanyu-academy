"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { Search } from "lucide-react";
import { GRAMMAR_POINTS } from "@/data/grammar";
import { useProgress } from "@/stores/progress";
import { masteryLabel } from "@/lib/srs";
import { Badge, EmptyState, HskBadge, SectionHeader, Select } from "@/components/ui";

export default function GramaticaPage() {
  const srs = useProgress((s) => s.srs);
  const [query, setQuery] = useState("");
  const [hsk, setHsk] = useState("all");
  const [difficulty, setDifficulty] = useState("all");
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return GRAMMAR_POINTS.filter((g) => {
      if (hsk !== "all" && String(g.hsk) !== hsk) return false;
      if (difficulty !== "all" && String(g.difficulty) !== difficulty) return false;
      if (q && !(g.title.toLowerCase().includes(q) || g.pattern.toLowerCase().includes(q) || g.simpleExplanation.toLowerCase().includes(q)))
        return false;
      return true;
    });
  }, [query, hsk, difficulty]);

  if (!mounted) return null;

  return (
    <div className="animate-fade-up">
      <SectionHeader
        seal="法"
        title="Gramática"
        subtitle={`${GRAMMAR_POINTS.length} puntos gramaticales explicados a fondo`}
      />

      <div className="mb-5 flex flex-wrap items-end gap-3">
        <div className="relative min-w-52 flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-faint" aria-hidden />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar estructura, partícula o tema…"
            aria-label="Buscar gramática"
            className="w-full rounded-[var(--radius)] border border-line bg-raised py-2.5 pl-9 pr-3 text-sm placeholder:text-ink-faint focus:border-accent focus:outline-none"
          />
        </div>
        <Select aria-label="Filtrar por nivel" value={hsk} onChange={(e) => setHsk(e.target.value)} className="w-32">
          <option value="all">Todos HSK</option>
          <option value="1">HSK 1</option>
          <option value="2">HSK 2</option>
          <option value="3">HSK 3</option>
        </Select>
        <Select aria-label="Filtrar por dificultad" value={difficulty} onChange={(e) => setDifficulty(e.target.value)} className="w-36">
          <option value="all">Toda dificultad</option>
          {[1, 2, 3, 4, 5].map((d) => <option key={d} value={String(d)}>{"◆".repeat(d)}</option>)}
        </Select>
      </div>

      {filtered.length === 0 ? (
        <EmptyState icon={<Search className="h-8 w-8" />} title="Sin resultados" />
      ) : (
        <div className="grid gap-3 md:grid-cols-2">
          {filtered.map((g) => {
            const card = srs[g.id];
            return (
              <Link
                key={g.id}
                href={`/app/gramatica/${g.id}`}
                className="rounded-xl border border-line bg-raised p-5 transition-colors hover:border-accent"
              >
                <div className="flex items-start justify-between gap-2">
                  <h2 className="font-medium">{g.title}</h2>
                  <HskBadge hsk={g.hsk} />
                </div>
                <p className="hanzi mt-1 text-sm text-accent" lang="zh-CN">{g.pattern}</p>
                <p className="mt-2 line-clamp-2 text-sm text-ink-soft">{g.simpleExplanation}</p>
                <div className="mt-3 flex items-center justify-between">
                  <span className="text-xs text-gold" aria-label={`Dificultad ${g.difficulty} de 5`}>
                    {"◆".repeat(g.difficulty)}<span className="opacity-30">{"◆".repeat(5 - g.difficulty)}</span>
                  </span>
                  <Badge tone={card ? (card.mastery >= 60 ? "success" : "warn") : "neutral"}>
                    {card ? masteryLabel(card.mastery) : "Sin estudiar"}
                  </Badge>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
