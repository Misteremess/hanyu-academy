"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { useAuth } from "@/lib/auth-context";
import { Button } from "@/components/ui";

const NAV = [
  { href: "/#metodologia", label: "Metodología" },
  { href: "/#programa", label: "Programa" },
  { href: "/#modulos", label: "Módulos" },
  { href: "/#faq", label: "FAQ" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const { user } = useAuth();

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5" aria-label="HanYu Academy, inicio">
          <span className="seal-mark h-9 w-9 text-lg">汉</span>
          <span className="font-display text-lg font-bold tracking-tight">HanYu Academy</span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex" aria-label="Navegación principal">
          {NAV.map((item) => (
            <Link key={item.href} href={item.href} className="text-sm text-ink-soft hover:text-ink transition-colors">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          {user ? (
            <Link href="/app">
              <Button size="sm">Ir a mi academia</Button>
            </Link>
          ) : (
            <>
              <Link href="/login" className="text-sm font-medium text-ink-soft hover:text-ink">
                Iniciar sesión
              </Link>
              <Link href="/registro">
                <Button size="sm">Empezar gratis</Button>
              </Link>
            </>
          )}
        </div>

        <button
          className="p-2 md:hidden cursor-pointer"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <nav className="border-t border-line bg-bg px-4 py-4 md:hidden" aria-label="Navegación móvil">
          <div className="flex flex-col gap-3">
            {NAV.map((item) => (
              <Link key={item.href} href={item.href} onClick={() => setOpen(false)} className="py-1.5 text-sm text-ink-soft">
                {item.label}
              </Link>
            ))}
            <div className="mt-2 flex flex-col gap-2 border-t border-line pt-4">
              {user ? (
                <Link href="/app" onClick={() => setOpen(false)}>
                  <Button className="w-full">Ir a mi academia</Button>
                </Link>
              ) : (
                <>
                  <Link href="/login" onClick={() => setOpen(false)}>
                    <Button variant="outline" className="w-full">Iniciar sesión</Button>
                  </Link>
                  <Link href="/registro" onClick={() => setOpen(false)}>
                    <Button className="w-full">Empezar gratis</Button>
                  </Link>
                </>
              )}
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
