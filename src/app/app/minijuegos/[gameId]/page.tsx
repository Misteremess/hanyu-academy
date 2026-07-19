"use client";

import { useMounted } from "@/lib/use-mounted";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ArrowLeft, Play, RotateCcw, Timer, Volume2 } from "lucide-react";
import { GAMES } from "@/data/games";
import { VOCABULARY } from "@/data/vocabulary";
import { CHARACTERS } from "@/data/characters";
import { LESSONS } from "@/data/curriculum";
import { useProgress } from "@/stores/progress";
import { speak } from "@/lib/audio";
import { cn, sample, shuffle } from "@/lib/utils";
import type { Exercise } from "@/types";
import { Badge, Button, Card, EmptyState, SectionHeader } from "@/components/ui";
import { ExercisePlayer } from "@/components/app/exercise-player";

const ROUND_LENGTH = 10;
const TONE_LABELS = ["", "1.er tono", "2.º tono", "3.er tono", "4.º tono"];

interface Question {
  prompt: React.ReactNode;
  audio?: string;
  options: { id: string; label: string; sublabel?: string }[];
  correct: string;
}

/* ------------------------------ Question builders ------------------------------ */

function toneMasterQuestions(): Question[] {
  const mono = VOCABULARY.filter((w) => w.tones.length === 1 && w.tones[0] !== 0);
  return sample(mono, ROUND_LENGTH).map((w) => ({
    prompt: <span>¿Qué tono oyes?</span>,
    audio: w.hanzi,
    options: [1, 2, 3, 4].map((t) => ({ id: `t${t}`, label: TONE_LABELS[t] })),
    correct: `t${w.tones[0]}`,
  }));
}

function characterMatchQuestions(): Question[] {
  return sample(CHARACTERS, ROUND_LENGTH).map((c) => {
    const distractors = sample(CHARACTERS.filter((x) => x.id !== c.id), 3);
    return {
      prompt: (
        <span>
          ¿Qué significa <span className="hanzi text-4xl align-middle" lang="zh-CN">{c.char}</span>{" "}
          <span className="text-ink-faint">({c.pinyin})</span>?
        </span>
      ),
      options: shuffle([c, ...distractors]).map((x) => ({ id: x.id, label: x.meaning })),
      correct: c.id,
    };
  });
}

function wordSprintQuestions(): Question[] {
  return sample(VOCABULARY, ROUND_LENGTH).map((w) => {
    const distractors = sample(VOCABULARY.filter((x) => x.id !== w.id), 3);
    return {
      prompt: <span className="hanzi text-4xl" lang="zh-CN">{w.hanzi}</span>,
      options: shuffle([w, ...distractors]).map((x) => ({ id: x.id, label: x.translation })),
      correct: w.id,
    };
  });
}

function listeningHuntQuestions(): Question[] {
  return sample(VOCABULARY, ROUND_LENGTH).map((w) => {
    const distractors = sample(VOCABULARY.filter((x) => x.id !== w.id), 3);
    return {
      prompt: <span>Escucha y localiza la palabra.</span>,
      audio: w.hanzi,
      options: shuffle([w, ...distractors]).map((x) => ({ id: x.id, label: x.hanzi })),
      correct: w.id,
    };
  });
}

function sentenceForgeExercises(): Exercise[] {
  const out: Exercise[] = [];
  for (const l of LESSONS)
    for (const s of l.steps)
      if (s.exercise?.type === "order-words") out.push(s.exercise);
  return shuffle(out).slice(0, 5);
}

/* --------------------------------- Memory grid --------------------------------- */

interface MemoryCard {
  id: string;
  pairId: string;
  label: string;
  isHanzi: boolean;
}

function buildMemoryDeck(): MemoryCard[] {
  const chars = sample(CHARACTERS, 6);
  const cards: MemoryCard[] = [];
  for (const c of chars) {
    cards.push({ id: `${c.id}-h`, pairId: c.id, label: c.char, isHanzi: true });
    cards.push({ id: `${c.id}-m`, pairId: c.id, label: c.meaning, isHanzi: false });
  }
  return shuffle(cards);
}

function MemoryGrid({ onFinish }: { onFinish: (score: number, accuracy: number, seconds: number) => void }) {
  const [deck] = useState<MemoryCard[]>(buildMemoryDeck);
  const [flipped, setFlipped] = useState<string[]>([]);
  const [matched, setMatched] = useState<string[]>([]);
  const [moves, setMoves] = useState(0);
  const startRef = useRef(0);

  useEffect(() => {
    startRef.current = Date.now();
  }, []);

  useEffect(() => {
    if (matched.length === deck.length && deck.length > 0) {
      const seconds = Math.round((Date.now() - startRef.current) / 1000);
      const accuracy = Math.round((deck.length / 2 / Math.max(moves, 1)) * 100);
      onFinish(Math.max(0, 1000 - seconds * 5 - moves * 10), accuracy, seconds);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [matched]);

  function flip(card: MemoryCard) {
    if (flipped.length === 2 || flipped.includes(card.id) || matched.includes(card.id)) return;
    const next = [...flipped, card.id];
    setFlipped(next);
    if (next.length === 2) {
      setMoves((m) => m + 1);
      const [a, b] = next.map((id) => deck.find((c) => c.id === id)!);
      if (a.pairId === b.pairId && a.id !== b.id) {
        setTimeout(() => {
          setMatched((m) => [...m, a.id, b.id]);
          setFlipped([]);
        }, 350);
      } else {
        setTimeout(() => setFlipped([]), 800);
      }
    }
  }

  return (
    <div>
      <p className="mb-3 text-sm text-ink-faint">Encuentra las parejas carácter ↔ significado. Movimientos: {moves}</p>
      <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-4">
        {deck.map((card) => {
          const isUp = flipped.includes(card.id) || matched.includes(card.id);
          return (
            <button
              key={card.id}
              onClick={() => flip(card)}
              disabled={matched.includes(card.id)}
              aria-label={isUp ? card.label : "Carta boca abajo"}
              className={cn(
                "flex aspect-square items-center justify-center rounded-xl border p-2 text-center transition-all cursor-pointer",
                matched.includes(card.id)
                  ? "border-jade/50 bg-accent-soft opacity-70"
                  : isUp
                    ? "border-accent bg-raised"
                    : "border-line bg-sunken hover:border-line-strong"
              )}
            >
              {isUp ? (
                <span className={cn(card.isHanzi ? "hanzi text-3xl" : "text-xs font-medium")} lang={card.isHanzi ? "zh-CN" : undefined}>
                  {card.label}
                </span>
              ) : (
                <span className="hanzi text-2xl text-ink-faint/40" aria-hidden>汉</span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ---------------------------------- Main page ---------------------------------- */

type Phase = "menu" | "playing" | "done";

export default function GamePage() {
  const { gameId } = useParams<{ gameId: string }>();
  const game = GAMES.find((g) => g.id === gameId);
  const progress = useProgress();

  const [phase, setPhase] = useState<Phase>("menu");
  const [timed, setTimed] = useState(true);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [timeLeft, setTimeLeft] = useState(10);
  const [forgeExercises, setForgeExercises] = useState<Exercise[]>([]);
  const [forgeDone, setForgeDone] = useState(false);
  const startRef = useRef(0);
  const mounted = useMounted();

  const bestScore = useMemo(
    () => progress.gameResults.filter((r) => r.gameId === gameId).reduce((a, r) => Math.max(a, r.score), 0),
    [progress.gameResults, gameId]
  );

  const finishGame = useCallback(
    (finalScore: number, accuracy: number, seconds: number) => {
      progress.addGameResult({ gameId, playedAt: new Date().toISOString(), score: finalScore, accuracy, durationSec: seconds });
      progress.logStudy(Math.max(1, Math.round(seconds / 60)), gameId === "tone-master" || gameId === "listening-hunt" ? "listening" : gameId === "sentence-forge" ? "grammar" : "vocabulary", Math.round(finalScore / 20));
      progress.unlockAchievements();
      setScore(finalScore);
      setPhase("done");
    },
    [gameId, progress]
  );

  // Countdown timer for question-based games.
  useEffect(() => {
    if (phase !== "playing" || !timed || questions.length === 0 || picked) return;
    const t = setTimeout(() => {
      if (timeLeft <= 1) {
        setPicked("__timeout__");
        setTimeout(() => advance(false), 700);
      } else {
        setTimeLeft((s) => s - 1);
      }
    }, 1000);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, timed, timeLeft, picked, questions.length]);

  // Autoplay audio question
  useEffect(() => {
    const q = questions[index];
    if (phase === "playing" && q?.audio) speak(q.audio, { rate: 0.8 });
     
  }, [index, phase, questions]);

  if (!mounted) return null;

  if (!game || !game.available) {
    return (
      <EmptyState
        title="Juego no disponible"
        description="Este minijuego llegará en una próxima versión."
        action={<Link href="/app/minijuegos"><Button>Volver a minijuegos</Button></Link>}
      />
    );
  }

  function start() {
    startRef.current = Date.now();
    setIndex(0);
    setCorrect(0);
    setScore(0);
    setPicked(null);
    setTimeLeft(10);
    if (gameId === "sentence-forge") {
      setForgeExercises(sentenceForgeExercises());
      setForgeDone(false);
    } else if (gameId !== "memory-grid") {
      setQuestions(
        gameId === "tone-master" ? toneMasterQuestions()
        : gameId === "character-match" ? characterMatchQuestions()
        : gameId === "word-sprint" ? wordSprintQuestions()
        : listeningHuntQuestions()
      );
    }
    setPhase("playing");
  }

  function advance(wasCorrect: boolean) {
    const nextCorrect = correct + (wasCorrect ? 1 : 0);
    const nextScore = score + (wasCorrect ? 100 + timeLeft * 5 : 0);
    setCorrect(nextCorrect);
    setScore(nextScore);
    setPicked(null);
    setTimeLeft(10);
    if (index + 1 >= questions.length) {
      const seconds = Math.round((Date.now() - startRef.current) / 1000);
      finishGame(nextScore, Math.round((nextCorrect / questions.length) * 100), seconds);
    } else {
      setIndex((i) => i + 1);
    }
  }

  /* --------------------------------- Screens --------------------------------- */

  if (phase === "menu") {
    return (
      <div className="mx-auto max-w-xl animate-fade-up">
        <Link href="/app/minijuegos" className="mb-4 inline-flex items-center gap-1.5 text-sm text-ink-faint hover:text-ink">
          <ArrowLeft className="h-4 w-4" /> Minijuegos
        </Link>
        <Card className="p-8 text-center">
          <span className="seal-mark mx-auto flex h-16 w-16 text-3xl">{game.hanzi}</span>
          <h1 className="font-display mt-4 text-2xl font-bold">{game.title}</h1>
          <p className="mt-2 text-ink-soft">{game.description}</p>
          {bestScore > 0 && <Badge tone="gold" className="mt-3">Tu récord: {bestScore}</Badge>}
          {gameId !== "memory-grid" && gameId !== "sentence-forge" && (
            <label className="mt-5 flex items-center justify-center gap-2 text-sm text-ink-soft cursor-pointer">
              <input type="checkbox" checked={timed} onChange={(e) => setTimed(e.target.checked)} className="h-4 w-4 accent-[var(--accent)]" />
              Modo cronometrado (10 s por pregunta)
            </label>
          )}
          <Button size="lg" className="mt-6" onClick={start}>
            <Play className="h-4 w-4" /> Jugar
          </Button>
        </Card>
      </div>
    );
  }

  if (phase === "done") {
    const total = gameId === "memory-grid" ? 6 : gameId === "sentence-forge" ? forgeExercises.length : questions.length;
    return (
      <div className="mx-auto max-w-md py-10 text-center animate-fade-up">
        <span className="seal-mark mx-auto flex h-16 w-16 text-3xl">{game.hanzi}</span>
        <h1 className="font-display mt-5 text-2xl font-bold">Partida terminada</h1>
        <p className="font-display mt-3 text-5xl font-bold text-accent">{score}</p>
        <p className="mt-1 text-sm text-ink-faint">
          puntos{gameId !== "memory-grid" && ` · ${correct}/${total} aciertos`}
          {score > bestScore && score > 0 && " · ¡nuevo récord!"}
        </p>
        <div className="mt-8 flex justify-center gap-3">
          <Link href="/app/minijuegos"><Button variant="outline">Salir</Button></Link>
          <Button onClick={start}><RotateCcw className="h-4 w-4" /> Otra partida</Button>
        </div>
      </div>
    );
  }

  /* Memory grid */
  if (gameId === "memory-grid") {
    return (
      <div className="mx-auto max-w-xl animate-fade-up">
        <SectionHeader seal={game.hanzi} title={game.title} />
        <Card className="p-6">
          <MemoryGrid onFinish={finishGame} />
        </Card>
      </div>
    );
  }

  /* Sentence forge (order-words rounds) */
  if (gameId === "sentence-forge") {
    const ex = forgeExercises[index];
    return (
      <div className="mx-auto max-w-xl animate-fade-up">
        <div className="mb-4 flex items-center justify-between text-xs text-ink-faint">
          <span>Frase {index + 1} / {forgeExercises.length}</span>
          <span>Puntos: {score}</span>
        </div>
        <Card className="p-6" key={ex.id + String(index)}>
          <ExercisePlayer
            exercise={ex}
            onResult={(ok) => {
              setForgeDone(true);
              if (ok) {
                setScore((s) => s + 150);
                setCorrect((c) => c + 1);
              }
            }}
          />
        </Card>
        {forgeDone && (
          <Button
            className="mt-4 w-full"
            onClick={() => {
              setForgeDone(false);
              if (index + 1 >= forgeExercises.length) {
                const seconds = Math.round((Date.now() - startRef.current) / 1000);
                finishGame(score, Math.round((correct / forgeExercises.length) * 100), seconds);
              } else {
                setIndex((i) => i + 1);
              }
            }}
          >
            Siguiente
          </Button>
        )}
      </div>
    );
  }

  /* Question-based games */
  const q = questions[index];
  return (
    <div className="mx-auto max-w-xl animate-fade-up">
      <div className="mb-4 flex items-center justify-between text-xs text-ink-faint">
        <span>{index + 1} / {questions.length}</span>
        <span>Puntos: {score}</span>
        {timed && (
          <span className={cn("flex items-center gap-1 font-medium", timeLeft <= 3 && "text-danger")}>
            <Timer className="h-3.5 w-3.5" /> {timeLeft}s
          </span>
        )}
      </div>

      <Card className="p-6 text-center" key={index}>
        <div className="text-lg font-medium">{q.prompt}</div>
        {q.audio && (
          <button
            onClick={() => speak(q.audio!, { rate: 0.8 })}
            className="mx-auto mt-4 flex h-12 w-12 items-center justify-center rounded-full bg-accent text-accent-ink hover:bg-accent-strong cursor-pointer"
            aria-label="Repetir audio"
          >
            <Volume2 className="h-5 w-5" />
          </button>
        )}
        <div className="mt-6 grid grid-cols-2 gap-2.5">
          {q.options.map((o) => {
            const showResult = picked !== null;
            const isCorrect = o.id === q.correct;
            return (
              <button
                key={o.id}
                disabled={showResult}
                onClick={() => {
                  setPicked(o.id);
                  setTimeout(() => advance(o.id === q.correct), 650);
                }}
                className={cn(
                  "rounded-xl border px-3 py-3 text-sm font-medium transition-colors cursor-pointer disabled:cursor-default",
                  showResult && isCorrect && "border-success bg-accent-soft",
                  showResult && picked === o.id && !isCorrect && "border-danger",
                  !showResult && "border-line bg-raised hover:border-accent hover:bg-hover"
                )}
              >
                <span className={cn(o.label.length <= 2 && "hanzi text-2xl")} lang="zh-CN">{o.label}</span>
              </button>
            );
          })}
        </div>
      </Card>
    </div>
  );
}
