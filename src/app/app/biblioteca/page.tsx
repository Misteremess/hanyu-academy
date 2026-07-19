"use client";

import { useMounted } from "@/lib/use-mounted";
import Link from "next/link";
import { useMemo, useState } from "react";
import { BookOpen, BookOpenCheck, Library, MessageCircle, Search, Type } from "lucide-react";
import { LESSONS, unitById } from "@/data/curriculum";
import { VOCABULARY } from "@/data/vocabulary";
import { CHARACTERS } from "@/data/characters";
import { GRAMMAR_POINTS } from "@/data/grammar";
import { READINGS } from "@/data/readings";
import { CONVERSATIONS } from "@/data/conversations";
import { useProgress } from "@/stores/progress";
import { Badge, EmptyState, SectionHeader, Tabs } from "@/components/ui";

interface Item {
  id: string;
  title: string;
  subtitle: string;
  href: string;
  kind: string;
  icon: typeof BookOpen;
}

function buildIndex(): Item[] {
  return [
    ...LESSONS.map((l) => ({
      id: l.id, title: l.title, subtitle: `Lección · ${unitById(l.unitId)?.title ?? ""}`,
      href: `/app/leccion/${l.id}`, kind: "lessons", icon: BookOpenCheck,
    })),
    ...VOCABULARY.map((w) => ({
      id: w.id, title: `${w.hanzi} · ${w.pinyin}`, subtitle: `Palabra · ${w.translation}`,
      href: `/app/vocabulario/${w.id}`, kind: "vocab", icon: BookOpen,
    })),
    ...CHARACTERS.map((c) => ({
      id: c.id, title: `${c.char} · ${c.pinyin}`, subtitle: `Carácter · ${c.meaning}`,
      href: `/app/caracteres/${c.id}`, kind: "chars", icon: Type,
    })),
    ...GRAMMAR_POINTS.map((g) => ({
      id: g.id, title: g.title, subtitle: `Gramática · ${g.pattern}`,
      href: `/app/gramatica/${g.id}`, kind: "grammar", icon: BookOpenCheck,
    })),
    ...READINGS.map((r) => ({
      id: r.id, title: r.title, subtitle: `Lectura · HSK ${r.hsk}`,
      href: `/app/reading/${r.id}`, kind: "readings", icon: Library,
    })),
    ...CONVERSATIONS.map((c) => ({
      id: c.id, title: c.title, subtitle: `Conversación · ${c.context}`,
      href: `/app/conversaciones/${c.id}`, kind: "convs", icon: MessageCircle,
    })),
  ];
}

export default function BibliotecaPage() {
  const progress = useProgress();
  const [query, setQuery] = useState("");
  const [tab, setTab] = useState("all");
  const mounted = useMounted();

  const index = useMemo(() => buildIndex(), []);
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return index.filter((item) => {
      if (tab === "saved" && !progress.savedWordIds.includes(item.id)) return false;
      if (tab !== "all" && tab !== "saved" && item.kind !== tab) return false;
      if (q && !(item.title.toLowerCase().includes(q) || item.subtitle.toLowerCase().includes(q))) return false;
      return true;
    });
  }, [index, query, tab, progress.savedWordIds]);

  if (!mounted) return null;

  return (
    <div className="animate-fade-up">
      <SectionHeader seal="库" title="Biblioteca" subtitle="Todo el contenido del curso en un solo buscador." />

      <div className="relative mb-4">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-faint" aria-hidden />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Buscar lecciones, palabras, caracteres, gramática, lecturas…"
          aria-label="Buscador global de la biblioteca"
          className="w-full rounded-[var(--radius)] border border-line bg-raised py-3 pl-9 pr-3 text-sm placeholder:text-ink-faint focus:border-accent focus:outline-none"
        />
      </div>

      <Tabs
        tabs={[
          { id: "all", label: "Todo" },
          { id: "lessons", label: "Lecciones" },
          { id: "vocab", label: "Vocabulario" },
          { id: "chars", label: "Caracteres" },
          { id: "grammar", label: "Gramática" },
          { id: "readings", label: "Lecturas" },
          { id: "convs", label: "Conversaciones" },
          { id: "saved", label: "Guardado" },
        ]}
        active={tab}
        onChange={setTab}
        className="mb-5"
      />

      {filtered.length === 0 ? (
        <EmptyState
          icon={<Search className="h-8 w-8" />}
          title="Sin resultados"
          description={tab === "saved" ? "Guarda palabras con el icono de marcador y aparecerán aquí." : "Prueba con otros términos."}
        />
      ) : (
        <>
          <p className="mb-3 text-xs text-ink-faint">{filtered.length} resultados</p>
          <div className="grid gap-2 sm:grid-cols-2">
            {filtered.slice(0, 60).map((item) => (
              <Link
                key={item.kind + item.id}
                href={item.href}
                className="flex items-center gap-3 rounded-xl border border-line bg-raised px-4 py-3 transition-colors hover:border-accent"
              >
                <item.icon className="h-4 w-4 shrink-0 text-accent" aria-hidden />
                <div className="min-w-0">
                  <p className="hanzi truncate text-sm font-medium" lang="zh-CN">{item.title}</p>
                  <p className="truncate text-xs text-ink-faint">{item.subtitle}</p>
                </div>
              </Link>
            ))}
          </div>
          {filtered.length > 60 && <p className="mt-3 text-xs text-ink-faint">Mostrando los primeros 60. Afina la búsqueda para ver más.</p>}
        </>
      )}

      {Object.keys(progress.notes).length > 0 && tab === "all" && !query && (
        <div className="mt-8">
          <h2 className="font-display mb-3 text-lg font-semibold">Tus notas</h2>
          <Badge>{Object.keys(progress.notes).length} notas guardadas en lecciones, palabras y gramática</Badge>
        </div>
      )}
    </div>
  );
}
