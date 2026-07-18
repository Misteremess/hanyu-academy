"use client";

import { useState } from "react";
import { Mail, MessageSquare, CheckCircle2 } from "lucide-react";
import { SiteHeader } from "@/components/marketing/site-header";
import { SiteFooter } from "@/components/marketing/site-footer";
import { Button, Card, Input, Textarea, Select } from "@/components/ui";

export default function ContactoPage() {
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);

  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-2xl px-4 py-16 sm:px-6">
        <h1 className="font-display text-3xl font-bold text-ink">Contacto y soporte</h1>
        <p className="mt-2 text-ink-soft">
          ¿Has encontrado un error, tienes una sugerencia o necesitas ayuda con tu cuenta? Escríbenos.
        </p>

        {sent ? (
          <Card className="mt-8 p-8 text-center">
            <CheckCircle2 className="mx-auto h-10 w-10 text-success" />
            <h2 className="font-display mt-4 text-xl font-semibold">Mensaje registrado</h2>
            <p className="mt-2 text-sm text-ink-soft">
              Gracias por escribir. Al tratarse de una instalación de demostración, el mensaje se ha registrado
              localmente; en producción se enviaría al equipo de soporte.
            </p>
            <Button variant="outline" className="mt-6" onClick={() => setSent(false)}>
              Enviar otro mensaje
            </Button>
          </Card>
        ) : (
          <form
            className="mt-8 space-y-5"
            onSubmit={(e) => {
              e.preventDefault();
              setSending(true);
              setTimeout(() => {
                setSending(false);
                setSent(true);
              }, 600);
            }}
          >
            <Input name="nombre" label="Nombre" required placeholder="Tu nombre" />
            <Input name="email" type="email" label="Correo electrónico" required placeholder="tu@correo.com" />
            <Select name="tipo" label="Tipo de consulta" defaultValue="soporte">
              <option value="soporte">Soporte técnico</option>
              <option value="contenido">Error en el contenido</option>
              <option value="sugerencia">Sugerencia</option>
              <option value="cuenta">Problema con mi cuenta</option>
              <option value="otro">Otro</option>
            </Select>
            <Textarea name="mensaje" label="Mensaje" required placeholder="Cuéntanos con detalle…" />
            <Button type="submit" loading={sending}>
              <Mail className="h-4 w-4" /> Enviar mensaje
            </Button>
          </form>
        )}

        <Card className="mt-10 flex items-start gap-4 p-5">
          <MessageSquare className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
          <div>
            <h2 className="text-sm font-semibold text-ink">¿Errores en el contenido didáctico?</h2>
            <p className="mt-1 text-sm text-ink-soft">
              Si encuentras una errata en una lección, palabra o punto gramatical, indícanos el título exacto y lo
              corregiremos en la siguiente versión del contenido.
            </p>
          </div>
        </Card>
      </main>
      <SiteFooter />
    </>
  );
}
