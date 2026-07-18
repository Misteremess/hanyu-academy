import type { Metadata } from "next";
import { LegalPage } from "@/components/marketing/legal-page";

export const metadata: Metadata = { title: "Política de privacidad" };

export default function PrivacidadPage() {
  return (
    <LegalPage title="Política de privacidad" updated="julio de 2026">
      <section>
        <h2>1. Qué datos tratamos</h2>
        <ul>
          <li><strong>Cuenta:</strong> nombre, correo electrónico y contraseña (cifrada por Firebase Authentication).</li>
          <li><strong>Aprendizaje:</strong> progreso de lecciones, repasos, resultados de ejercicios y preferencias de estudio.</li>
          <li><strong>Técnicos:</strong> los estrictamente necesarios para el funcionamiento de la sesión.</li>
        </ul>
      </section>
      <section>
        <h2>2. Para qué los usamos</h2>
        <p>
          Exclusivamente para prestar el servicio: personalizar tu itinerario, calcular tus repasos y mostrarte tu
          progreso. No vendemos datos ni los compartimos con terceros con fines publicitarios.
        </p>
      </section>
      <section>
        <h2>3. Dónde se almacenan</h2>
        <p>
          Los datos se almacenan en Firebase (Google Cloud) cuando la instalación está conectada a Firebase, protegidos
          por reglas de seguridad que impiden el acceso a datos de otros usuarios. En modo local, tus datos permanecen
          únicamente en tu navegador.
        </p>
      </section>
      <section>
        <h2>4. Tus derechos</h2>
        <ul>
          <li>Exportar tus datos desde Ajustes → Cuenta → Exportar datos.</li>
          <li>Eliminar tu cuenta y todos los datos asociados desde Ajustes.</li>
          <li>Modificar tus datos de perfil en cualquier momento.</li>
        </ul>
      </section>
      <section>
        <h2>5. Analítica</h2>
        <p>
          La analítica es opcional y respeta tu consentimiento. Sin consentimiento explícito no se activa ningún
          seguimiento de uso.
        </p>
      </section>
      <section>
        <h2>6. Contacto</h2>
        <p>Para cualquier cuestión sobre privacidad, utiliza la página de contacto.</p>
      </section>
    </LegalPage>
  );
}
