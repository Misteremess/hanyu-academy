"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import {
  Award,
  BarChart3,
  BookOpen,
  BookOpenCheck,
  Brain,
  Calendar,
  ClipboardList,
  Ear,
  GraduationCap,
  Home,
  Languages,
  Library,
  LogOut,
  MessageCircle,
  Mic,
  MoreHorizontal,
  PenLine,
  PenTool,
  Play,
  Settings,
  Sparkles,
  Type,
  User,
  X,
} from "lucide-react";
import { useAuth } from "@/lib/auth-context";
import { useProgress } from "@/stores/progress";
import { useSettings } from "@/stores/settings";
import { cn } from "@/lib/utils";
import { Spinner } from "@/components/ui";
import { OfflineBanner } from "@/components/app/offline-banner";

interface NavItem {
  href: string;
  label: string;
  icon: typeof Home;
}

const NAV_MAIN: NavItem[] = [
  { href: "/app", label: "Inicio", icon: Home },
  { href: "/app/aprender", label: "Aprender", icon: Play },
  { href: "/app/programa", label: "Programa", icon: GraduationCap },
  { href: "/app/repasar", label: "Repasar", icon: Brain },
];

const NAV_CONTENT: NavItem[] = [
  { href: "/app/vocabulario", label: "Vocabulario", icon: BookOpen },
  { href: "/app/caracteres", label: "Caracteres", icon: Type },
  { href: "/app/gramatica", label: "Gramática", icon: BookOpenCheck },
  { href: "/app/listening", label: "Listening", icon: Ear },
  { href: "/app/speaking", label: "Speaking", icon: Mic },
  { href: "/app/reading", label: "Reading", icon: Library },
  { href: "/app/writing", label: "Writing", icon: PenLine },
  { href: "/app/conversaciones", label: "Conversaciones", icon: MessageCircle },
];

const NAV_TOOLS: NavItem[] = [
  { href: "/app/tutor", label: "Tutor", icon: Languages },
  { href: "/app/minijuegos", label: "Minijuegos", icon: Sparkles },
  { href: "/app/tareas", label: "Tareas", icon: ClipboardList },
  { href: "/app/calendario", label: "Calendario", icon: Calendar },
  { href: "/app/evaluaciones", label: "Evaluaciones", icon: PenTool },
  { href: "/app/progreso", label: "Progreso", icon: BarChart3 },
  { href: "/app/biblioteca", label: "Biblioteca", icon: Library },
  { href: "/app/logros", label: "Logros", icon: Award },
];

const NAV_USER: NavItem[] = [
  { href: "/app/perfil", label: "Perfil", icon: User },
  { href: "/app/ajustes", label: "Ajustes", icon: Settings },
];

function NavLink({ item, onClick }: { item: NavItem; onClick?: () => void }) {
  const pathname = usePathname();
  const active = item.href === "/app" ? pathname === "/app" : pathname.startsWith(item.href);
  return (
    <Link
      href={item.href}
      onClick={onClick}
      aria-current={active ? "page" : undefined}
      className={cn(
        "flex items-center gap-2.5 rounded-lg px-3 py-1.5 text-sm transition-colors",
        active ? "bg-accent-soft font-medium text-accent" : "text-ink-soft hover:bg-hover hover:text-ink"
      )}
    >
      <item.icon className="h-4 w-4 shrink-0" aria-hidden />
      {item.label}
    </Link>
  );
}

export function AppShell({ children }: { children: ReactNode }) {
  const { user, loading, signOut } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const onboarding = useProgress((s) => s.onboarding);
  const focusMode = useSettings((s) => s.focusMode);
  const [moreOpen, setMoreOpen] = useState(false);

  const inOnboarding = pathname.startsWith("/app/onboarding") || pathname.startsWith("/app/prueba-nivel");

  useEffect(() => {
    if (!loading && !user) router.replace("/login");
  }, [loading, user, router]);

  useEffect(() => {
    if (!loading && user && !onboarding.completed && !inOnboarding) {
      router.replace("/app/onboarding");
    }
  }, [loading, user, onboarding.completed, inOnboarding, router]);

  // Close the mobile sheet whenever the route changes (state adjusted during render).
  const [prevPathname, setPrevPathname] = useState(pathname);
  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setMoreOpen(false);
  }

  if (loading || !user) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-bg">
        <Spinner />
      </div>
    );
  }

  if (inOnboarding) {
    return <div className="min-h-screen bg-bg">{children}</div>;
  }

  return (
    <div className="min-h-screen bg-bg">
      <OfflineBanner />
      {/* Desktop sidebar */}
      {!focusMode && (
        <aside className="fixed inset-y-0 left-0 z-30 hidden w-60 flex-col border-r border-line bg-raised lg:flex">
          <Link href="/app" className="flex items-center gap-2.5 px-5 py-5" aria-label="Inicio">
            <span className="seal-mark h-8 w-8 text-base">汉</span>
            <span className="font-display font-bold">HanYu Academy</span>
          </Link>
          <nav className="flex-1 space-y-5 overflow-y-auto px-3 pb-4" aria-label="Navegación de la aplicación">
            <div className="space-y-0.5">{NAV_MAIN.map((i) => <NavLink key={i.href} item={i} />)}</div>
            <div>
              <p className="px-3 pb-1 text-[11px] font-semibold uppercase tracking-wider text-ink-faint">Estudio</p>
              <div className="space-y-0.5">{NAV_CONTENT.map((i) => <NavLink key={i.href} item={i} />)}</div>
            </div>
            <div>
              <p className="px-3 pb-1 text-[11px] font-semibold uppercase tracking-wider text-ink-faint">Herramientas</p>
              <div className="space-y-0.5">{NAV_TOOLS.map((i) => <NavLink key={i.href} item={i} />)}</div>
            </div>
            <div className="border-t border-line pt-3">
              <div className="space-y-0.5">
                {NAV_USER.map((i) => <NavLink key={i.href} item={i} />)}
                <button
                  onClick={async () => {
                    await signOut();
                    router.push("/");
                  }}
                  className="flex w-full items-center gap-2.5 rounded-lg px-3 py-1.5 text-sm text-ink-soft transition-colors hover:bg-hover hover:text-ink cursor-pointer"
                >
                  <LogOut className="h-4 w-4" aria-hidden /> Cerrar sesión
                </button>
              </div>
            </div>
          </nav>
        </aside>
      )}

      {/* Main content */}
      <div className={cn(!focusMode && "lg:pl-60")}>
        <main className="mx-auto min-h-screen max-w-6xl px-4 pb-24 pt-6 sm:px-6 lg:pb-10">{children}</main>
      </div>

      {/* Mobile bottom nav */}
      {!focusMode && (
        <nav
          className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-raised/95 backdrop-blur lg:hidden"
          aria-label="Navegación inferior"
        >
          <div className="grid grid-cols-5">
            {NAV_MAIN.map((item) => {
              const active = item.href === "/app" ? pathname === "/app" : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "flex flex-col items-center gap-0.5 py-2.5 text-[10px] font-medium",
                    active ? "text-accent" : "text-ink-faint"
                  )}
                >
                  <item.icon className="h-5 w-5" aria-hidden />
                  {item.label}
                </Link>
              );
            })}
            <button
              onClick={() => setMoreOpen(true)}
              className="flex flex-col items-center gap-0.5 py-2.5 text-[10px] font-medium text-ink-faint cursor-pointer"
              aria-label="Más secciones"
              aria-expanded={moreOpen}
            >
              <MoreHorizontal className="h-5 w-5" aria-hidden />
              Más
            </button>
          </div>
        </nav>
      )}

      {/* Mobile "more" sheet */}
      {moreOpen && (
        <div className="fixed inset-0 z-40 bg-black/50 lg:hidden" onClick={(e) => e.target === e.currentTarget && setMoreOpen(false)}>
          <div className="absolute inset-x-0 bottom-0 max-h-[75vh] overflow-y-auto rounded-t-2xl border-t border-line bg-raised p-5 animate-fade-up">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="font-display font-semibold">Todas las secciones</h2>
              <button onClick={() => setMoreOpen(false)} aria-label="Cerrar" className="p-1.5 cursor-pointer">
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="grid grid-cols-2 gap-1">
              {[...NAV_CONTENT, ...NAV_TOOLS, ...NAV_USER].map((i) => (
                <NavLink key={i.href} item={i} onClick={() => setMoreOpen(false)} />
              ))}
              <button
                onClick={async () => {
                  await signOut();
                  router.push("/");
                }}
                className="flex items-center gap-2.5 rounded-lg px-3 py-1.5 text-sm text-ink-soft hover:bg-hover cursor-pointer"
              >
                <LogOut className="h-4 w-4" aria-hidden /> Cerrar sesión
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
