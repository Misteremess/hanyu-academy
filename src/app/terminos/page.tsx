import type { Metadata } from "next";
import { LegalPage } from "@/components/marketing/legal-page";

export const metadata: Metadata = { title: "Términos de uso" };

export default function TerminosPage() {
  return (
    <LegalPage title="Términos de uso" updated="julio de 2026">
      <section>
        <h2>1. Sobre HanYu Academy</h2>
        <p>
          HanYu Academy es una plataforma educativa para el aprendizaje de chino mandarín. Este proyecto se ofrece tal
          cual, como herramienta de estudio, sin garantía de disponibilidad continua.
        </p>
      </section>
      <section>
        <h2>2. Tu cuenta</h2>
        <p>
          Eres responsable de mantener la confidencialidad de tus credenciales y de la actividad realizada con tu
          cuenta. Puedes eliminar tu cuenta y tus datos en cualquier momento desde Ajustes.
        </p>
      </section>
      <section>
        <h2>3. Uso aceptable</h2>
        <ul>
          <li>No intentes acceder a datos de otros usuarios ni a áreas administrativas sin autorización.</li>
          <li>No utilices la plataforma para distribuir contenido ilícito o dañino.</li>
          <li>No realices ingeniería inversa con fines maliciosos ni ataques a la infraestructura.</li>
        </ul>
      </section>
      <section>
        <h2>4. Contenido educativo</h2>
        <p>
          El contenido didáctico (lecciones, vocabulario, gramática, lecturas) se elabora con rigor, pero puede contener
          errores. Los resultados de las evaluaciones y correcciones automáticas son orientativos y no equivalen a una
          certificación oficial. HSK es una marca de sus titulares; esta plataforma no está afiliada al examen oficial.
        </p>
      </section>
      <section>
        <h2>5. Propiedad intelectual</h2>
        <p>
          El código del proyecto se publica bajo licencia MIT. Los recursos de terceros (iconos, tipografías, datos
          lingüísticos abiertos) mantienen sus licencias originales, acreditadas en el repositorio.
        </p>
      </section>
      <section>
        <h2>6. Cambios</h2>
        <p>
          Estos términos pueden actualizarse. Los cambios relevantes se comunicarán a través de la propia aplicación.
        </p>
      </section>
    </LegalPage>
  );
}
