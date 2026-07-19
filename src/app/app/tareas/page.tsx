"use client";

import { useMounted } from "@/lib/use-mounted";
import Link from "next/link";
import { useMemo, useState } from "react";
import { CheckCircle2, Circle, ClipboardList, Plus, Trash2 } from "lucide-react";
import { useProgress } from "@/stores/progress";
import { todayISO } from "@/lib/utils";
import { SKILL_LABELS, type Skill, type StudyTask } from "@/types";
import { Badge, Button, Card, EmptyState, Input, Modal, SectionHeader, Select, Tabs, Textarea } from "@/components/ui";

export default function TareasPage() {
  const progress = useProgress();
  const [tab, setTab] = useState("pending");
  const [createOpen, setCreateOpen] = useState(false);
  const mounted = useMounted();

  const today = todayISO();
  const enriched = useMemo(
    () =>
      progress.tasks.map((t) =>
        t.status === "pending" && t.dueDate < today ? { ...t, status: "overdue" as const } : t
      ),
    [progress.tasks, today]
  );

  const filtered = enriched
    .filter((t) => {
      if (tab === "pending") return t.status === "pending" || t.status === "in-progress";
      if (tab === "overdue") return t.status === "overdue";
      if (tab === "done") return t.status === "done";
      return true;
    })
    .sort((a, b) => a.dueDate.localeCompare(b.dueDate));

  if (!mounted) return null;

  return (
    <div className="animate-fade-up">
      <SectionHeader
        seal="务"
        title="Tareas"
        subtitle="Tu plan de trabajo: deberes generados por el planificador y tareas propias."
        action={
          <Button onClick={() => setCreateOpen(true)}>
            <Plus className="h-4 w-4" /> Nueva tarea
          </Button>
        }
      />

      <Tabs
        tabs={[
          { id: "pending", label: `Pendientes (${enriched.filter((t) => t.status === "pending" || t.status === "in-progress").length})` },
          { id: "overdue", label: `Atrasadas (${enriched.filter((t) => t.status === "overdue").length})` },
          { id: "done", label: "Completadas" },
          { id: "all", label: "Todas" },
        ]}
        active={tab}
        onChange={setTab}
        className="mb-5"
      />

      {filtered.length === 0 ? (
        <EmptyState
          icon={<ClipboardList className="h-10 w-10" />}
          title={tab === "done" ? "Aún no has completado tareas" : "Nada por aquí"}
          description={tab === "overdue" ? "Sin tareas atrasadas. Así se hace." : "Crea una tarea o completa la prueba de nivel para generar tu plan."}
          action={<Button variant="outline" onClick={() => setCreateOpen(true)}><Plus className="h-4 w-4" /> Crear tarea</Button>}
        />
      ) : (
        <div className="space-y-2.5">
          {filtered.map((t) => (
            <Card key={t.id} className="flex items-center gap-3.5 p-4">
              <button
                onClick={() =>
                  progress.updateTask(t.id, {
                    status: t.status === "done" ? "pending" : "done",
                    completedAt: t.status === "done" ? undefined : new Date().toISOString(),
                  })
                }
                aria-label={t.status === "done" ? "Marcar como pendiente" : "Marcar como completada"}
                className="shrink-0 cursor-pointer"
              >
                {t.status === "done" ? (
                  <CheckCircle2 className="h-6 w-6 text-success" />
                ) : (
                  <Circle className="h-6 w-6 text-ink-faint hover:text-accent" />
                )}
              </button>
              <div className="min-w-0 flex-1">
                <p className={t.status === "done" ? "font-medium line-through text-ink-faint" : "font-medium"}>
                  {t.linkedRoute ? (
                    <Link href={t.linkedRoute} className="hover:text-accent hover:underline">{t.title}</Link>
                  ) : (
                    t.title
                  )}
                </p>
                <p className="truncate text-xs text-ink-faint">{t.description}</p>
                <div className="mt-1.5 flex flex-wrap items-center gap-1.5 text-xs">
                  <Badge tone={t.status === "overdue" ? "danger" : "neutral"}>
                    {new Date(t.dueDate + "T12:00:00").toLocaleDateString("es", { weekday: "short", day: "numeric", month: "short" })}
                  </Badge>
                  <Badge>{SKILL_LABELS[t.skill]}</Badge>
                  <Badge>{t.estimatedMin} min</Badge>
                  <Badge tone={t.priority === "high" ? "danger" : t.priority === "medium" ? "warn" : "neutral"}>
                    {t.priority === "high" ? "Alta" : t.priority === "medium" ? "Media" : "Baja"}
                  </Badge>
                </div>
              </div>
              <div className="flex shrink-0 items-center gap-1">
                {t.status !== "done" && (
                  <Select
                    aria-label="Reprogramar tarea"
                    value=""
                    onChange={(e) => {
                      if (!e.target.value) return;
                      const d = new Date();
                      d.setDate(d.getDate() + Number(e.target.value));
                      progress.updateTask(t.id, { dueDate: d.toISOString().slice(0, 10), status: "pending" });
                    }}
                    className="w-28 text-xs"
                  >
                    <option value="">Reprogramar…</option>
                    <option value="0">Hoy</option>
                    <option value="1">Mañana</option>
                    <option value="3">En 3 días</option>
                    <option value="7">En 1 semana</option>
                  </Select>
                )}
                <button
                  onClick={() => progress.removeTask(t.id)}
                  aria-label="Eliminar tarea"
                  className="rounded-lg p-2 text-ink-faint hover:bg-hover hover:text-danger cursor-pointer"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </Card>
          ))}
        </div>
      )}

      <CreateTaskModal open={createOpen} onClose={() => setCreateOpen(false)} onCreate={(t) => progress.addTask(t)} />
    </div>
  );
}

function CreateTaskModal({ open, onClose, onCreate }: { open: boolean; onClose: () => void; onCreate: (t: StudyTask) => void }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [skill, setSkill] = useState<Skill>("vocabulary");
  const [dueDate, setDueDate] = useState(todayISO());
  const [estimatedMin, setEstimatedMin] = useState("20");
  const [priority, setPriority] = useState<StudyTask["priority"]>("medium");

  return (
    <Modal open={open} onClose={onClose} title="Nueva tarea">
      <form
        className="space-y-4"
        onSubmit={(e) => {
          e.preventDefault();
          onCreate({
            id: `task-${Date.now()}`,
            title,
            description,
            skill,
            type: "lesson",
            dueDate,
            estimatedMin: Number(estimatedMin),
            priority,
            status: "pending",
            createdAt: new Date().toISOString(),
          });
          setTitle("");
          setDescription("");
          onClose();
        }}
      >
        <Input label="Título" value={title} onChange={(e) => setTitle(e.target.value)} required placeholder="Ej.: Repasar los números" />
        <Textarea label="Descripción" value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Detalles opcionales…" />
        <div className="grid grid-cols-2 gap-3">
          <Select label="Habilidad" value={skill} onChange={(e) => setSkill(e.target.value as Skill)}>
            {Object.entries(SKILL_LABELS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
          </Select>
          <Input label="Fecha" type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} required />
          <Select label="Duración" value={estimatedMin} onChange={(e) => setEstimatedMin(e.target.value)}>
            <option value="10">10 min</option>
            <option value="20">20 min</option>
            <option value="30">30 min</option>
            <option value="60">1 hora</option>
          </Select>
          <Select label="Prioridad" value={priority} onChange={(e) => setPriority(e.target.value as StudyTask["priority"]) }>
            <option value="low">Baja</option>
            <option value="medium">Media</option>
            <option value="high">Alta</option>
          </Select>
        </div>
        <Button type="submit" className="w-full" disabled={!title.trim()}>Crear tarea</Button>
      </form>
    </Modal>
  );
}
