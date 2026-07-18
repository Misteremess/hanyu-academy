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

const schema = z
  .object({
    name: z.string().min(2, "Introduce tu nombre"),
    email: z.email("Introduce un correo válido"),
    password: z.string().min(8, "Mínimo 8 caracteres"),
    confirm: z.string(),
    terms: z.boolean().refine((v) => v, "Debes aceptar los términos"),
    newsletter: z.boolean().optional(),
  })
  .refine((d) => d.password === d.confirm, {
    message: "Las contraseñas no coinciden",
    path: ["confirm"],
  });

type FormData = z.infer<typeof schema>;

export default function RegistroPage() {
  const router = useRouter();
  const { signUp, signInWithGoogle } = useAuth();
  const [error, setError] = useState<string | null>(null);
  const [googleLoading, setGoogleLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { terms: false, newsletter: false },
  });

  const onSubmit = async (data: FormData) => {
    setError(null);
    try {
      await signUp(data.name, data.email, data.password);
      router.push("/app/onboarding");
    } catch (err) {
      const msg = err instanceof Error ? err.message : "No se pudo crear la cuenta.";
      setError(
        msg.includes("email-already-in-use")
          ? "Ya existe una cuenta con este correo."
          : msg.includes("weak-password")
            ? "La contraseña es demasiado débil."
            : msg.replace(/^Firebase: /, "").replace(/\(auth.*\)\.?$/, "").trim()
      );
    }
  };

  return (
    <AuthShell title="Crear cuenta" subtitle="Dos minutos y estarás estudiando.">
      {error && (
        <p role="alert" className="mb-4 rounded-lg border border-danger/40 bg-accent-soft px-3 py-2 text-sm text-danger">
          {error}
        </p>
      )}
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
        <Input label="Nombre" autoComplete="name" placeholder="Tu nombre" error={errors.name?.message} {...register("name")} />
        <Input label="Correo electrónico" type="email" autoComplete="email" placeholder="tu@correo.com" error={errors.email?.message} {...register("email")} />
        <Input
          label="Contraseña"
          type="password"
          autoComplete="new-password"
          placeholder="Mínimo 8 caracteres"
          error={errors.password?.message}
          {...register("password")}
        />
        <Input
          label="Confirmar contraseña"
          type="password"
          autoComplete="new-password"
          placeholder="Repite la contraseña"
          error={errors.confirm?.message}
          {...register("confirm")}
        />

        <div className="space-y-2 pt-1">
          <label className="flex items-start gap-2.5 text-sm text-ink-soft">
            <input type="checkbox" className="mt-0.5 h-4 w-4 accent-[var(--accent)]" {...register("terms")} />
            <span>
              Acepto los{" "}
              <Link href="/terminos" className="text-accent hover:underline" target="_blank">
                términos de uso
              </Link>{" "}
              y la{" "}
              <Link href="/privacidad" className="text-accent hover:underline" target="_blank">
                política de privacidad
              </Link>
              .
            </span>
          </label>
          {errors.terms && (
            <p role="alert" className="text-xs text-danger">
              {errors.terms.message}
            </p>
          )}
          <label className="flex items-start gap-2.5 text-sm text-ink-soft">
            <input type="checkbox" className="mt-0.5 h-4 w-4 accent-[var(--accent)]" {...register("newsletter")} />
            <span>Quiero recibir consejos de estudio y novedades (opcional).</span>
          </label>
        </div>

        <Button type="submit" className="w-full" loading={isSubmitting}>
          Crear cuenta y empezar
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
            router.push("/app/onboarding");
          } catch (err) {
            setError(err instanceof Error ? err.message : "No se pudo iniciar con Google.");
          } finally {
            setGoogleLoading(false);
          }
        }}
      >
        <GoogleIcon /> Continuar con Google
      </Button>

      <p className="mt-6 text-center text-sm text-ink-faint">
        ¿Ya tienes cuenta?{" "}
        <Link href="/login" className="font-medium text-accent hover:underline">
          Inicia sesión
        </Link>
      </p>
    </AuthShell>
  );
}
