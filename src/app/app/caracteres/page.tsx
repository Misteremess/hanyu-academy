"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { Search } from "lucide-react";
import { CHARACTERS } from "@/data/characters";
import { useProgress } from "@/stores/progress";
import { EmptyState, PinyinText, SectionHeader, Select } from "@/components/ui";
import { cn } from "@/lib/utils";

export default function CaracteresPage() {
  const srs = useProgress((s) => s.srs);
  const [query, setQuery] = useState("");
  const [radical, setRadical] = useState("all");
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const radicals = useMemo(() => [...new Set(CHARACTERS.map((c) => c.radical))].sort(), []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CHARACTERS.filter((c) => {
      if (radical !== "all" && c.radical !== radical) return false;
      if (q && !(c.char.includes(q) || c.pinyin.toLowerCase().includes(q) || c.meaning.toLowerCase().includes(q)))
        return false;
      return true;
    });
  }, [query, radical]);

  if (!mounted) return null;

  return (
    <div className="animate-fade-up">
      <SectionHeader
        seal="字"
        title="Caracteres"
        subtitle={`${CHARACTERS.length} hanzi con orden de trazos y práctica de escritura`}
      />

      <div className="mb-5 flex flex-wrap items-end gap-3">
        <div className="relative min-w-52 flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-faint" aria-hidden />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar carácter, pinyin o significado…"
            aria-label="Buscar caracteres"
            className="w-full rounded-[var(--radius)] border border-line bg-raised py-2.5 pl-9 pr-3 text-sm placeholder:text-ink-faint focus:border-accent focus:outline-none"
          />
        </div>
        <Select aria-label="Filtrar por radical" value={radical} onChange={(e) => setRadical(e.target.value)} className="w-40">
          <option value="all">Todos los radicales</option>
          {radicals.map((r) => <option key={r} value={r}>{r}</option>)}
        </Select>
      </div>

      {filtered.length === 0 ? (
        <EmptyState icon={<Search className="h-8 w-8" />} title="Sin resultados" description="Prueba con otra búsqueda." />
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {filtered.map((c) => {
            const card = srs[c.id];
            return (
              <Link
                key={c.id}
                href={`/app/caracteres/${c.id}`}
                className={cn(
                  "rounded-xl border bg-raised p-4 text-center transition-colors hover:border-accent",
                  card && card.mastery >= 60 ? "border-jade/50" : "border-line"
                )}
              >
                <span className="hanzi block text-5xl" lang="zh-CN">{c.char}</span>
                <PinyinText pinyin={c.pinyin} className="mt-2 block text-sm font-medium" />
                <span className="block text-xs text-ink-faint">{c.meaning}</span>
                <span className="mt-1.5 block text-[10px] text-ink-faint">{c.strokes} trazos · {c.radical}</span>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
