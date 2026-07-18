"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { useAuth } from "@/lib/auth-context";
import { useProgress } from "@/stores/progress";
import { THEMES, useSettings } from "@/stores/settings";
import { Button, ProgressBar } from "@/components/ui";
import { cn } from "@/lib/utils";
import type { OnboardingData } from "@/types";

interface StepDef {
  id: string;
  title: string;
  subtitle: string;
}

const STEPS: StepDef[] = [
  { id: "welcome", title: "欢迎 — Bienvenido", subtitle: "Vamos a construir tu plan de estudio en un par de minutos." },
  { id: "motivation", title: "¿Qué te trae al chino?", subtitle: "Tu motivación define el enfoque del programa." },
  { id: "experience", title: "Tu experiencia previa", subtitle: "Sé honesto: la prueba de nivel ajustará el resto." },
  { id: "time", title: "Tiempo disponible", subtitle: "¿Cuánto puedes dedicar cada día?" },
  { id: "days", title: "Días de estudio", subtitle: "¿Cuántos días a la semana estudiarás?" },
  { id: "goal", title: "Tu objetivo principal", subtitle: "Elige el que mejor te describa." },
  { id: "intensity", title: "Intensidad", subtitle: "¿Qué ritmo quieres llevar?" },
  { id: "method", title: "Cómo aprendes mejor", subtitle: "Priorizaremos ese tipo de ejercicios." },
  { id: "reminders", title: "Recordatorios", subtitle: "Un empujón diario ayuda a mantener la racha." },
  { id: "theme", title: "Tu tema visual", subtitle: "Elige el ambiente de estudio. Podrás cambiarlo siempre." },
  { id: "placement", title: "Prueba de nivel", subtitle: "Último paso: averigüemos tu punto de partida exacto." },
];

const MOTIVATIONS = ["Cultura e idioma", "Trabajo y negocios", "Viajar por China", "Vivir en China", "Aprobar el HSK", "Familia o pareja", "Estudios", "Reto personal"];
const GOALS = [
  { id: "travel", label: "Viajar" },
  { id: "work", label: "Trabajar" },
  { id: "live", label: "Vivir en China" },
  { id: "hsk", label: "Aprobar HSK" },
  { id: "culture", label: "Cultura" },
  { id: "conversation", label: "Conversación" },
  { id: "studies", label: "Estudios" },
  { id: "business", label: "Negocios" },
  { id: "family", label: "Pareja o familia" },
  { id: "other", label: "Otro" },
];

function OptionGrid<T extends string>({
  options,
  value,
  onSelect,
  cols = 2,
}: {
  options: { id: T; label: string; desc?: string }[];
  value: T | undefined;
  onSelect: (v: T) => void;
  cols?: number;
}) {
  return (
    <div className={cn("grid gap-2.5", cols === 2 ? "sm:grid-cols-2" : "sm:grid-cols-3")}>
      {options.map((o) => (
        <button
          key={o.id}
          onClick={() => onSelect(o.id)}
          aria-pressed={value === o.id}
          className={cn(
            "rounded-xl border px-4 py-3 text-left transition-colors cursor-pointer",
            value === o.id ? "border-accent bg-accent-soft" : "border-line bg-raised hover:border-line-strong"
          )}
        >
          <span className={cn("flex items-center justify-between text-sm font-medium", value === o.id && "text-accent")}>
            {o.label}
            {value === o.id && <Check className="h-4 w-4" />}
          </span>
          {o.desc && <span className="mt-0.5 block text-xs text-ink-faint">{o.desc}</span>}
        </button>
      ))}
    </div>
  );
}

export default function OnboardingPage() {
  const router = useRouter();
  const { user } = useAuth();
  const onboarding = useProgress((s) => s.onboarding);
  const setOnboarding = useProgress((s) => s.setOnboarding);
  const settings = useSettings();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  const step = Math.min(onboarding.step, STEPS.length - 1);
  const def = STEPS[step];
  const patch = (p: Partial<OnboardingData>) => setOnboarding(p);
  const go = (delta: number) => setOnboarding({ step: Math.max(0, step + delta) });

  const canContinue = (() => {
    switch (def.id) {
      case "motivation": return !!onboarding.motivation;
      case "experience": return !!onboarding.experience;
      case "time": return !!onboarding.minutesPerDay;
      case "days": return !!onboarding.daysPerWeek;
      case "goal": return !!onboarding.goal;
      case "intensity": return !!onboarding.intensity;
      case "method": return !!onboarding.method;
      case "reminders": return onboarding.reminders !== undefined;
      default: return true;
    }
  })();

  return (
    <main className="paper-texture mx-auto flex min-h-screen max-w-xl flex-col px-4 py-10">
      <div className="mb-8">
        <div className="flex items-center justify-between text-xs text-ink-faint">
          <span>Paso {step + 1} de {STEPS.length}</span>
          <span className="hanzi" lang="zh-CN">加油</span>
        </div>
        <ProgressBar className="mt-2" value={step + 1} max={STEPS.length} label="Progreso del onboarding" />
      </div>

      <div className="flex-1 animate-fade-up" key={def.id}>
        <h1 className="font-display text-2xl font-bold">{def.title}</h1>
        <p className="mt-1.5 text-ink-soft">{def.subtitle}</p>

        <div className="mt-8">
          {def.id === "welcome" && (
            <div className="space-y-4 text-sm leading-relaxed text-ink-soft">
              <p>
                Hola{user?.displayName ? `, ${user.displayName.split(" ")[0]}` : ""}. HanYu Academy funciona como una
                academia privada: primero entendemos quién eres y qué buscas, después medimos tu nivel real, y con eso
                construimos tu itinerario personalizado.
              </p>
              <p>Tus respuestas se guardan automáticamente: puedes interrumpir y retomar cuando quieras.</p>
            </div>
          )}

          {def.id === "motivation" && (
            <OptionGrid
              options={MOTIVATIONS.map((m) => ({ id: m, label: m }))}
              value={onboarding.motivation}
              onSelect={(v) => patch({ motivation: v })}
            />
          )}

          {def.id === "experience" && (
            <OptionGrid
              options={[
                { id: "none", label: "Cero absoluto", desc: "Nunca he estudiado chino" },
                { id: "some-pinyin", label: "Nociones básicas", desc: "Conozco el pinyin o algunas frases" },
                { id: "hsk1-2", label: "HSK 1-2", desc: "Nivel principiante consolidado" },
                { id: "hsk3-4", label: "HSK 3-4", desc: "Nivel intermedio" },
                { id: "hsk5plus", label: "HSK 5 o más", desc: "Nivel avanzado" },
              ]}
              value={onboarding.experience}
              onSelect={(v) => patch({ experience: v })}
            />
          )}

          {def.id === "time" && (
            <OptionGrid
              options={[
                { id: "15", label: "15 minutos", desc: "Ritmo ligero" },
                { id: "30", label: "30 minutos", desc: "El punto óptimo para la mayoría" },
                { id: "60", label: "1 hora", desc: "Progreso rápido" },
                { id: "120", label: "2+ horas", desc: "Inmersión intensiva" },
              ]}
              value={onboarding.minutesPerDay ? String(onboarding.minutesPerDay) as "15" : undefined}
              onSelect={(v) => patch({ minutesPerDay: Number(v) })}
            />
          )}

          {def.id === "days" && (
            <OptionGrid
              options={[3, 4, 5, 6, 7].map((d) => ({ id: String(d) as "3", label: `${d} días/semana` }))}
              value={onboarding.daysPerWeek ? (String(onboarding.daysPerWeek) as "3") : undefined}
              onSelect={(v) => patch({ daysPerWeek: Number(v) })}
              cols={3}
            />
          )}

          {def.id === "goal" && (
            <OptionGrid
              options={GOALS.map((g) => ({ id: g.id, label: g.label }))}
              value={onboarding.goal}
              onSelect={(v) => patch({ goal: v })}
            />
          )}

          {def.id === "intensity" && (
            <OptionGrid
              options={[
                { id: "light", label: "Ligera", desc: "Sin presión, a mi ritmo" },
                { id: "balanced", label: "Equilibrada", desc: "Constante pero llevadera" },
                { id: "intensive", label: "Intensiva", desc: "Quiero avanzar rápido" },
                { id: "academy", label: "Academia privada", desc: "Máxima exigencia y estructura" },
              ]}
              value={onboarding.intensity}
              onSelect={(v) => patch({ intensity: v })}
            />
          )}

          {def.id === "method" && (
            <OptionGrid
              options={[
                { id: "visual", label: "Visual", desc: "Caracteres, imágenes, esquemas" },
                { id: "audio", label: "Auditivo", desc: "Escuchar y repetir" },
                { id: "reading", label: "Lectura y escritura", desc: "Textos y práctica escrita" },
                { id: "practice", label: "Práctica", desc: "Ejercicios y conversación" },
                { id: "mixed", label: "Mixto", desc: "Un poco de todo" },
              ]}
              value={onboarding.method}
              onSelect={(v) => patch({ method: v })}
            />
          )}

          {def.id === "reminders" && (
            <OptionGrid
              options={[
                { id: "yes", label: "Sí, recuérdamelo", desc: "Un recordatorio diario a tu hora preferida" },
                { id: "no", label: "No, gracias", desc: "Prefiero organizarme sin avisos" },
              ]}
              value={onboarding.reminders === undefined ? undefined : onboarding.reminders ? "yes" : "no"}
              onSelect={(v) => {
                patch({ reminders: v === "yes" });
                settings.set({ dailyReminder: v === "yes" });
              }}
            />
          )}

          {def.id === "theme" && (
            <div className="grid gap-2.5 sm:grid-cols-2">
              {THEMES.map((t) => (
                <button
                  key={t.id}
                  onClick={() => settings.set({ theme: t.id })}
                  aria-pressed={settings.theme === t.id}
                  className={cn(
                    "rounded-xl border px-4 py-3 text-left transition-colors cursor-pointer",
                    settings.theme === t.id ? "border-accent bg-accent-soft" : "border-line bg-raised hover:border-line-strong"
                  )}
                >
                  <span className={cn("flex items-center justify-between text-sm font-medium", settings.theme === t.id && "text-accent")}>
                    {t.name}
                    {settings.theme === t.id && <Check className="h-4 w-4" />}
                  </span>
                  <span className="mt-0.5 block text-xs text-ink-faint">{t.description}</span>
                </button>
              ))}
            </div>
          )}

          {def.id === "placement" && (
            <div className="space-y-4 text-sm leading-relaxed text-ink-soft">
              <p>
                La prueba es adaptativa: empieza fácil y ajusta la dificultad según tus respuestas. Dura unos 5-10
                minutos y evalúa pinyin, tonos, vocabulario, gramática, lectura y comprensión auditiva.
              </p>
              <p>
                Al terminar verás tu nivel HSK estimado, tus fortalezas y debilidades, y tu primera unidad recomendada.
              </p>
              {onboarding.experience === "none" && (
                <p className="rounded-lg bg-sunken px-3 py-2 text-xs">
                  Como empiezas de cero, también puedes saltarte la prueba y comenzar directamente por la primera lección.
                </p>
              )}
            </div>
          )}
        </div>
      </div>

      <div className="mt-10 flex items-center justify-between gap-3">
        {step > 0 ? (
          <Button variant="ghost" onClick={() => go(-1)}>
            <ArrowLeft className="h-4 w-4" /> Atrás
          </Button>
        ) : (
          <span />
        )}

        {def.id === "placement" ? (
          <div className="flex gap-2">
            {onboarding.experience === "none" && (
              <Button
                variant="outline"
                onClick={() => {
                  setOnboarding({ completed: true });
                  router.push("/app");
                }}
              >
                Empezar desde cero
              </Button>
            )}
            <Button onClick={() => router.push("/app/prueba-nivel")}>
              Hacer la prueba <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        ) : (
          <Button onClick={() => go(1)} disabled={!canContinue}>
            Continuar <ArrowRight className="h-4 w-4" />
          </Button>
        )}
      </div>
    </main>
  );
}
