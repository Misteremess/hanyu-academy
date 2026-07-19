"use client";

import { useMounted } from "@/lib/use-mounted";
import { useMemo } from "react";
import { Award, Bell, ClipboardList, Flame } from "lucide-react";
import { useProgress } from "@/stores/progress";
import { useSettings } from "@/stores/settings";
import { ACHIEVEMENTS } from "@/data/achievements";
import { dueCards } from "@/lib/derived";
import { todayISO } from "@/lib/utils";
import { Card, EmptyState, SectionHeader } from "@/components/ui";

interface Notice {
  id: string;
  icon: typeof Bell;
  title: string;
  body: string;
  at?: string;
}

export default function NotificacionesPage() {
  const progress = useProgress();
  const settings = useSettings();
  const mounted = useMounted();

  const notices = useMemo<Notice[]>(() => {
    const out: Notice[] = [];
    const due = dueCards(progress.srs);
    const today = todayISO();

    if (due.length > 0) {
      out.push({ id: "due", icon: Bell, title: `${due.length} repasos pendientes`, body: "Tu memoria agradecerá una sesión corta hoy." });
    }
    const overdue = progress.tasks.filter((t) => t.status !== "done" && t.dueDate < today);
    if (overdue.length > 0) {
      out.push({ id: "overdue", icon: ClipboardList, title: `${overdue.length} tareas atrasadas`, body: "Reprográmalas o complétalas desde la sección Tareas." });
    }
    if (settings.streakAlerts && progress.streak > 0 && progress.lastStudyDate !== today) {
      out.push({ id: "streak", icon: Flame, title: `Tu racha de ${progress.streak} días está en juego`, body: "Estudia al menos unos minutos hoy para mantenerla." });
    }
    for (const [id, at] of Object.entries(progress.achievements).sort((a, b) => b[1].localeCompare(a[1])).slice(0, 10)) {
      const a = ACHIEVEMENTS.find((x) => x.id === id);
      if (a) out.push({ id: `ach-${id}`, icon: Award, title: `Logro conseguido: ${a.title}`, body: `${a.description} (+${a.xp} XP)`, at });
    }
    return out;
  }, [progress, settings.streakAlerts]);

  if (!mounted) return null;

  return (
    <div className="mx-auto max-w-2xl animate-fade-up">
      <SectionHeader seal="讯" title="Notificaciones" subtitle="Avisos de tu actividad académica." />
      {notices.length === 0 ? (
        <EmptyState icon={<Bell className="h-10 w-10" />} title="Todo al día" description="No hay avisos pendientes. 安心学习 — estudia tranquilo." />
      ) : (
        <div className="space-y-2.5">
          {notices.map((n) => (
            <Card key={n.id} className="flex items-start gap-3.5 p-4">
              <n.icon className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden />
              <div>
                <p className="font-medium">{n.title}</p>
                <p className="text-sm text-ink-soft">{n.body}</p>
                {n.at && <p className="mt-0.5 text-xs text-ink-faint">{new Date(n.at).toLocaleDateString("es", { day: "numeric", month: "long" })}</p>}
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
