import type { Metadata } from "next";
import { LegalPage } from "@/components/marketing/legal-page";

export const metadata: Metadata = { title: "Política de cookies" };

export default function CookiesPage() {
  return (
    <LegalPage title="Política de cookies" updated="julio de 2026">
      <section>
        <h2>1. Qué utilizamos</h2>
        <p>
          HanYu Academy utiliza almacenamiento local del navegador (localStorage) y las cookies técnicas imprescindibles
          de Firebase Authentication para mantener tu sesión iniciada.
        </p>
      </section>
      <section>
        <h2>2. Almacenamiento técnico</h2>
        <ul>
          <li><strong>hanyu-settings:</strong> tus preferencias visuales y de estudio (tema, objetivo diario…).</li>
          <li><strong>hanyu-progress:</strong> tu progreso académico para acceso rápido y funcionamiento sin conexión.</li>
          <li><strong>Sesión de Firebase:</strong> token de autenticación mientras dure tu sesión.</li>
        </ul>
      </section>
      <section>
        <h2>3. Cookies de terceros</h2>
        <p>
          No se cargan cookies publicitarias ni de seguimiento de terceros. La analítica, si se activa, requiere tu
          consentimiento previo.
        </p>
      </section>
      <section>
        <h2>4. Cómo gestionarlas</h2>
        <p>
          Puedes borrar el almacenamiento local desde la configuración de tu navegador o cerrar sesión para invalidar el
          token de autenticación. Ten en cuenta que en modo local borrar el almacenamiento elimina tu progreso.
        </p>
      </section>
    </LegalPage>
  );
}
