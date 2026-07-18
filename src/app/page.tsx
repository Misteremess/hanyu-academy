import Link from "next/link";
import type { Metadata } from "next";
import {
  AudioLines,
  BookOpen,
  Brain,
  CalendarCheck,
  ChartLine,
  GraduationCap,
  Languages,
  MessageCircle,
  Mic,
  Palette,
  PenTool,
  Sparkles,
  Target,
  Trophy,
} from "lucide-react";
import { SiteHeader } from "@/components/marketing/site-header";
import { SiteFooter } from "@/components/marketing/site-footer";
import { LandingDemo } from "@/components/marketing/landing-demo";
import { Faq } from "@/components/marketing/faq";
import { Button } from "@/components/ui";
import { LEVELS } from "@/data/curriculum";

export const metadata: Metadata = {
  title: "HanYu Academy — Aprende chino con estructura de academia privada",
  description:
    "Programa intensivo de chino mandarín de cero a dominio profesional: itinerario HSK completo, repetición espaciada, escritura de caracteres, laboratorio de pronunciación y profesor virtual.",
  alternates: { canonical: "/" },
};

const STEPS = [
  {
    icon: Target,
    title: "1. Evaluación inicial",
    text: "Una prueba adaptativa determina tu nivel real: pinyin, tonos, vocabulario, gramática, lectura y escucha. En diez minutos, tu punto de partida exacto.",
  },
  {
    icon: CalendarCheck,
    title: "2. Plan personalizado",
    text: "El planificador convierte tu objetivo, disponibilidad e intensidad en un itinerario semanal concreto: lecciones, repasos y evaluaciones con fecha.",
  },
  {
    icon: GraduationCap,
    title: "3. Clases estructuradas",
    text: "Cada lección combina explicación, diálogo, vocabulario, gramática, escritura y ejercicios. Como una clase particular, a tu ritmo.",
  },
  {
    icon: Brain,
    title: "4. Memoria a largo plazo",
    text: "La repetición espaciada reaparece cada palabra y carácter justo antes de que lo olvides. Nada de lo aprendido se pierde.",
  },
];

const MODULES = [
  { icon: AudioLines, id: "pronunciacion", title: "Laboratorio de pronunciación", text: "Tonos, pares mínimos, grabación de tu voz y comparación con el modelo nativo. Shadowing y diálogos simulados." },
  { icon: PenTool, id: "escritura", title: "Escritura de caracteres", text: "Cuadrícula Tian Zi Ge, animación del orden de trazos, radicales y componentes. Modo guiado, libre y de memoria." },
  { icon: Brain, id: "srs", title: "Repetición espaciada", text: "Sesión diaria de repaso con cuatro niveles de valoración. El algoritmo recalcula intervalos, dificultad y retención." },
  { icon: BookOpen, id: "lectura", title: "Biblioteca graduada", text: "Historias, diálogos, noticias y textos culturales por nivel. Pinyin y traducción opcionales, definición al pulsar cada palabra." },
  { icon: Mic, id: "listening", title: "Comprensión auditiva", text: "Dictados, identificación de tonos, diálogos a varias velocidades y ejercicios de escucha activa." },
  { icon: MessageCircle, id: "tutor", title: "Profesor virtual", text: "Cinco personalidades de tutor: académico, paciente, intensivo, conversacional y entrenador HSK. Dudas resueltas al momento." },
  { icon: Sparkles, id: "juegos", title: "Minijuegos serios", text: "Tone Master, Sentence Forge, Memory Grid… Entrenamiento rápido con estética elegante que alimenta tu progreso real." },
  { icon: ChartLine, id: "estadisticas", title: "Seguimiento académico", text: "Tiempo de estudio, retención, precisión por habilidad, mapa de calor y proyección hacia tu siguiente nivel HSK." },
  { icon: Trophy, id: "logros", title: "Gamificación adulta", text: "XP académico, rachas, hitos HSK y logros inspirados en sellos y caligrafía china. Motivación sin infantilismo." },
];

const TESTIMONIALS = [
  {
    name: "Laura G.",
    role: "Preparando HSK 3",
    text: "Por fin una plataforma que se toma el chino en serio. El sistema de repasos hace que no se me olvide nada, y las lecciones parecen de academia de verdad.",
  },
  {
    name: "Miguel A.",
    role: "Trabajando con proveedores chinos",
    text: "El laboratorio de pronunciación y las conversaciones simuladas son lo que más uso. En tres meses he pasado de cero a defenderme por teléfono.",
  },
  {
    name: "Carmen R.",
    role: "Estudiante de sinología",
    text: "La sección de gramática es una joya: explicación sencilla, explicación técnica, errores frecuentes y comparaciones. Mejor que muchos manuales.",
  },
];

export default function LandingPage() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        {/* --------------------------------- Hero --------------------------------- */}
        <section className="relative overflow-hidden">
          <video
            className="absolute inset-0 h-full w-full object-cover opacity-25"
            autoPlay
            muted
            loop
            playsInline
            aria-hidden
            src="/media/landing-background.mp4"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-bg/60 via-bg/80 to-bg" aria-hidden />
          <div className="relative mx-auto grid max-w-6xl gap-10 px-4 py-20 sm:px-6 md:grid-cols-2 md:items-center md:py-28">
            <div className="animate-fade-up">
              <p className="inline-flex items-center gap-2 rounded-full border border-line bg-raised px-3 py-1 text-xs font-medium text-ink-soft">
                <span className="hanzi text-accent">汉语学院</span> · Chino mandarín · HSK 1 → 7-9
              </p>
              <h1 className="font-display mt-5 text-4xl font-bold leading-tight tracking-tight text-ink sm:text-5xl">
                La estructura de una academia privada. La atención de un profesor particular.
              </h1>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink-soft">
                Un programa intensivo que te lleva del cero absoluto al dominio profesional del chino:
                itinerario HSK completo, repetición espaciada, escritura de caracteres y un tutor disponible a cualquier hora.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/registro">
                  <Button size="lg">Comenzar la prueba de nivel</Button>
                </Link>
                <Link href="#programa">
                  <Button size="lg" variant="outline">Explorar el programa</Button>
                </Link>
              </div>
              <p className="mt-4 text-xs text-ink-faint">Sin tarjeta. Empieza a estudiar en dos minutos.</p>
            </div>
            <div className="flex justify-center md:justify-end animate-fade-up">
              <LandingDemo />
            </div>
          </div>
        </section>

        {/* ----------------------------- Cómo funciona ----------------------------- */}
        <section id="metodologia" className="border-t border-line bg-sunken/50">
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
            <h2 className="font-display text-3xl font-bold text-ink">Cómo funciona</h2>
            <p className="mt-2 max-w-2xl text-ink-soft">
              Cuatro pilares tomados de la enseñanza presencial de calidad, ejecutados con la precisión de un sistema digital.
            </p>
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {STEPS.map((s) => (
                <div key={s.title} className="rounded-xl border border-line bg-raised p-6">
                  <s.icon className="h-6 w-6 text-accent" aria-hidden />
                  <h3 className="font-display mt-4 text-lg font-semibold">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">{s.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ------------------------------ Itinerario HSK --------------------------- */}
        <section id="programa" className="border-t border-line">
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
            <h2 className="font-display text-3xl font-bold text-ink">El itinerario completo</h2>
            <p className="mt-2 max-w-2xl text-ink-soft">
              Siete niveles alineados con el examen oficial HSK, cada uno con objetivos concretos y equivalencia orientativa con los niveles generales.
            </p>
            <div className="mt-10 space-y-3">
              {LEVELS.map((level, i) => (
                <div key={level.id} className="flex flex-col gap-3 rounded-xl border border-line bg-raised p-5 sm:flex-row sm:items-center">
                  <span className="seal-mark h-12 w-12 shrink-0 text-xl">{["一", "二", "三", "四", "五", "六", "七"][i]}</span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-display font-semibold text-ink">{level.title}</h3>
                      <span className="rounded-full bg-accent-soft px-2 py-0.5 text-xs font-medium text-accent">{level.subtitle}</span>
                    </div>
                    <p className="mt-1 text-sm text-ink-soft">{level.description}</p>
                  </div>
                  <p className="shrink-0 text-xs text-ink-faint">≈ {level.estimatedHours} h</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* -------------------------------- Módulos -------------------------------- */}
        <section id="modulos" className="border-t border-line bg-sunken/50">
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
            <h2 className="font-display text-3xl font-bold text-ink">Todo lo que necesita un estudiante serio</h2>
            <p className="mt-2 max-w-2xl text-ink-soft">
              Cada habilidad tiene su módulo especializado. Todos alimentan un único perfil de progreso.
            </p>
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {MODULES.map((m) => (
                <div key={m.title} id={m.id} className="rounded-xl border border-line bg-raised p-6 transition-colors hover:border-line-strong">
                  <m.icon className="h-6 w-6 text-accent" aria-hidden />
                  <h3 className="font-display mt-4 text-lg font-semibold">{m.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">{m.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* --------------------------------- Temas --------------------------------- */}
        <section id="temas" className="border-t border-line">
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
            <div className="grid items-center gap-10 md:grid-cols-2">
              <div>
                <Palette className="h-6 w-6 text-accent" aria-hidden />
                <h2 className="font-display mt-4 text-3xl font-bold text-ink">Seis temas, una identidad</h2>
                <p className="mt-3 leading-relaxed text-ink-soft">
                  Scholar Light, Ink Dark, Jade, Midnight Study, Paper y Focus. Inspirados en el papel de arroz, la tinta,
                  los sellos y la caligrafía china, reinterpretados con sobriedad contemporánea. Cambia de tema desde
                  ajustes y toda la aplicación responde.
                </p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {["Scholar Light", "Ink Dark", "Jade", "Midnight Study", "Paper", "Focus"].map((t) => (
                    <span key={t} className="rounded-full border border-line bg-raised px-3 py-1 text-xs font-medium text-ink-soft">{t}</span>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-3 gap-3" aria-hidden>
                {[
                  ["#f7f4ec", "#1a1714", "#b3382c"],
                  ["#131210", "#ece8e1", "#c8503f"],
                  ["#f1f3ee", "#1c2420", "#2e7359"],
                  ["#0e1420", "#e4e9f2", "#5aa8c9"],
                  ["#f5efe2", "#2b2317", "#8c4a2f"],
                  ["#ffffff", "#111111", "#b3382c"],
                ].map((c, i) => (
                  <div key={i} className="overflow-hidden rounded-lg border border-line" style={{ background: c[0] }}>
                    <div className="p-3">
                      <span className="hanzi block text-2xl" style={{ color: c[1] }}>学</span>
                      <div className="mt-2 h-1.5 w-2/3 rounded-full" style={{ background: c[2] }} />
                      <div className="mt-1.5 h-1.5 w-1/2 rounded-full opacity-40" style={{ background: c[1] }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ------------------------------ Testimonios ------------------------------ */}
        <section className="border-t border-line bg-sunken/50">
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
            <div className="flex items-baseline justify-between gap-4">
              <h2 className="font-display text-3xl font-bold text-ink">Lo que dicen los estudiantes</h2>
              <span className="rounded-full border border-line bg-raised px-3 py-1 text-xs text-ink-faint">Testimonios demostrativos</span>
            </div>
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {TESTIMONIALS.map((t) => (
                <figure key={t.name} className="rounded-xl border border-line bg-raised p-6">
                  <blockquote className="text-sm leading-relaxed text-ink-soft">“{t.text}”</blockquote>
                  <figcaption className="mt-4">
                    <p className="text-sm font-semibold text-ink">{t.name}</p>
                    <p className="text-xs text-ink-faint">{t.role}</p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* ---------------------------------- FAQ ---------------------------------- */}
        <section id="faq" className="border-t border-line">
          <div className="mx-auto max-w-3xl px-4 py-20 sm:px-6">
            <h2 className="font-display text-center text-3xl font-bold text-ink">Preguntas frecuentes</h2>
            <div className="mt-10">
              <Faq />
            </div>
          </div>
        </section>

        {/* -------------------------------- CTA final ------------------------------- */}
        <section className="border-t border-line bg-sunken/50">
          <div className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6">
            <Languages className="mx-auto h-8 w-8 text-accent" aria-hidden />
            <h2 className="font-display mt-5 text-3xl font-bold text-ink sm:text-4xl">
              你的汉语之路，从今天开始
            </h2>
            <p className="mt-3 text-lg text-ink-soft">Tu camino en el chino empieza hoy. Diez minutos de prueba de nivel y tendrás tu plan.</p>
            <div className="mt-8 flex justify-center gap-3">
              <Link href="/registro">
                <Button size="lg">Crear mi cuenta gratis</Button>
              </Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
