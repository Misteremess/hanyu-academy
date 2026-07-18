"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  Flag,
  StickyNote,
  Volume2,
  X,
} from "lucide-react";
import { lessonById, unitById } from "@/data/curriculum";
import { vocabById } from "@/data/vocabulary";
import { grammarById } from "@/data/grammar";
import { charById } from "@/data/characters";
import { useProgress } from "@/stores/progress";
import { useSettings } from "@/stores/settings";
import { speak } from "@/lib/audio";
import { cn } from "@/lib/utils";
import { Badge, Button, Card, EmptyState, PinyinText, ProgressBar, Textarea } from "@/components/ui";
import { ExercisePlayer } from "@/components/app/exercise-player";
import { VocabCard } from "@/components/app/vocab-card";
import { HanziPractice } from "@/components/app/hanzi-practice";

export default function LessonPage() {
  const { lessonId } = useParams<{ lessonId: string }>();
  const router = useRouter();
  const lesson = lessonById(lessonId);
  const progress = useProgress();
  const settings = useSettings();
  const [showNotes, setShowNotes] = useState(false);
  const [exerciseResults, setExerciseResults] = useState<Record<string, boolean>>({});
  const [finished, setFinished] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);
  useEffect(() => {
    if (lesson) progress.startLesson(lesson.id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lesson?.id]);

  // Keyboard shortcuts: ←/→ navigate steps
  const stepIndex = progress.lessons[lessonId]?.step ?? 0;
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.key === "ArrowRight") goNext();
      if (e.key === "ArrowLeft") goPrev();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stepIndex, exerciseResults]);

  if (!mounted) return null;

  if (!lesson) {
    return (
      <EmptyState
        title="Lección no encontrada"
        description="Puede que el enlace sea antiguo o el contenido haya cambiado."
        action={<Link href="/app/programa"><Button>Ver el programa</Button></Link>}
      />
    );
  }

  const step = lesson.steps[Math.min(stepIndex, lesson.steps.length - 1)];
  const isLast = stepIndex >= lesson.steps.length - 1;
  const exerciseDone = step.type !== "exercise" || step.exercise === undefined || step.exercise.id in exerciseResults;
  const difficult = progress.difficultItemIds.includes(lesson.id);

  function goPrev() {
    if (stepIndex > 0) progress.setLessonStep(lesson!.id, stepIndex - 1);
  }

  function goNext() {
    if (!exerciseDone) return;
    if (!isLast) {
      progress.setLessonStep(lesson!.id, stepIndex + 1);
      return;
    }
    if (!finished) {
      // Complete: award XP, enroll vocab/chars into SRS, log time.
      const alreadyDone = progress.lessons[lesson!.id]?.completed;
      for (const s of lesson!.steps) {
        for (const vid of s.vocabIds ?? []) progress.ensureCard(vid, "word");
        for (const cid of s.characterIds ?? []) progress.ensureCard(cid, "character");
        for (const gid of s.grammarIds ?? []) progress.ensureCard(gid, "grammar");
      }
      if (!alreadyDone) {
        progress.completeLesson(lesson!.id, lesson!.xp);
        progress.logStudy(lesson!.durationMin, lesson!.skills[0] ?? "vocabulary", 0);
      }
      progress.unlockAchievements();
      setFinished(true);
    }
  }

  /* ------------------------------ Finish screen ------------------------------ */
  if (finished) {
    const correct = Object.values(exerciseResults).filter(Boolean).length;
    const total = Object.keys(exerciseResults).length;
    return (
      <div className="mx-auto max-w-xl py-10 text-center animate-fade-up">
        <span className="seal-mark mx-auto flex h-16 w-16 text-3xl">完</span>
        <h1 className="font-display mt-5 text-2xl font-bold">Lección completada</h1>
        <p className="mt-2 text-ink-soft">
          «{lesson.title}» · +{lesson.xp} XP
          {total > 0 && ` · ${correct}/${total} ejercicios correctos`}
        </p>
        <p className="mt-1 text-sm text-ink-faint">
          El vocabulario y los caracteres de la lección se han añadido a tu repaso.
        </p>
        <div className="mt-8 flex justify-center gap-3">
          <Link href="/app/repasar"><Button variant="outline">Repasar ahora</Button></Link>
          <Link href="/app/aprender"><Button>Siguiente lección <ArrowRight className="h-4 w-4" /></Button></Link>
        </div>
      </div>
    );
  }

  /* -------------------------------- Player --------------------------------- */
  return (
    <div className="mx-auto max-w-2xl">
      {/* Top bar */}
      <div className="mb-6 flex items-center justify-between gap-3">
        <Link
          href={`/app/unidad/${lesson.unitId}`}
          className="flex items-center gap-1.5 text-sm text-ink-faint hover:text-ink"
        >
          <X className="h-4 w-4" /> Salir
        </Link>
        <div className="flex-1 px-2">
          <ProgressBar value={stepIndex + 1} max={lesson.steps.length} label="Progreso de la lección" />
        </div>
        <span className="text-xs text-ink-faint">
          {stepIndex + 1}/{lesson.steps.length}
        </span>
      </div>

      {/* Lesson header + tools */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-xs text-ink-faint">{unitById(lesson.unitId)?.title}</p>
          <h1 className="font-display text-xl font-bold">{lesson.title}</h1>
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={() => settings.set({ showPinyin: !settings.showPinyin })}
            aria-pressed={settings.showPinyin}
            title={settings.showPinyin ? "Ocultar pinyin" : "Mostrar pinyin"}
            className={cn("rounded-lg px-2.5 py-1.5 text-xs font-medium cursor-pointer hover:bg-hover", settings.showPinyin ? "text-accent" : "text-ink-faint")}
          >
            pīn
          </button>
          <button
            onClick={() => settings.set({ showTranslation: !settings.showTranslation })}
            aria-pressed={settings.showTranslation}
            title={settings.showTranslation ? "Ocultar traducción" : "Mostrar traducción"}
            className={cn("rounded-lg p-2 cursor-pointer hover:bg-hover", settings.showTranslation ? "text-accent" : "text-ink-faint")}
          >
            {settings.showTranslation ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
          </button>
          <button
            onClick={() => progress.toggleDifficult(lesson.id)}
            aria-pressed={difficult}
            title="Marcar como difícil"
            className={cn("rounded-lg p-2 cursor-pointer hover:bg-hover", difficult ? "text-danger" : "text-ink-faint")}
          >
            <Flag className="h-4 w-4" />
          </button>
          <button
            onClick={() => setShowNotes(!showNotes)}
            aria-pressed={showNotes}
            title="Notas personales"
            className={cn("rounded-lg p-2 cursor-pointer hover:bg-hover", showNotes ? "text-accent" : "text-ink-faint")}
          >
            <StickyNote className="h-4 w-4" />
          </button>
        </div>
      </div>

      {showNotes && (
        <Card className="mb-5 p-4">
          <Textarea
            label="Tus notas sobre esta lección"
            defaultValue={progress.notes[lesson.id] ?? ""}
            onBlur={(e) => progress.setNote(lesson.id, e.target.value)}
            placeholder="Apunta aquí lo que quieras recordar…"
          />
        </Card>
      )}

      {/* Step content */}
      <Card className="p-6 animate-brush-in" key={step.id}>
        <div className="mb-4 flex items-center gap-2">
          <Badge tone="accent">
            {{
              intro: "Introducción", objectives: "Objetivos", explanation: "Explicación",
              dialogue: "Diálogo", vocabulary: "Vocabulario", grammar: "Gramática",
              pronunciation: "Pronunciación", writing: "Escritura", exercise: "Ejercicio", summary: "Resumen",
            }[step.type]}
          </Badge>
          <h2 className="font-display font-semibold">{step.title}</h2>
        </div>

        {step.body?.map((p, i) => (
          <p key={i} className="mt-3 text-sm leading-relaxed text-ink-soft first:mt-0">{p}</p>
        ))}

        {step.type === "objectives" && step.body && (
          <ul className="mt-2 space-y-1.5">
            {step.body.map((o, i) => (
              <li key={`o-${i}`} className="flex items-start gap-2 text-sm text-ink-soft">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-jade" /> {o}
              </li>
            ))}
          </ul>
        )}

        {step.dialogue && (
          <div className="mt-4 space-y-3">
            {step.dialogue.map((line, i) => (
              <div key={i} className="flex gap-3">
                <span className="hanzi mt-1 h-8 w-8 shrink-0 rounded-full bg-sunken text-center text-sm leading-8" lang="zh-CN">
                  {line.speaker.slice(0, 1)}
                </span>
                <div className="min-w-0 flex-1 rounded-xl border border-line bg-sunken/40 px-4 py-2.5">
                  <div className="flex items-start justify-between gap-2">
                    <p className="hanzi text-lg" lang="zh-CN">{line.hanzi}</p>
                    <button
                      onClick={() => speak(line.hanzi, { rate: settings.audioRate })}
                      aria-label="Escuchar frase"
                      className="rounded p-1 text-ink-faint hover:text-accent cursor-pointer"
                    >
                      <Volume2 className="h-4 w-4" />
                    </button>
                  </div>
                  {settings.showPinyin && <PinyinText pinyin={line.pinyin} className="text-xs" />}
                  {settings.showTranslation && <p className="mt-0.5 text-xs text-ink-faint">{line.translation}</p>}
                </div>
              </div>
            ))}
          </div>
        )}

        {step.vocabIds && (
          <div className="mt-4 grid gap-3">
            {step.vocabIds.map((id) => {
              const w = vocabById(id);
              return w ? <VocabCard key={id} word={w} /> : null;
            })}
          </div>
        )}

        {step.grammarIds && (
          <div className="mt-4 space-y-4">
            {step.grammarIds.map((id) => {
              const g = grammarById(id);
              if (!g) return null;
              return (
                <div key={id} className="rounded-xl border border-line p-4">
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-medium">{g.title}</p>
                    <Link href={`/app/gramatica/${g.id}`} className="text-xs font-medium text-accent hover:underline">
                      Ficha completa
                    </Link>
                  </div>
                  <p className="hanzi mt-1 text-sm text-accent" lang="zh-CN">{g.pattern}</p>
                  <p className="mt-2 text-sm text-ink-soft">{g.simpleExplanation}</p>
                  {g.examples[0] && (
                    <p className="hanzi mt-2 text-sm" lang="zh-CN">
                      {g.examples[0].hanzi}{" "}
                      <span className="font-sans text-xs text-ink-faint">— {g.examples[0].translation}</span>
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {step.characterIds && (
          <div className="mt-4 flex flex-wrap justify-center gap-6">
            {step.characterIds.map((id) => {
              const c = charById(id);
              if (!c) return null;
              return (
                <div key={id} className="text-center">
                  <p className="mb-2 text-sm text-ink-soft">
                    <span className="hanzi text-lg" lang="zh-CN">{c.char}</span>{" "}
                    <PinyinText pinyin={c.pinyin} /> · {c.meaning}
                  </p>
                  <HanziPractice char={c.char} size={200} />
                </div>
              );
            })}
          </div>
        )}

        {step.exercise && (
          <div className="mt-2">
            <ExercisePlayer
              key={step.exercise.id}
              exercise={step.exercise}
              onResult={(ok) => {
                setExerciseResults((r) => ({ ...r, [step.exercise!.id]: ok }));
                if (ok) progress.addXp(5);
              }}
            />
          </div>
        )}
      </Card>

      {/* Navigation */}
      <div className="mt-6 flex items-center justify-between">
        <Button variant="ghost" onClick={goPrev} disabled={stepIndex === 0}>
          <ArrowLeft className="h-4 w-4" /> Anterior
        </Button>
        <p className="hidden text-xs text-ink-faint sm:block">Usa ← → para navegar</p>
        <Button onClick={goNext} disabled={!exerciseDone}>
          {isLast ? "Terminar lección" : "Siguiente"} <ArrowRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
