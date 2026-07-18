"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

const FAQS = [
  {
    q: "¿Necesito conocimientos previos de chino?",
    a: "No. El programa arranca desde cero absoluto: pinyin, tonos y primeros caracteres. Si ya tienes nivel, la prueba inicial te colocará en el punto exacto del itinerario.",
  },
  {
    q: "¿Cómo funciona la prueba de nivel?",
    a: "Es adaptativa: empieza con preguntas sencillas y ajusta la dificultad según tus respuestas. Al terminar recibes tu nivel HSK estimado, tus fortalezas y debilidades, y un itinerario recomendado. Si hay pocos datos, el resultado se marca como orientativo.",
  },
  {
    q: "¿Qué es la repetición espaciada?",
    a: "Un método basado en la curva del olvido: cada palabra o carácter reaparece justo antes de que lo olvides. El sistema recalcula los intervalos con cada repaso según lo bien que recuerdes cada elemento.",
  },
  {
    q: "¿Puedo preparar el examen oficial HSK?",
    a: "Sí. El programa está alineado con los niveles HSK 1 a 7-9 e incluye simulacros, pruebas de vocabulario y gramática, y un entrenador específico de examen.",
  },
  {
    q: "¿Cómo se practica la escritura de caracteres?",
    a: "Con cuadrículas Tian Zi Ge, animaciones del orden de trazos y práctica con ratón, trackpad o pantalla táctil. Cada carácter incluye su radical, componentes y palabras relacionadas.",
  },
  {
    q: "¿Funciona en el móvil?",
    a: "Sí: la aplicación es completamente responsive y se puede instalar como aplicación (PWA) con funcionamiento básico sin conexión.",
  },
  {
    q: "¿Cuánto tiempo necesito al día?",
    a: "Tú decides la intensidad: desde 15 minutos diarios hasta un plan de academia intensiva. El planificador ajusta las sesiones a tu disponibilidad real y recupera los días perdidos.",
  },
];

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="divide-y divide-line rounded-xl border border-line bg-raised">
      {FAQS.map((f, i) => (
        <div key={i}>
          <button
            onClick={() => setOpen(open === i ? null : i)}
            aria-expanded={open === i}
            className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left cursor-pointer hover:bg-hover transition-colors"
          >
            <span className="font-medium text-ink">{f.q}</span>
            <ChevronDown className={cn("h-4 w-4 shrink-0 text-ink-faint transition-transform", open === i && "rotate-180")} />
          </button>
          {open === i && <p className="px-5 pb-5 text-sm leading-relaxed text-ink-soft">{f.a}</p>}
        </div>
      ))}
    </div>
  );
}
