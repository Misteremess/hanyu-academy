"use client";

import { useMounted } from "@/lib/use-mounted";
import { useMemo, useState } from "react";
import { Ear, Play, RotateCcw } from "lucide-react";
import { VOCABULARY } from "@/data/vocabulary";
import { useProgress } from "@/stores/progress";
import { sample, shuffle } from "@/lib/utils";
import type { Exercise } from "@/types";
import { Button, Card, ProgressBar, SectionHeader, Select, StatCard } from "@/components/ui";
import { ExercisePlayer } from "@/components/app/exercise-player";

type DrillKind = "word" | "tone" | "sentence";

const TONE_LABELS = ["neutro", "1.er tono (alto)", "2.º tono (sube)", "3.er tono (baja-sube)", "4.º tono (baja)"];

function buildDrills(kind: DrillKind, hsk: string, count: number): Exercise[] {
  const pool = VOCABULARY.filter((w) => hsk === "all" || String(w.hsk) === hsk);
  const drills: Exercise[] = [];
  const chosen = sample(pool, Math.min(count, pool.length));

  for (const [i, w] of chosen.entries()) {
    if (kind === "word") {
      const distractors = sample(pool.filter((x) => x.id !== w.id), 3);
      drills.push({
        id: `lw-${i}-${w.id}`,
        type: "listening-choice",
        prompt: "Escucha y elige la palabra que oyes.",
        audioText: w.hanzi,
        options: shuffle([w, ...distractors]).map((x) => ({ id: x.id, label: x.hanzi, sublabel: x.translation })),
        correct: w.id,
        skill: "listening",
        hsk: w.hsk,
        explanation: `${w.hanzi} (${w.pinyin}) — ${w.translation}`,
      });
    } else if (kind === "tone") {
      const mono = pool.filter((x) => x.tones.length === 1 && x.tones[0] !== 0);
      const word = mono[i % Math.max(1, mono.length)] ?? w;
      const tone = word.tones[0];
      drills.push({
        id: `lt-${i}-${word.id}`,
        type: "listening-choice",
        prompt: "Escucha la sílaba: ¿qué tono es?",
        audioText: word.hanzi,
        options: [1, 2, 3, 4].map((t) => ({ id: `t${t}`, label: TONE_LABELS[t] })),
        correct: `t${tone}`,
        skill: "listening",
        hsk: word.hsk,
        explanation: `${word.hanzi} se pronuncia ${word.pinyin}: ${TONE_LABELS[tone]}.`,
      });
    } else {
      const ex = w.examples[0];
      if (!ex) continue;
      const others = sample(pool.filter((x) => x.id !== w.id && x.examples[0]), 3).map((x) => x.examples[0]);
      drills.push({
        id: `ls-${i}-${w.id}`,
        type: "listening-choice",
        prompt: "Escucha la frase y elige su traducción.",
        audioText: ex.hanzi,
        options: shuffle([ex, ...others]).map((x, j) => ({ id: `o${j}-${x.hanzi}`, label: x.translation })),
        correct: `?`,
        skill: "listening",
        hsk: w.hsk,
        explanation: `${ex.hanzi} (${ex.pinyin}) — ${ex.translation}`,
      });
      // Fix correct id after shuffle
      const last = drills[drills.length - 1];
      last.correct = last.options!.find((o) => o.label === ex.translation)!.id;
    }
  }
  return drills;
}

export default function ListeningPage() {
  const progress = useProgress();
  const [kind, setKind] = useState<DrillKind>("word");
  const [hsk, setHsk] = useState("all");
  const [length, setLength] = useState("8");
  const [session, setSession] = useState<Exercise[] | null>(null);
  const [index, setIndex] = useState(0);
  const [answered, setAnswered] = useState(false);
  const [correct, setCorrect] = useState(0);
  const mounted = useMounted();

  const listeningMinutes = useMemo(
    () => Object.values(progress.sessions).reduce((a, l) => a + (l.skills.listening ?? 0), 0),
    [progress.sessions]
  );

  if (!mounted) return null;

  if (session) {
    if (index >= session.length) {
      return (
        <div className="mx-auto max-w-md py-10 text-center animate-fade-up">
          <span className="seal-mark mx-auto flex h-16 w-16 text-3xl">听</span>
          <h1 className="font-display mt-5 text-2xl font-bold">Sesión de escucha completada</h1>
          <p className="mt-2 text-ink-soft">{correct} de {session.length} correctas</p>
          <div className="mt-8 flex justify-center gap-3">
            <Button variant="outline" onClick={() => { setSession(null); setIndex(0); setCorrect(0); }}>
              Configurar otra
            </Button>
            <Button onClick={() => { setSession(buildDrills(kind, hsk, Number(length))); setIndex(0); setCorrect(0); setAnswered(false); }}>
              <RotateCcw className="h-4 w-4" /> Repetir
            </Button>
          </div>
        </div>
      );
    }
    const ex = session[index];
    return (
      <div className="mx-auto max-w-xl">
        <div className="mb-4 flex items-center justify-between text-xs text-ink-faint">
          <span>{index + 1} / {session.length}</span>
          <button onClick={() => setSession(null)} className="text-accent hover:underline cursor-pointer">Salir</button>
        </div>
        <ProgressBar value={index} max={session.length} className="mb-6" label="Progreso de la sesión" />
        <Card className="p-6" key={ex.id}>
          <ExercisePlayer
            exercise={ex}
            onResult={(ok) => {
              setAnswered(true);
              if (ok) setCorrect((c) => c + 1);
              progress.logStudy(1, "listening", ok ? 4 : 1);
            }}
          />
        </Card>
        {answered && (
          <Button className="mt-4 w-full" onClick={() => { setIndex((i) => i + 1); setAnswered(false); }}>
            Siguiente
          </Button>
        )}
      </div>
    );
  }

  return (
    <div className="animate-fade-up">
      <SectionHeader seal="听" title="Listening" subtitle="Entrena el oído con dictados, tonos y frases a distintas velocidades." />

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-3">
        <StatCard label="Tiempo de escucha" value={`${listeningMinutes} min`} icon={<Ear className="h-4 w-4" />} />
        <StatCard label="Modo" value={kind === "word" ? "Palabras" : kind === "tone" ? "Tonos" : "Frases"} />
        <StatCard label="Consejo" value="Audio lento" sub="disponible en cada ejercicio" />
      </div>

      <Card className="mt-6 p-6">
        <h2 className="font-display text-lg font-semibold">Nueva sesión</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          <Select label="Tipo de ejercicio" value={kind} onChange={(e) => setKind(e.target.value as DrillKind)}>
            <option value="word">Reconocer palabras</option>
            <option value="tone">Identificar tonos</option>
            <option value="sentence">Comprender frases</option>
          </Select>
          <Select label="Nivel" value={hsk} onChange={(e) => setHsk(e.target.value)}>
            <option value="all">Todos</option>
            <option value="1">HSK 1</option>
            <option value="2">HSK 2</option>
            <option value="3">HSK 3</option>
          </Select>
          <Select label="Duración" value={length} onChange={(e) => setLength(e.target.value)}>
            <option value="5">5 ejercicios</option>
            <option value="8">8 ejercicios</option>
            <option value="12">12 ejercicios</option>
            <option value="20">20 ejercicios</option>
          </Select>
        </div>
        <Button className="mt-5" size="lg" onClick={() => { setSession(buildDrills(kind, hsk, Number(length))); setIndex(0); setCorrect(0); setAnswered(false); }}>
          <Play className="h-4 w-4" /> Empezar sesión
        </Button>
        <p className="mt-3 text-xs text-ink-faint">
          El audio utiliza la voz china de tu navegador. Cada ejercicio permite velocidad normal y lenta.
        </p>
      </Card>
    </div>
  );
}
