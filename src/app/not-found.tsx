import Link from "next/link";
import { Button } from "@/components/ui";

export default function NotFound() {
  return (
    <main className="paper-texture flex min-h-screen flex-col items-center justify-center bg-bg px-4 text-center">
      <span className="seal-mark h-16 w-16 text-3xl">迷</span>
      <h1 className="font-display mt-6 text-4xl font-bold">404 · 找不到页面</h1>
      <p className="mt-2 max-w-sm text-ink-soft">
        Esta página no existe o ha cambiado de sitio. «迷路» significa perderse: nos pasa a todos.
      </p>
      <div className="mt-8 flex gap-3">
        <Link href="/"><Button variant="outline">Portada</Button></Link>
        <Link href="/app"><Button>Ir a mi academia</Button></Link>
      </div>
    </main>
  );
}
