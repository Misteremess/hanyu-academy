"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { AuthShell, GoogleIcon } from "@/components/auth/auth-shell";
import { Button, Input } from "@/components/ui";
import { useAuth } from "@/lib/auth-context";

const schema = z.object({
  email: z.email("Introduce un correo válido"),
  password: z.string().min(1, "Introduce tu contraseña"),
});

type FormData = z.infer<typeof schema>;

function friendlyError(err: unknown): string {
  const msg = err instanceof Error ? err.message : String(err);
  if (msg.includes("invalid-credential") || msg.includes("wrong-password") || msg.includes("user-not-found"))
    return "Correo o contraseña incorrectos.";
  if (msg.includes("too-many-requests")) return "Demasiados intentos. Espera unos minutos.";
  if (msg.includes("network")) return "Error de red. Comprueba tu conexión.";
  return msg.replace(/^Firebase: /, "").replace(/\(auth.*\)\.?$/, "").trim() || "No se pudo iniciar sesión.";
}

export default function LoginPage() {
  const router = useRouter();
  const { signIn, signInWithGoogle, firebaseMode } = useAuth();
  const [error, setError] = useState<string | null>(null);
  const [googleLoading, setGoogleLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: FormData) => {
    setError(null);
    try {
      await signIn(data.email, data.password);
      router.push("/app");
    } catch (err) {
      setError(friendlyError(err));
    }
  };

  return (
    <AuthShell title="Iniciar sesión" subtitle="Continúa donde lo dejaste.">
      {error && (
        <p role="alert" className="mb-4 rounded-lg border border-danger/40 bg-accent-soft px-3 py-2 text-sm text-danger">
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
        <Input
          label="Contraseña"
          type="password"
          autoComplete="current-password"
          placeholder="••••••••"
          error={errors.password?.message}
          {...register("password")}
        />
        <div className="flex justify-end">
          <Link href="/recuperar" className="text-xs font-medium text-accent hover:underline">
            ¿Has olvidado tu contraseña?
          </Link>
        </div>
        <Button type="submit" className="w-full" loading={isSubmitting}>
          Entrar
        </Button>
      </form>

      <div className="my-5 flex items-center gap-3" aria-hidden>
        <span className="h-px flex-1 bg-line" />
        <span className="text-xs text-ink-faint">o</span>
        <span className="h-px flex-1 bg-line" />
      </div>

      <Button
        variant="outline"
        className="w-full"
        loading={googleLoading}
        onClick={async () => {
          setError(null);
          setGoogleLoading(true);
          try {
            await signInWithGoogle();
            router.push("/app");
          } catch (err) {
            setError(friendlyError(err));
          } finally {
            setGoogleLoading(false);
          }
        }}
      >
        <GoogleIcon /> Continuar con Google
      </Button>

      {!firebaseMode && (
        <p className="mt-4 rounded-lg bg-sunken px-3 py-2 text-xs text-ink-faint">
          Modo local activo. Cuenta de prueba: <strong>demo@hanyu.academy</strong> / <strong>hanyu-demo</strong>
        </p>
      )}

      <p className="mt-6 text-center text-sm text-ink-faint">
        ¿Aún no tienes cuenta?{" "}
        <Link href="/registro" className="font-medium text-accent hover:underline">
          Regístrate
        </Link>
      </p>
    </AuthShell>
  );
}
