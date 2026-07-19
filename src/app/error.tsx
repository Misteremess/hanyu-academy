"use client";

import { Button } from "@/components/ui";

export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-bg px-4 text-center">
      <span className="seal-mark h-16 w-16 text-3xl">误</span>
      <h1 className="font-display mt-6 text-3xl font-bold">Algo ha salido mal</h1>
      <p className="mt-2 max-w-sm text-ink-soft">
        Se ha producido un error inesperado. Puedes intentarlo de nuevo; si persiste, escríbenos desde la página de contacto.
      </p>
      {error.digest && <p className="mt-2 font-mono text-xs text-ink-faint">Ref: {error.digest}</p>}
      <Button className="mt-8" onClick={reset}>Reintentar</Button>
    </main>
  );
}
