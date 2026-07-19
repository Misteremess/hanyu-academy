"use client";

import { useMounted } from "@/lib/use-mounted";
import { useMemo, useState } from "react";
import { Download, ShieldAlert, Upload } from "lucide-react";
import { useAuth } from "@/lib/auth-context";
import { COURSE, LESSONS, LEVELS, UNITS } from "@/data/curriculum";
import { VOCABULARY } from "@/data/vocabulary";
import { CHARACTERS } from "@/data/characters";
import { GRAMMAR_POINTS } from "@/data/grammar";
import { READINGS } from "@/data/readings";
import { CONVERSATIONS } from "@/data/conversations";
import { ASSESSMENTS } from "@/data/assessments";
import { ACHIEVEMENTS } from "@/data/achievements";
import { Badge, Button, Card, EmptyState, SectionHeader, StatCard, Tabs } from "@/components/ui";

const DATASETS = {
  lecciones: { label: "Lecciones", data: LESSONS },
  vocabulario: { label: "Vocabulario", data: VOCABULARY },
  caracteres: { label: "Caracteres", data: CHARACTERS },
  gramatica: { label: "Gramática", data: GRAMMAR_POINTS },
  lecturas: { label: "Lecturas", data: READINGS },
  conversaciones: { label: "Conversaciones", data: CONVERSATIONS },
  evaluaciones: { label: "Evaluaciones", data: ASSESSMENTS },
  logros: { label: "Logros", data: ACHIEVEMENTS },
} as const;

type DatasetKey = keyof typeof DATASETS;

export default function AdminPage() {
  const { user } = useAuth();
  const [tab, setTab] = useState<DatasetKey>("lecciones");
  const mounted = useMounted();

  const rows = useMemo(() => DATASETS[tab].data as unknown as Record<string, unknown>[], [tab]);

  if (!mounted) return null;

  if (user?.role !== "admin") {
    return (
      <EmptyState
        icon={<ShieldAlert className="h-10 w-10" />}
        title="Acceso restringido"
        description="Esta sección requiere el rol de administrador. En modo local puedes entrar con admin@hanyu.academy / hanyu-demo."
      />
    );
  }

  function exportDataset() {
    const blob = new Blob([JSON.stringify(DATASETS[tab].data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `hanyu-${tab}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="animate-fade-up">
      <SectionHeader
        seal="管"
        title="Panel administrativo"
        subtitle={`${COURSE.title} · gestión de contenido`}
        action={<Badge tone="danger">Rol: administrador</Badge>}
      />

      <div className="mb-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard label="Niveles" value={LEVELS.length} />
        <StatCard label="Unidades" value={UNITS.length} />
        <StatCard label="Lecciones" value={LESSONS.length} />
        <StatCard label="Palabras" value={VOCABULARY.length} />
      </div>

      <Tabs
        tabs={Object.entries(DATASETS).map(([id, d]) => ({ id, label: `${d.label} (${d.data.length})` }))}
        active={tab}
        onChange={(id) => setTab(id as DatasetKey)}
        className="mb-4"
      />

      <div className="mb-4 flex gap-2">
        <Button variant="outline" size="sm" onClick={exportDataset}>
          <Download className="h-4 w-4" /> Exportar JSON
        </Button>
        <Button variant="outline" size="sm" disabled title="La importación escribe en Firestore y requiere el backend conectado">
          <Upload className="h-4 w-4" /> Importar (requiere Firestore)
        </Button>
      </div>

      <Card className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-line text-left text-xs text-ink-faint">
              <th className="px-4 py-2.5 font-medium">ID</th>
              <th className="px-4 py-2.5 font-medium">Título / contenido</th>
              <th className="hidden px-4 py-2.5 font-medium sm:table-cell">Detalle</th>
              <th className="px-4 py-2.5 font-medium">Estado</th>
            </tr>
          </thead>
          <tbody>
            {rows.slice(0, 100).map((row, i) => {
              const id = String(row.id ?? i);
              const title = String(row.title ?? row.hanzi ?? row.char ?? "—");
              const detail = String(row.subtitle ?? row.translation ?? row.meaning ?? row.pattern ?? row.description ?? "").slice(0, 60);
              return (
                <tr key={id} className="border-b border-line last:border-0 hover:bg-hover">
                  <td className="px-4 py-2 font-mono text-xs text-ink-faint">{id}</td>
                  <td className="hanzi px-4 py-2" lang="zh-CN">{title}</td>
                  <td className="hidden px-4 py-2 text-ink-soft sm:table-cell">{detail}</td>
                  <td className="px-4 py-2"><Badge tone="success">Publicado</Badge></td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </Card>
      <p className="mt-3 text-xs text-ink-faint">
        El contenido se sirve desde los archivos seed versionados en el repositorio. Con Firestore conectado, este panel
        pasa a leer y escribir las colecciones remotas (crear, duplicar, publicar y despublicar).
      </p>
    </div>
  );
}
