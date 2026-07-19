"use client";

import { useMounted } from "@/lib/use-mounted";
import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { CONVERSATIONS } from "@/data/conversations";
import { Badge, HskBadge, SectionHeader } from "@/components/ui";

export default function ConversacionesPage() {
  const mounted = useMounted();
  if (!mounted) return null;

  return (
    <div className="animate-fade-up">
      <SectionHeader
        seal="谈"
        title="Conversaciones"
        subtitle="Escenarios reales con elección de respuesta y feedback sobre lo que suena natural."
      />
      <div className="grid gap-3 md:grid-cols-2">
        {CONVERSATIONS.map((c) => (
          <Link key={c.id} href={`/app/conversaciones/${c.id}`} className="rounded-xl border border-line bg-raised p-5 transition-colors hover:border-accent">
            <div className="flex items-start justify-between gap-2">
              <h2 className="font-display font-semibold">{c.title}</h2>
              <HskBadge hsk={c.hsk} />
            </div>
            <p className="mt-1 text-sm text-ink-soft">{c.context}</p>
            <div className="mt-3 flex gap-2 text-xs">
              <Badge>{c.formality === "formal" ? "Formal" : c.formality === "informal" ? "Informal" : "Neutro"}</Badge>
              <Badge><MessageCircle className="h-3 w-3" /> {c.turns.filter((t) => t.speaker === "user").length} intervenciones</Badge>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
