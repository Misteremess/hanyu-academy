"use client";

import { useState } from "react";
import { Volume2, Check, X as XIcon } from "lucide-react";
import { speak } from "@/lib/audio";
import { cn } from "@/lib/utils";

/** Interactive mini-lesson embedded in the landing hero. */
export function LandingDemo() {
  const [step, setStep] = useState<"listen" | "answer" | "done">("listen");
  const [picked, setPicked] = useState<string | null>(null);

  const options = [
    { id: "t1", label: "1.er tono", desc: "alto y plano" },
    { id: "t2", label: "2.º tono", desc: "ascendente" },
    { id: "t3", label: "3.er tono", desc: "baja y sube" },
    { id: "t4", label: "4.º tono", desc: "descendente" },
  ];
  const correct = "t3";

  return (
    <div className="w-full max-w-sm rounded-xl border border-line bg-raised/95 p-5 shadow-[var(--shadow)] backdrop-blur">
      <div className="flex items-center justify-between">
        <p className="text-xs font-medium uppercase tracking-widest text-ink-faint">Lección de muestra · Tonos</p>
        <span className="seal-mark h-6 w-6 text-xs">音</span>
      </div>

      <div className="mt-4 flex items-center gap-4">
        <p className="hanzi text-6xl leading-none" lang="zh-CN">马</p>
        <div>
          <p className="text-xl font-medium tone-3">mǎ</p>
          <p className="text-sm text-ink-faint">caballo</p>
        </div>
        <button
          onClick={() => {
            speak("马");
            setStep((s) => (s === "listen" ? "answer" : s));
          }}
          aria-label="Escuchar pronunciación"
          className="ml-auto flex h-11 w-11 items-center justify-center rounded-full bg-accent text-accent-ink hover:bg-accent-strong transition-colors cursor-pointer"
        >
          <Volume2 className="h-5 w-5" />
        </button>
      </div>

      <p className="mt-4 text-sm text-ink-soft">
        {step === "listen" && "Pulsa el altavoz y escucha la sílaba."}
        {step === "answer" && "¿Qué tono has oído?"}
        {step === "done" && (picked === correct ? "Exacto: mǎ baja y vuelve a subir. Así funciona cada ejercicio." : "Era el tercer tono: baja y vuelve a subir. En la academia lo entrenarás hasta dominarlo.")}
      </p>

      <div className="mt-3 grid grid-cols-2 gap-2">
        {options.map((o) => {
          const isPicked = picked === o.id;
          const showResult = step === "done";
          return (
            <button
              key={o.id}
              disabled={step === "done"}
              onClick={() => {
                setPicked(o.id);
                setStep("done");
              }}
              className={cn(
                "rounded-lg border px-3 py-2 text-left text-sm transition-colors cursor-pointer disabled:cursor-default",
                showResult && o.id === correct && "border-success bg-accent-soft",
                showResult && isPicked && o.id !== correct && "border-danger",
                !showResult && "border-line hover:border-line-strong hover:bg-hover"
              )}
            >
              <span className="flex items-center justify-between font-medium">
                {o.label}
                {showResult && o.id === correct && <Check className="h-4 w-4 text-success" />}
                {showResult && isPicked && o.id !== correct && <XIcon className="h-4 w-4 text-danger" />}
              </span>
              <span className="text-xs text-ink-faint">{o.desc}</span>
            </button>
          );
        })}
      </div>

      {step === "done" && (
        <button
          onClick={() => {
            setPicked(null);
            setStep("listen");
          }}
          className="mt-3 text-xs font-medium text-accent hover:underline cursor-pointer"
        >
          Probar otra vez
        </button>
      )}
    </div>
  );
}
