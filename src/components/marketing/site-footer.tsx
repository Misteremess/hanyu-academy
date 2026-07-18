import Link from "next/link";

const COLUMNS = [
  {
    title: "Producto",
    links: [
      { href: "/#metodologia", label: "Metodología" },
      { href: "/#programa", label: "Itinerario HSK" },
      { href: "/#modulos", label: "Módulos" },
      { href: "/#temas", label: "Temas visuales" },
      { href: "/registro", label: "Crear cuenta" },
    ],
  },
  {
    title: "Aprendizaje",
    links: [
      { href: "/registro", label: "Prueba de nivel" },
      { href: "/#pronunciacion", label: "Pronunciación" },
      { href: "/#escritura", label: "Escritura de caracteres" },
      { href: "/#srs", label: "Repetición espaciada" },
    ],
  },
  {
    title: "Legal",
    links: [
      { href: "/terminos", label: "Términos de uso" },
      { href: "/privacidad", label: "Privacidad" },
      { href: "/cookies", label: "Cookies" },
      { href: "/contacto", label: "Contacto y soporte" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-sunken">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 md:grid-cols-4">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="seal-mark h-9 w-9 text-lg">汉</span>
              <span className="font-display text-lg font-bold">HanYu Academy</span>
            </div>
            <p className="mt-3 max-w-xs text-sm text-ink-faint">
              Academia intensiva de chino mandarín: del nivel cero al dominio profesional, con la estructura de una academia privada.
            </p>
          </div>
          {COLUMNS.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h3 className="text-sm font-semibold text-ink">{col.title}</h3>
              <ul className="mt-3 space-y-2">
                {col.links.map((l) => (
                  <li key={l.href + l.label}>
                    <Link href={l.href} className="text-sm text-ink-faint hover:text-ink transition-colors">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-line pt-6 text-xs text-ink-faint sm:flex-row">
          <p>© {new Date().getFullYear()} HanYu Academy. Proyecto educativo de código abierto.</p>
          <p>汉语学院 · Aprende chino de verdad.</p>
        </div>
      </div>
    </footer>
  );
}
