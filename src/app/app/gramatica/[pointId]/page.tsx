"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, Brain, Check, Volume2, X } from "lucide-react";
import { grammarById, GRAMMAR_POINTS } from "@/data/grammar";
import { useProgress } from "@/stores/progress";
import { useSettings } from "@/stores/settings";
import { speak } from "@/lib/audio";
import { masteryLabel } from "@/lib/srs";
import { Badge, Button, Card, EmptyState, HskBadge, PinyinText, Tabs, Textarea } from "@/components/ui";

export default function GrammarDetailPage() {
  const { pointId } = useParams<{ pointId: string }>();
  const point = grammarById(pointId);
  const progress = useProgress();
  const settings = useSettings();
  const [tab, setTab] = useState("simple");
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  if (!point) {
    return (
      <EmptyState
        title="Punto gramatical no encontrado"
        action={<Link href="/app/gramatica"><Button>Volver a gramática</Button></Link>}
      />
    );
  }

  const card = progress.srs[point.id];
  const dependencies = (point.dependsOn ?? []).map(grammarById).filter(Boolean);
  const dependents = GRAMMAR_POINTS.filter((g) => g.dependsOn?.includes(point.id));

  return (
    <div className="mx-auto max-w-2xl animate-fade-up">
      <Link href="/app/gramatica" className="mb-4 inline-flex items-center gap-1.5 text-sm text-ink-faint hover:text-ink">
        <ArrowLeft className="h-4 w-4" /> Gramática
      </Link>

      <Card className="p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h1 className="font-display text-2xl font-bold">{point.title}</h1>
            <p className="hanzi mt-1 text-lg text-accent" lang="zh-CN">{point.pattern}</p>
          </div>
          <div className="flex flex-col items-end gap-2">
            <div className="flex gap-1.5">
              <HskBadge hsk={point.hsk} />
              <Badge tone="gold">{"◆".repeat(point.difficulty)}</Badge>
            </div>
            <Badge tone={card ? (card.mastery >= 60 ? "success" : "warn") : "neutral"}>
              {card ? masteryLabel(card.mastery) : "Sin estudiar"}
            </Badge>
          </div>
        </div>
        {!card && (
          <Button size="sm" className="mt-4" onClick={() => progress.ensureCard(point.id, "grammar")}>
            <Brain className="h-4 w-4" /> Añadir al repaso
          </Button>
        )}
      </Card>

      <Card className="mt-4 p-5">
        <Tabs
          tabs={[
            { id: "simple", label: "Explicación sencilla" },
            { id: "technical", label: "Explicación técnica" },
          ]}
          active={tab}
          onChange={setTab}
        />
        <p className="mt-4 text-sm leading-relaxed text-ink-soft">
          {tab === "simple" ? point.simpleExplanation : point.technicalExplanation}
        </p>
      </Card>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <Card className="p-5">
          <h2 className="flex items-center gap-1.5 text-sm font-semibold text-success"><Check className="h-4 w-4" /> Cuándo se usa</h2>
          <p className="mt-2 text-sm text-ink-soft">{point.usage}</p>
        </Card>
        <Card className="p-5">
          <h2 className="flex items-center gap-1.5 text-sm font-semibold text-danger"><X className="h-4 w-4" /> Cuándo no</h2>
          <p className="mt-2 text-sm text-ink-soft">{point.avoidWhen}</p>
        </Card>
      </div>

      <Card className="mt-4 p-5">
        <h2 className="text-sm font-semibold">Ejemplos</h2>
        <div className="mt-3 space-y-3">
          {point.examples.map((ex, i) => (
            <div key={i} className="rounded-lg border border-line p-3">
              <div className="flex items-start justify-between gap-2">
                <p className="hanzi text-lg" lang="zh-CN">{ex.hanzi}</p>
                <button
                  onClick={() => speak(ex.hanzi, { rate: settings.audioRate })}
                  className="rounded p-1 text-ink-faint hover:text-accent cursor-pointer"
                  aria-label="Escuchar ejemplo"
                >
                  <Volume2 className="h-4 w-4" />
                </button>
              </div>
              <PinyinText pinyin={ex.pinyin} className="text-xs" />
              <p className="mt-0.5 text-xs text-ink-faint">{ex.translation}</p>
            </div>
          ))}
        </div>
      </Card>

      {point.negativeExamples.length > 0 && (
        <Card className="mt-4 p-5">
          <h2 className="text-sm font-semibold text-danger">Así no</h2>
          <div className="mt-3 space-y-2">
            {point.negativeExamples.map((ex, i) => (
              <div key={i} className="rounded-lg border border-danger/30 bg-sunken/60 p-3">
                <p className="hanzi text-base line-through decoration-danger/60" lang="zh-CN">{ex.hanzi}</p>
                <p className="mt-1 text-xs text-ink-soft">{ex.note}</p>
              </div>
            ))}
          </div>
        </Card>
      )}

      {point.commonMistakes.length > 0 && (
        <Card className="mt-4 p-5">
          <h2 className="text-sm font-semibold">Errores frecuentes</h2>
          <ul className="mt-2 space-y-1 text-sm text-ink-soft">
            {point.commonMistakes.map((m, i) => <li key={i}>· {m}</li>)}
          </ul>
        </Card>
      )}

      {(dependencies.length > 0 || dependents.length > 0) && (
        <Card className="mt-4 p-5">
          <h2 className="text-sm font-semibold">Mapa de dependencias</h2>
          {dependencies.length > 0 && (
            <div className="mt-3">
              <p className="text-xs text-ink-faint">Antes conviene dominar:</p>
              <div className="mt-1.5 flex flex-wrap gap-2">
                {dependencies.map((d) => (
                  <Link key={d!.id} href={`/app/gramatica/${d!.id}`} className="flex items-center gap-1 rounded-lg border border-line px-3 py-1.5 text-sm hover:border-accent">
                    <ArrowLeft className="h-3 w-3 text-ink-faint" /> {d!.title}
                  </Link>
                ))}
              </div>
            </div>
          )}
          {dependents.length > 0 && (
            <div className="mt-3">
              <p className="text-xs text-ink-faint">Desbloquea después:</p>
              <div className="mt-1.5 flex flex-wrap gap-2">
                {dependents.map((d) => (
                  <Link key={d.id} href={`/app/gramatica/${d.id}`} className="flex items-center gap-1 rounded-lg border border-line px-3 py-1.5 text-sm hover:border-accent">
                    {d.title} <ArrowRight className="h-3 w-3 text-ink-faint" />
                  </Link>
                ))}
              </div>
            </div>
          )}
        </Card>
      )}

      <Card className="mt-4 p-5">
        <Textarea
          label="Notas personales"
          defaultValue={progress.notes[point.id] ?? ""}
          onBlur={(e) => progress.setNote(point.id, e.target.value)}
          placeholder="Tus propios ejemplos y aclaraciones…"
        />
      </Card>
    </div>
  );
}
