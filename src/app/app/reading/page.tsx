"use client";

import { useMounted } from "@/lib/use-mounted";
import Link from "next/link";
import { useMemo, useState } from "react";
import { BookOpen } from "lucide-react";
import { READINGS } from "@/data/readings";
import { Badge, HskBadge, SectionHeader, Select } from "@/components/ui";

const TYPE_LABELS: Record<string, string> = {
  sentences: "Frases",
  conversation: "Conversación",
  story: "Historia",
  news: "Noticia adaptada",
  culture: "Cultura",
  professional: "Profesional",
};

export default function ReadingPage() {
  const [hsk, setHsk] = useState("all");
  const [type, setType] = useState("all");
  const mounted = useMounted();

  const filtered = useMemo(
    () =>
      READINGS.filter(
        (r) => (hsk === "all" || String(r.hsk) === hsk) && (type === "all" || r.type === type)
      ),
    [hsk, type]
  );

  if (!mounted) return null;

  return (
    <div className="animate-fade-up">
      <SectionHeader seal="读" title="Reading" subtitle="Lecturas graduadas con pinyin y traducción opcionales, y diccionario al pulsar." />

      <div className="mb-5 flex flex-wrap gap-3">
        <Select aria-label="Filtrar por nivel" value={hsk} onChange={(e) => setHsk(e.target.value)} className="w-32">
          <option value="all">Todos HSK</option>
          <option value="1">HSK 1</option>
          <option value="2">HSK 2</option>
        </Select>
        <Select aria-label="Filtrar por tipo" value={type} onChange={(e) => setType(e.target.value)} className="w-44">
          <option value="all">Todos los tipos</option>
          {Object.entries(TYPE_LABELS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
        </Select>
      </div>

      <div className="grid gap-3 md:grid-cols-2">
        {filtered.map((r) => (
          <Link key={r.id} href={`/app/reading/${r.id}`} className="rounded-xl border border-line bg-raised p-5 transition-colors hover:border-accent">
            <div className="flex items-start justify-between gap-2">
              <h2 className="font-display font-semibold">{r.title}</h2>
              <HskBadge hsk={r.hsk} />
            </div>
            <p className="mt-1 text-sm text-ink-soft">{r.summary}</p>
            <div className="mt-3 flex items-center gap-2 text-xs text-ink-faint">
              <Badge>{TYPE_LABELS[r.type]}</Badge>
              <span className="flex items-center gap-1"><BookOpen className="h-3.5 w-3.5" /> {r.wordCount} caracteres</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
