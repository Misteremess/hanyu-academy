"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { LayoutGrid, List, Search } from "lucide-react";
import { VOCABULARY } from "@/data/vocabulary";
import { useProgress } from "@/stores/progress";
import { masteryLabel } from "@/lib/srs";
import { cn } from "@/lib/utils";
import { Badge, EmptyState, HskBadge, PinyinText, SectionHeader, Select, Tabs } from "@/components/ui";
import { VocabCard } from "@/components/app/vocab-card";

type View = "cards" | "list";

export default function VocabularioPage() {
  const progress = useProgress();
  const [query, setQuery] = useState("");
  const [hsk, setHsk] = useState("all");
  const [tag, setTag] = useState("all");
  const [tab, setTab] = useState("all");
  const [view, setView] = useState<View>("cards");
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const tags = useMemo(() => [...new Set(VOCABULARY.flatMap((w) => w.tags))].sort(), []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return VOCABULARY.filter((w) => {
      if (hsk !== "all" && String(w.hsk) !== hsk) return false;
      if (tag !== "all" && !w.tags.includes(tag)) return false;
      if (tab === "saved" && !progress.savedWordIds.includes(w.id)) return false;
      if (tab === "difficult" && !progress.difficultItemIds.includes(w.id)) return false;
      if (tab === "learning" && !progress.srs[w.id]) return false;
      if (q && !(w.hanzi.includes(q) || w.pinyin.toLowerCase().includes(q) || w.translation.toLowerCase().includes(q)))
        return false;
      return true;
    });
  }, [query, hsk, tag, tab, progress.savedWordIds, progress.difficultItemIds, progress.srs]);

  if (!mounted) return null;

  return (
    <div className="animate-fade-up">
      <SectionHeader seal="词" title="Vocabulario" subtitle={`${VOCABULARY.length} palabras en el diccionario del curso`} />

      <Tabs
        tabs={[
          { id: "all", label: "Todas" },
          { id: "learning", label: "En aprendizaje" },
          { id: "saved", label: "Guardadas" },
          { id: "difficult", label: "Difíciles" },
        ]}
        active={tab}
        onChange={setTab}
        className="mb-4"
      />

      <div className="mb-5 flex flex-wrap items-end gap-3">
        <div className="relative min-w-52 flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-faint" aria-hidden />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar por hanzi, pinyin o español…"
            aria-label="Buscar vocabulario"
            className="w-full rounded-[var(--radius)] border border-line bg-raised py-2.5 pl-9 pr-3 text-sm placeholder:text-ink-faint focus:border-accent focus:outline-none"
          />
        </div>
        <Select aria-label="Filtrar por nivel HSK" value={hsk} onChange={(e) => setHsk(e.target.value)} className="w-32">
          <option value="all">Todos HSK</option>
          <option value="1">HSK 1</option>
          <option value="2">HSK 2</option>
          <option value="3">HSK 3</option>
        </Select>
        <Select aria-label="Filtrar por etiqueta" value={tag} onChange={(e) => setTag(e.target.value)} className="w-40">
          <option value="all">Todas las etiquetas</option>
          {tags.map((t) => <option key={t} value={t}>{t}</option>)}
        </Select>
        <div className="flex rounded-[var(--radius)] border border-line" role="group" aria-label="Modo de vista">
          <button
            onClick={() => setView("cards")}
            aria-pressed={view === "cards"}
            className={cn("p-2.5 cursor-pointer", view === "cards" ? "text-accent" : "text-ink-faint")}
            title="Vista tarjetas"
          >
            <LayoutGrid className="h-4 w-4" />
          </button>
          <button
            onClick={() => setView("list")}
            aria-pressed={view === "list"}
            className={cn("p-2.5 cursor-pointer", view === "list" ? "text-accent" : "text-ink-faint")}
            title="Vista lista"
          >
            <List className="h-4 w-4" />
          </button>
        </div>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon={<Search className="h-8 w-8" />}
          title="Sin resultados"
          description="Prueba con otros filtros o términos de búsqueda."
        />
      ) : view === "cards" ? (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((w) => (
            <Link key={w.id} href={`/app/vocabulario/${w.id}`} className="block">
              <VocabCard word={w} compact />
            </Link>
          ))}
        </div>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-line bg-raised">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-line text-left text-xs text-ink-faint">
                <th className="px-4 py-2.5 font-medium">Hanzi</th>
                <th className="px-4 py-2.5 font-medium">Pinyin</th>
                <th className="px-4 py-2.5 font-medium">Traducción</th>
                <th className="hidden px-4 py-2.5 font-medium sm:table-cell">HSK</th>
                <th className="hidden px-4 py-2.5 font-medium md:table-cell">Estado</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((w) => (
                <tr key={w.id} className="border-b border-line last:border-0 hover:bg-hover">
                  <td className="px-4 py-2">
                    <Link href={`/app/vocabulario/${w.id}`} className="hanzi text-lg text-accent hover:underline" lang="zh-CN">
                      {w.hanzi}
                    </Link>
                  </td>
                  <td className="px-4 py-2"><PinyinText pinyin={w.pinyin} /></td>
                  <td className="px-4 py-2 text-ink-soft">{w.translation}</td>
                  <td className="hidden px-4 py-2 sm:table-cell"><HskBadge hsk={w.hsk} /></td>
                  <td className="hidden px-4 py-2 md:table-cell">
                    <Badge tone={progress.srs[w.id] ? (progress.srs[w.id].mastery >= 60 ? "success" : "warn") : "neutral"}>
                      {progress.srs[w.id] ? masteryLabel(progress.srs[w.id].mastery) : "Sin estudiar"}
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
