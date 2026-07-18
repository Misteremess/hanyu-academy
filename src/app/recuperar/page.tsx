"use client";

import Link from "next/link";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2 } from "lucide-react";
import { AuthShell } from "@/components/auth/auth-shell";
import { Button, Input } from "@/components/ui";
import { useAuth } from "@/lib/auth-context";

const schema = z.object({ email: z.email("Introduce un correo válido") });
type FormData = z.infer<typeof schema>;

export default function RecuperarPage() {
  const { resetPassword, firebaseMode } = useAuth();
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: FormData) => {
    setError(null);
    try {
      await resetPassword(data.email);
      setSent(true);
    } catch (err) {
      const msg = err instanceof Error ? err.message : "No se pudo enviar el correo.";
      if (!firebaseMode && msg.includes("temporal")) {
        // Local mode communicates the temporary password through the error path.
        setError(msg);
        return;
      }
      setError(
        msg.includes("user-not-found")
          ? "No existe ninguna cuenta con ese correo."
          : msg.replace(/^Firebase: /, "").replace(/\(auth.*\)\.?$/, "").trim()
      );
    }
  };

  return (
    <AuthShell title="Recuperar contraseña" subtitle="Te enviaremos un enlace para restablecerla.">
      {sent ? (
        <div className="text-center">
          <CheckCircle2 className="mx-auto h-10 w-10 text-success" />
          <p className="mt-4 text-sm text-ink-soft">
            Si existe una cuenta con ese correo, recibirás un mensaje con instrucciones en unos minutos. Revisa también
            la carpeta de spam.
          </p>
          <Link href="/login">
            <Button variant="outline" className="mt-6 w-full">
              Volver a iniciar sesión
            </Button>
          </Link>
        </div>
      ) : (
        <>
          {error && (
            <p role="alert" className="mb-4 rounded-lg border border-warn/40 bg-sunken px-3 py-2 text-sm text-warn">
              {error}
            </p>
          )}
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
            <Input
              label="Correo electrónico"
              type="email"
              autoComplete="email"
              placeholder="tu@correo.com"
              error={errors.email?.message}
              {...register("email")}
            />
            <Button type="submit" className="w-full" loading={isSubmitting}>
              Enviar instrucciones
            </Button>
          </form>
          <p className="mt-6 text-center text-sm text-ink-faint">
            <Link href="/login" className="font-medium text-accent hover:underline">
              Volver a iniciar sesión
            </Link>
          </p>
        </>
      )}
    </AuthShell>
  );
}
