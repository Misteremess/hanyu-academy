"use client";

import { useMounted } from "@/lib/use-mounted";
import { useEffect, useRef, useState } from "react";
import { Send } from "lucide-react";
import { TUTOR_PERSONAS, TUTOR_SUGGESTIONS, tutorRespond, type TutorMessage } from "@/data/tutor";
import { useProgress } from "@/stores/progress";
import { cn } from "@/lib/utils";
import { Button, Card, SectionHeader } from "@/components/ui";

export default function TutorPage() {
  const progress = useProgress();
  const [personaId, setPersonaId] = useState("patient");
  // Conversations are kept per persona so switching tutors preserves each chat.
  const [chats, setChats] = useState<Record<string, TutorMessage[]>>({});
  const [input, setInput] = useState("");
  const [thinking, setThinking] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const mounted = useMounted();

  const persona = TUTOR_PERSONAS.find((p) => p.id === personaId)!;
  const messages: TutorMessage[] = chats[personaId] ?? [{ role: "tutor", content: persona.greeting, at: "" }];

  const appendMessage = (pid: string, greeting: string, msg: TutorMessage) =>
    setChats((c) => ({
      ...c,
      [pid]: [...(c[pid] ?? [{ role: "tutor", content: greeting, at: "" }]), msg],
    }));

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages.length, thinking]);

  function send(text: string) {
    const trimmed = text.trim();
    if (!trimmed || thinking) return;
    appendMessage(personaId, persona.greeting, { role: "user", content: trimmed, at: new Date().toISOString() });
    setInput("");
    setThinking(true);
    setTimeout(() => {
      const reply = tutorRespond(personaId, trimmed);
      appendMessage(personaId, persona.greeting, { role: "tutor", content: reply, at: new Date().toISOString() });
      setThinking(false);
      progress.logStudy(1, "grammar", 2);
    }, 750);
  }

  if (!mounted) return null;

  return (
    <div className="animate-fade-up">
      <SectionHeader
        seal="师"
        title="Tu profesor"
        subtitle="Cinco tutores, cinco estilos. Pregunta gramática, vocabulario, tonos o pide un plan."
      />

      {/* Persona selector */}
      <div className="mb-5 flex gap-2 overflow-x-auto pb-1" role="tablist" aria-label="Elegir tutor">
        {TUTOR_PERSONAS.map((p) => (
          <button
            key={p.id}
            role="tab"
            aria-selected={personaId === p.id}
            onClick={() => setPersonaId(p.id)}
            className={cn(
              "flex shrink-0 items-center gap-2.5 rounded-xl border px-3.5 py-2.5 text-left transition-colors cursor-pointer",
              personaId === p.id ? "border-accent bg-accent-soft" : "border-line bg-raised hover:border-line-strong"
            )}
          >
            <span className="seal-mark h-9 w-9 text-base">{p.seal}</span>
            <span>
              <span className="block text-sm font-medium">{p.name}</span>
              <span className="block text-[11px] text-ink-faint">{p.role}</span>
            </span>
          </button>
        ))}
      </div>

      <Card className="flex h-[55vh] flex-col">
        <div className="flex-1 space-y-4 overflow-y-auto p-5" aria-live="polite">
          {messages.map((m, i) => (
            <div key={i} className={cn("flex", m.role === "user" ? "justify-end" : "justify-start")}>
              {m.role === "tutor" && <span className="seal-mark mr-2.5 h-8 w-8 shrink-0 self-end text-sm">{persona.seal}</span>}
              <div
                className={cn(
                  "max-w-[85%] whitespace-pre-wrap rounded-2xl px-4 py-2.5 text-sm leading-relaxed",
                  m.role === "user" ? "bg-accent text-accent-ink" : "border border-line bg-sunken/50 text-ink"
                )}
              >
                {m.content}
              </div>
            </div>
          ))}
          {thinking && (
            <div className="flex items-center gap-2.5">
              <span className="seal-mark h-8 w-8 text-sm">{persona.seal}</span>
              <span className="text-sm text-ink-faint animate-pulse">escribiendo…</span>
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        <div className="border-t border-line p-3">
          <div className="mb-2 flex gap-1.5 overflow-x-auto pb-1">
            {TUTOR_SUGGESTIONS.map((s) => (
              <button
                key={s}
                onClick={() => send(s)}
                className="shrink-0 rounded-full border border-line bg-raised px-3 py-1 text-xs text-ink-soft hover:border-accent hover:text-accent cursor-pointer"
              >
                {s}
              </button>
            ))}
          </div>
          <form
            className="flex gap-2"
            onSubmit={(e) => {
              e.preventDefault();
              send(input);
            }}
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={`Pregunta a ${persona.name}…`}
              aria-label="Escribe tu pregunta al tutor"
              className="flex-1 rounded-[var(--radius)] border border-line bg-raised px-3.5 py-2.5 text-sm placeholder:text-ink-faint focus:border-accent focus:outline-none"
            />
            <Button type="submit" disabled={!input.trim() || thinking} aria-label="Enviar">
              <Send className="h-4 w-4" />
            </Button>
          </form>
        </div>
      </Card>

      <p className="mt-3 text-xs text-ink-faint">
        El tutor responde desde la base de conocimiento del curso. La arquitectura admite conectar modelos de lenguaje
        externos (locales o de terceros) sin cambiar la interfaz.
      </p>
    </div>
  );
}
