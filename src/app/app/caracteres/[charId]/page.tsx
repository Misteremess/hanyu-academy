"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowLeft, Brain, Volume2 } from "lucide-react";
import { charById, CHARACTERS } from "@/data/characters";
import { vocabById } from "@/data/vocabulary";
import { useProgress } from "@/stores/progress";
import { useSettings } from "@/stores/settings";
import { speak } from "@/lib/audio";
import { masteryLabel } from "@/lib/srs";
import { Badge, Button, Card, EmptyState, HskBadge, PinyinText } from "@/components/ui";
import { HanziPractice } from "@/components/app/hanzi-practice";

export default function CharDetailPage() {
  const { charId } = useParams<{ charId: string }>();
  const char = charById(charId);
  const progress = useProgress();
  const settings = useSettings();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  if (!char) {
    return (
      <EmptyState
        title="Carácter no encontrado"
        action={<Link href="/app/caracteres"><Button>Volver a caracteres</Button></Link>}
      />
    );
  }

  const card = progress.srs[char.id];
  const words = char.words.map(vocabById).filter(Boolean);
  const similar = (char.similar ?? [])
    .map((s) => CHARACTERS.find((c) => c.char === s))
    .filter(Boolean);

  return (
    <div className="mx-auto max-w-3xl animate-fade-up">
      <Link href="/app/caracteres" className="mb-4 inline-flex items-center gap-1.5 text-sm text-ink-faint hover:text-ink">
        <ArrowLeft className="h-4 w-4" /> Caracteres
      </Link>

      <div className="grid gap-6 md:grid-cols-[auto_1fr]">
        <Card className="flex flex-col items-center p-6">
          <HanziPractice
            char={char.char}
            size={240}
            onQuizComplete={(mistakes) => {
              progress.ensureCard(char.id, "character");
              progress.reviewCard(char.id, mistakes === 0 ? 3 : mistakes <= 2 ? 2 : 1);
              progress.logStudy(2, "characters", mistakes === 0 ? 8 : 4);
              progress.unlockAchievements();
            }}
          />
        </Card>

        <div className="space-y-4">
          <Card className="p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <div className="flex items-baseline gap-3">
                  <span className="hanzi text-4xl" lang="zh-CN">{char.char}</span>
                  <PinyinText pinyin={char.pinyin} className="text-xl font-medium" />
                  <button
                    onClick={() => speak(char.char, { rate: settings.audioRate })}
                    className="rounded p-1.5 text-ink-faint hover:text-accent cursor-pointer"
                    aria-label="Escuchar"
                  >
                    <Volume2 className="h-4 w-4" />
                  </button>
                </div>
                <p className="mt-1 text-lg text-ink-soft">{char.meaning}</p>
                {char.traditional && (
                  <p className="mt-1 text-sm text-ink-faint">
                    Tradicional: <span className="hanzi text-lg" lang="zh-TW">{char.traditional}</span>
                  </p>
                )}
              </div>
              <div className="flex flex-col items-end gap-2">
                <HskBadge hsk={char.hsk} />
                <Badge tone={card ? (card.mastery >= 60 ? "success" : "warn") : "neutral"}>
                  {card ? masteryLabel(card.mastery) : "Sin estudiar"}
                </Badge>
              </div>
            </div>
            {!card && (
              <Button size="sm" className="mt-4" onClick={() => progress.ensureCard(char.id, "character")}>
                <Brain className="h-4 w-4" /> Añadir al repaso
              </Button>
            )}
          </Card>

          <Card className="p-5">
            <h2 className="text-sm font-semibold">Estructura</h2>
            <dl className="mt-2 space-y-1.5 text-sm">
              <div className="flex justify-between"><dt className="text-ink-faint">Trazos</dt><dd>{char.strokes}</dd></div>
              <div className="flex justify-between"><dt className="text-ink-faint">Radical</dt><dd className="hanzi" lang="zh-CN">{char.radical} <span className="font-sans text-xs text-ink-faint">({char.radicalMeaning})</span></dd></div>
              <div className="flex justify-between"><dt className="text-ink-faint">Componentes</dt><dd className="hanzi" lang="zh-CN">{char.components.join(" + ")}</dd></div>
            </dl>
            {char.mnemonic && (
              <p className="mt-3 rounded-lg bg-sunken px-3 py-2 text-sm text-ink-soft">💡 {char.mnemonic}</p>
            )}
          </Card>
        </div>
      </div>

      {words.length > 0 && (
        <Card className="mt-4 p-5">
          <h2 className="text-sm font-semibold">Palabras con este carácter</h2>
          <div className="mt-2 flex flex-wrap gap-2">
            {words.map((w) => (
              <Link key={w!.id} href={`/app/vocabulario/${w!.id}`} className="rounded-lg border border-line px-3 py-1.5 text-sm hover:border-accent">
                <span className="hanzi" lang="zh-CN">{w!.hanzi}</span> <span className="text-ink-faint">· {w!.translation}</span>
              </Link>
            ))}
          </div>
        </Card>
      )}

      {similar.length > 0 && (
        <Card className="mt-4 p-5">
          <h2 className="text-sm font-semibold">No confundir con</h2>
          <div className="mt-2 flex flex-wrap gap-2">
            {similar.map((s) => (
              <Link
                key={s!.id}
                href={`/app/caracteres/${s!.id}`}
                className="hanzi rounded-lg border border-line px-3 py-2 text-2xl hover:border-accent"
                lang="zh-CN"
                title={`${s!.pinyin} · ${s!.meaning}`}
              >
                {s!.char}
              </Link>
            ))}
          </div>
        </Card>
      )}
    </div>
  );
}
