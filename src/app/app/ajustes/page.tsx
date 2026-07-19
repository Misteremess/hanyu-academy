"use client";

import { useMounted } from "@/lib/use-mounted";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Download, Trash2 } from "lucide-react";
import { useAuth } from "@/lib/auth-context";
import { useProgress } from "@/stores/progress";
import { THEMES, useSettings } from "@/stores/settings";
import { cn } from "@/lib/utils";
import { Button, Card, Input, Modal, SectionHeader, Select, Tabs, Toggle } from "@/components/ui";

const SECTIONS = [
  { id: "cuenta", label: "Cuenta" },
  { id: "aprendizaje", label: "Aprendizaje" },
  { id: "apariencia", label: "Apariencia" },
  { id: "sonido", label: "Sonido" },
  { id: "notificaciones", label: "Notificaciones" },
  { id: "privacidad", label: "Privacidad" },
  { id: "accesibilidad", label: "Accesibilidad" },
];

export default function AjustesPage() {
  const { user, changePassword, signOut } = useAuth();
  const progress = useProgress();
  const s = useSettings();
  const router = useRouter();
  const [tab, setTab] = useState("cuenta");
  const [newPassword, setNewPassword] = useState("");
  const [passwordMsg, setPasswordMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const mounted = useMounted();
  if (!mounted) return null;

  function exportData() {
    const data = {
      exportedAt: new Date().toISOString(),
      user: { name: user?.displayName, email: user?.email },
      settings: { ...s, set: undefined, toggleWidget: undefined },
      progress: {
        xp: progress.xp, streak: progress.streak, bestStreak: progress.bestStreak,
        onboarding: progress.onboarding, placement: progress.placement,
        lessons: progress.lessons, srs: progress.srs, sessions: progress.sessions,
        achievements: progress.achievements, tasks: progress.tasks,
        gameResults: progress.gameResults, attempts: progress.attempts,
        savedWordIds: progress.savedWordIds, notes: progress.notes,
      },
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `hanyu-academy-datos-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="animate-fade-up">
      <SectionHeader seal="设" title="Ajustes" subtitle="Configura tu cuenta, tu forma de estudiar y el aspecto de la academia." />
      <Tabs tabs={SECTIONS} active={tab} onChange={setTab} className="mb-6" />

      {/* ------------------------------- Cuenta ------------------------------- */}
      {tab === "cuenta" && (
        <div className="space-y-4">
          <Card className="p-5">
            <h2 className="font-display font-semibold">Datos de la cuenta</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <Input label="Nombre" defaultValue={user?.displayName} disabled hint="El nombre se gestiona desde tu proveedor de identidad." />
              <Input label="Correo" defaultValue={user?.email} disabled />
            </div>
          </Card>

          <Card className="p-5">
            <h2 className="font-display font-semibold">Cambiar contraseña</h2>
            <form
              className="mt-4 flex flex-wrap items-end gap-3"
              onSubmit={async (e) => {
                e.preventDefault();
                setPasswordMsg(null);
                try {
                  await changePassword(newPassword);
                  setPasswordMsg({ ok: true, text: "Contraseña actualizada correctamente." });
                  setNewPassword("");
                } catch (err) {
                  setPasswordMsg({ ok: false, text: err instanceof Error ? err.message : "No se pudo cambiar." });
                }
              }}
            >
              <div className="min-w-60 flex-1">
                <Input
                  label="Nueva contraseña"
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  autoComplete="new-password"
                  placeholder="Mínimo 8 caracteres"
                />
              </div>
              <Button type="submit" disabled={newPassword.length < 8}>Actualizar</Button>
            </form>
            {passwordMsg && (
              <p role="status" className={cn("mt-3 text-sm", passwordMsg.ok ? "text-success" : "text-danger")}>
                {passwordMsg.text}
              </p>
            )}
          </Card>

          <Card className="p-5">
            <h2 className="font-display font-semibold">Tus datos</h2>
            <p className="mt-1 text-sm text-ink-soft">Descarga todo tu progreso en un archivo JSON o elimina la cuenta.</p>
            <div className="mt-4 flex flex-wrap gap-3">
              <Button variant="outline" onClick={exportData}><Download className="h-4 w-4" /> Exportar datos</Button>
              <Button variant="danger" onClick={() => setDeleteOpen(true)}><Trash2 className="h-4 w-4" /> Eliminar cuenta</Button>
            </div>
          </Card>
        </div>
      )}

      {/* ----------------------------- Aprendizaje ----------------------------- */}
      {tab === "aprendizaje" && (
        <div className="space-y-4">
          <Card className="p-5">
            <h2 className="font-display font-semibold">Objetivos</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-3">
              <Select label="Objetivo diario" value={String(s.dailyGoalMin)} onChange={(e) => s.set({ dailyGoalMin: Number(e.target.value) })}>
                {[15, 30, 45, 60, 90, 120].map((m) => <option key={m} value={m}>{m} minutos</option>)}
              </Select>
              <Select label="Palabras nuevas al día" value={String(s.newWordsPerDay)} onChange={(e) => s.set({ newWordsPerDay: Number(e.target.value) })}>
                {[4, 8, 12, 20].map((m) => <option key={m} value={m}>{m}</option>)}
              </Select>
              <Select label="Máximo de repasos por sesión" value={String(s.maxReviewsPerDay)} onChange={(e) => s.set({ maxReviewsPerDay: Number(e.target.value) })}>
                {[20, 40, 60, 100, 200].map((m) => <option key={m} value={m}>{m}</option>)}
              </Select>
            </div>
          </Card>
          <Card className="p-5">
            <h2 className="font-display font-semibold">Presentación del chino</h2>
            <div className="mt-2 divide-y divide-line">
              <Toggle label="Mostrar pinyin" description="Transcripción fonética junto a los caracteres" checked={s.showPinyin} onChange={(v) => s.set({ showPinyin: v })} />
              <Toggle label="Mostrar traducción" description="Traducción al español en diálogos y ejemplos" checked={s.showTranslation} onChange={(v) => s.set({ showTranslation: v })} />
            </div>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <Select label="Juego de caracteres" value={s.characterSet} onChange={(e) => s.set({ characterSet: e.target.value as "simplified" })}>
                <option value="simplified">Simplificados (China continental)</option>
                <option value="traditional">Tradicionales cuando existan</option>
              </Select>
              <Select label="Tamaño de hanzi" value={s.hanziSize} onChange={(e) => s.set({ hanziSize: e.target.value as "lg" })}>
                <option value="md">Normal</option>
                <option value="lg">Grande</option>
                <option value="xl">Muy grande</option>
              </Select>
            </div>
          </Card>
        </div>
      )}

      {/* ------------------------------ Apariencia ------------------------------ */}
      {tab === "apariencia" && (
        <div className="space-y-4">
          <Card className="p-5">
            <h2 className="font-display font-semibold">Tema visual</h2>
            <div className="mt-4 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
              {THEMES.map((t) => (
                <button
                  key={t.id}
                  onClick={() => s.set({ theme: t.id, focusMode: false })}
                  aria-pressed={s.theme === t.id && !s.focusMode}
                  className={cn(
                    "rounded-xl border px-4 py-3 text-left transition-colors cursor-pointer",
                    s.theme === t.id && !s.focusMode ? "border-accent bg-accent-soft" : "border-line bg-raised hover:border-line-strong"
                  )}
                >
                  <span className="block text-sm font-medium">{t.name}</span>
                  <span className="mt-0.5 block text-xs text-ink-faint">{t.description}</span>
                </button>
              ))}
            </div>
          </Card>
          <Card className="p-5">
            <h2 className="font-display font-semibold">Texto y densidad</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <Select label="Tamaño de fuente" value={s.fontSize} onChange={(e) => s.set({ fontSize: e.target.value as "md" })}>
                <option value="sm">Pequeño</option>
                <option value="md">Normal</option>
                <option value="lg">Grande</option>
                <option value="xl">Muy grande</option>
              </Select>
              <Select label="Densidad" value={s.density} onChange={(e) => s.set({ density: e.target.value as "comfortable" })}>
                <option value="comfortable">Cómoda</option>
                <option value="compact">Compacta</option>
              </Select>
            </div>
            <div className="mt-2 divide-y divide-line">
              <Toggle label="Modo concentración" description="Oculta la navegación y aplica el tema Focus" checked={s.focusMode} onChange={(v) => s.set({ focusMode: v })} />
            </div>
          </Card>
        </div>
      )}

      {/* -------------------------------- Sonido -------------------------------- */}
      {tab === "sonido" && (
        <Card className="p-5">
          <h2 className="font-display font-semibold">Audio</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <Select label="Velocidad de la voz" value={String(s.audioRate)} onChange={(e) => s.set({ audioRate: Number(e.target.value) })}>
              <option value="0.6">Lenta (0.6×)</option>
              <option value="0.85">Didáctica (0.85×)</option>
              <option value="1">Natural (1×)</option>
            </Select>
          </div>
          <div className="mt-2 divide-y divide-line">
            <Toggle label="Reproducción automática" description="Reproducir el audio al mostrar tarjetas y diálogos" checked={s.autoplayAudio} onChange={(v) => s.set({ autoplayAudio: v })} />
            <Toggle label="Efectos de sonido" description="Sonidos de acierto y error en ejercicios" checked={s.soundEffects} onChange={(v) => s.set({ soundEffects: v })} />
          </div>
          <p className="mt-4 text-xs text-ink-faint">
            La voz china procede del sintetizador de tu navegador o sistema operativo. En macOS puedes instalar voces
            de mayor calidad en Ajustes del Sistema → Accesibilidad → Contenido hablado.
          </p>
        </Card>
      )}

      {/* ---------------------------- Notificaciones ---------------------------- */}
      {tab === "notificaciones" && (
        <Card className="p-5">
          <h2 className="font-display font-semibold">Recordatorios</h2>
          <div className="mt-2 divide-y divide-line">
            <Toggle label="Recordatorio diario" description="Un aviso para no romper la racha" checked={s.dailyReminder} onChange={(v) => s.set({ dailyReminder: v })} />
            <Toggle label="Alertas de racha" description="Avisos cuando tu racha esté en peligro" checked={s.streakAlerts} onChange={(v) => s.set({ streakAlerts: v })} />
            <Toggle label="Resumen semanal" description="Balance de tu semana de estudio" checked={s.weeklySummary} onChange={(v) => s.set({ weeklySummary: v })} />
          </div>
          {s.dailyReminder && (
            <div className="mt-4 max-w-48">
              <Input label="Hora del recordatorio" type="time" value={s.reminderTime} onChange={(e) => s.set({ reminderTime: e.target.value })} />
            </div>
          )}
          <p className="mt-4 text-xs text-ink-faint">
            Los avisos se muestran dentro de la aplicación. Las notificaciones push del sistema requieren instalar la
            aplicación como PWA y conceder permiso al navegador.
          </p>
        </Card>
      )}

      {/* ------------------------------ Privacidad ------------------------------ */}
      {tab === "privacidad" && (
        <Card className="p-5">
          <h2 className="font-display font-semibold">Privacidad</h2>
          <div className="mt-2 divide-y divide-line">
            <Toggle label="Perfil público" description="Permitir que otros estudiantes vean tu perfil (función futura)" checked={s.publicProfile} onChange={(v) => s.set({ publicProfile: v })} />
            <Toggle label="Estadísticas visibles" description="Mostrar tus estadísticas en el perfil" checked={s.showStats} onChange={(v) => s.set({ showStats: v })} />
          </div>
          <p className="mt-4 text-sm text-ink-soft">
            Tus datos de aprendizaje solo se usan para personalizar tu itinerario. Puedes exportarlos o eliminarlos en
            la pestaña Cuenta. No hay analítica activada sin tu consentimiento.
          </p>
        </Card>
      )}

      {/* ----------------------------- Accesibilidad ----------------------------- */}
      {tab === "accesibilidad" && (
        <Card className="p-5">
          <h2 className="font-display font-semibold">Accesibilidad</h2>
          <div className="mt-2 divide-y divide-line">
            <Toggle label="Reducir movimiento" description="Desactiva animaciones y transiciones" checked={s.reduceMotion} onChange={(v) => s.set({ reduceMotion: v })} />
            <Toggle label="Alto contraste" description="Usa el tema Focus, optimizado para contraste" checked={s.highContrast} onChange={(v) => { s.set({ highContrast: v, ...(v ? { theme: "focus" as const } : {}) }); }} />
          </div>
          <ul className="mt-4 space-y-1 text-sm text-ink-soft">
            <li>· Toda la aplicación es navegable por teclado (Tab y flechas en las lecciones).</li>
            <li>· Los audios tienen su texto siempre visible como transcripción.</li>
            <li>· Los tamaños de fuente y hanzi se ajustan en Apariencia y Aprendizaje.</li>
          </ul>
        </Card>
      )}

      {/* Delete account modal */}
      <Modal open={deleteOpen} onClose={() => setDeleteOpen(false)} title="Eliminar cuenta">
        <p className="text-sm text-ink-soft">
          Se borrará todo tu progreso local: lecciones, repasos, logros y notas. Esta acción no se puede deshacer.
        </p>
        <div className="mt-5 flex justify-end gap-3">
          <Button variant="outline" onClick={() => setDeleteOpen(false)}>Cancelar</Button>
          <Button
            variant="danger"
            onClick={async () => {
              progress.resetAll();
              await signOut();
              router.push("/");
            }}
          >
            Eliminar definitivamente
          </Button>
        </div>
      </Modal>
    </div>
  );
}
