"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowLeft, Bookmark, BookmarkCheck, Brain, Volume2 } from "lucide-react";
import { vocabById, VOCABULARY } from "@/data/vocabulary";
import { CHARACTERS } from "@/data/characters";
import { useProgress } from "@/stores/progress";
import { useSettings } from "@/stores/settings";
import { speak } from "@/lib/audio";
import { masteryLabel } from "@/lib/srs";
import { Badge, Button, Card, EmptyState, HskBadge, PinyinText, SectionHeader, Textarea } from "@/components/ui";

export default function WordDetailPage() {
  const { wordId } = useParams<{ wordId: string }>();
  const word = vocabById(wordId);
  const progress = useProgress();
  const settings = useSettings();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  if (!word) {
    return (
      <EmptyState
        title="Palabra no encontrada"
        action={<Link href="/app/vocabulario"><Button>Volver al vocabulario</Button></Link>}
      />
    );
  }

  const card = progress.srs[word.id];
  const saved = progress.savedWordIds.includes(word.id);
  const chars = CHARACTERS.filter((c) => word.hanzi.includes(c.char));
  const related = (word.related ?? [])
    .map((r) => VOCABULARY.find((w) => w.hanzi === r || w.id === r))
    .filter(Boolean);

  return (
    <div className="mx-auto max-w-2xl animate-fade-up">
      <Link href="/app/vocabulario" className="mb-4 inline-flex items-center gap-1.5 text-sm text-ink-faint hover:text-ink">
        <ArrowLeft className="h-4 w-4" /> Vocabulario
      </Link>

      <Card className="p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="hanzi text-6xl" lang="zh-CN">{word.hanzi}</p>
            {word.traditional && word.traditional !== word.hanzi && (
              <p className="mt-1 text-sm text-ink-faint">
                Tradicional: <span className="hanzi text-lg" lang="zh-TW">{word.traditional}</span>
              </p>
            )}
            <PinyinText pinyin={word.pinyin} className="mt-2 block text-xl font-medium" />
            <p className="mt-1 text-lg text-ink-soft">{word.translation}</p>
          </div>
          <div className="flex flex-col items-end gap-2">
            <div className="flex gap-1.5">
              <HskBadge hsk={word.hsk} />
              <Badge>{word.pos}</Badge>
            </div>
            <Badge tone={card ? (card.mastery >= 60 ? "success" : "warn") : "neutral"}>
              {card ? `${masteryLabel(card.mastery)} · ${card.mastery}%` : "Sin estudiar"}
            </Badge>
            {word.register && word.register !== "neutral" && (
              <Badge tone="info">{word.register === "formal" ? "Formal" : "Informal"}</Badge>
            )}
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          <Button size="sm" variant="outline" onClick={() => speak(word.hanzi, { rate: settings.audioRate })}>
            <Volume2 className="h-4 w-4" /> Escuchar
          </Button>
          <Button size="sm" variant="outline" onClick={() => speak(word.hanzi, { rate: 0.55 })}>
            <Volume2 className="h-4 w-4" /> Lento
          </Button>
          <Button size="sm" variant={saved ? "secondary" : "outline"} onClick={() => progress.toggleSaved(word.id)}>
            {saved ? <BookmarkCheck className="h-4 w-4" /> : <Bookmark className="h-4 w-4" />}
            {saved ? "Guardada" : "Guardar"}
          </Button>
          <Button
            size="sm"
            variant={card ? "secondary" : "primary"}
            disabled={!!card}
            onClick={() => progress.ensureCard(word.id, "word")}
          >
            <Brain className="h-4 w-4" /> {card ? "En repaso" : "Añadir al repaso"}
          </Button>
        </div>
      </Card>

      {word.meanings.length > 1 && (
        <Card className="mt-4 p-5">
          <h2 className="text-sm font-semibold">Significados</h2>
          <ul className="mt-2 space-y-1 text-sm text-ink-soft">
            {word.meanings.map((m, i) => <li key={i}>{i + 1}. {m}</li>)}
          </ul>
        </Card>
      )}

      <Card className="mt-4 p-5">
        <h2 className="text-sm font-semibold">Ejemplos</h2>
        <div className="mt-3 space-y-3">
          {word.examples.map((ex, i) => (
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

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <Card className="p-5">
          <h2 className="text-sm font-semibold">Detalles</h2>
          <dl className="mt-2 space-y-1.5 text-sm">
            {word.classifier && (
              <div className="flex justify-between"><dt className="text-ink-faint">Clasificador</dt><dd className="hanzi" lang="zh-CN">{word.classifier}</dd></div>
            )}
            <div className="flex justify-between"><dt className="text-ink-faint">Frecuencia</dt><dd>{"★".repeat(word.frequency)}{"☆".repeat(5 - word.frequency)}</dd></div>
            {word.synonyms && word.synonyms.length > 0 && (
              <div className="flex justify-between"><dt className="text-ink-faint">Sinónimos</dt><dd className="hanzi" lang="zh-CN">{word.synonyms.join("、")}</dd></div>
            )}
            {word.antonyms && word.antonyms.length > 0 && (
              <div className="flex justify-between"><dt className="text-ink-faint">Antónimos</dt><dd className="hanzi" lang="zh-CN">{word.antonyms.join("、")}</dd></div>
            )}
            {word.tags.length > 0 && (
              <div className="flex justify-between gap-4"><dt className="text-ink-faint">Etiquetas</dt><dd className="text-right">{word.tags.join(", ")}</dd></div>
            )}
          </dl>
        </Card>

        <Card className="p-5">
          <h2 className="text-sm font-semibold">Caracteres de la palabra</h2>
          {chars.length > 0 ? (
            <div className="mt-2 flex flex-wrap gap-2">
              {chars.map((c) => (
                <Link
                  key={c.id}
                  href={`/app/caracteres/${c.id}`}
                  className="hanzi rounded-lg border border-line px-3 py-2 text-2xl hover:border-accent"
                  lang="zh-CN"
                  title={`${c.pinyin} · ${c.meaning}`}
                >
                  {c.char}
                </Link>
              ))}
            </div>
          ) : (
            <p className="mt-2 text-sm text-ink-faint">Los caracteres de esta palabra aún no tienen ficha propia.</p>
          )}
        </Card>
      </div>

      {related.length > 0 && (
        <Card className="mt-4 p-5">
          <h2 className="text-sm font-semibold">Palabras relacionadas</h2>
          <div className="mt-2 flex flex-wrap gap-2">
            {related.map((r) => (
              <Link key={r!.id} href={`/app/vocabulario/${r!.id}`} className="rounded-lg border border-line px-3 py-1.5 text-sm hover:border-accent">
                <span className="hanzi" lang="zh-CN">{r!.hanzi}</span> <span className="text-ink-faint">· {r!.translation}</span>
              </Link>
            ))}
          </div>
        </Card>
      )}

      <Card className="mt-4 p-5">
        <Textarea
          label="Notas personales"
          defaultValue={progress.notes[word.id] ?? ""}
          onBlur={(e) => progress.setNote(word.id, e.target.value)}
          placeholder="Trucos, asociaciones, contextos donde la has visto…"
        />
      </Card>
    </div>
  );
}
