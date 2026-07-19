# HanYu Academy · 汉语学院

**Academia intensiva de chino mandarín**: una aplicación web completa que acompaña al estudiante desde cero absoluto hasta el dominio profesional, con la estructura de una academia privada y la atención de un profesor particular.

> Landing pública · Autenticación · Onboarding personalizado · Prueba de nivel adaptativa · Itinerario HSK 1 → 7-9 · Lecciones interactivas · Repetición espaciada · Escritura de caracteres · Laboratorio de pronunciación · Minijuegos · Tutor virtual · Estadísticas académicas · PWA instalable

## Características

- **Programa académico completo**: 7 niveles alineados con el HSK, unidades, lecciones con pasos (explicación, diálogo, vocabulario, gramática, escritura, ejercicios) y evaluaciones.
- **Prueba de nivel adaptativa**: ajusta la dificultad según las respuestas y devuelve nivel HSK estimado, fortalezas, debilidades y confianza del resultado.
- **Repetición espaciada (SRS)**: planificador de memoria basado en la familia SM-2, con cuatro grados de respuesta, intervalos dinámicos y métrica de dominio por elemento.
- **Escritura de hanzi**: cuadrícula Tian Zi Ge con animación del orden de trazos y práctica guiada y de memoria mediante [Hanzi Writer](https://hanziwriter.org).
- **Pronunciación**: síntesis de voz china del navegador (Web Speech API), grabación con MediaRecorder, pares mínimos de tonos y shadowing.
- **Lecturas graduadas**: segmentación por diccionario, definición al pulsar, pinyin y traducción opcionales, audio y preguntas de comprensión.
- **Conversaciones simuladas**: escenarios reales con elección de respuesta y feedback de naturalidad.
- **Tutor virtual**: cinco personalidades docentes respondiendo desde la base de conocimiento del curso, con arquitectura de proveedor sustituible por un modelo de lenguaje (Ollama, self-hosted…).
- **Minijuegos serios**: Tone Master, Character Match, Word Sprint, Sentence Forge, Memory Grid y Listening Hunt, con récords y dificultad real.
- **Gamificación adulta**: XP académico, niveles, rachas, logros con sellos caligráficos.
- **Seis temas visuales**: Scholar Light, Ink Dark, Jade, Midnight Study, Paper y Focus.
- **Modo local completo**: sin configurar Firebase, todo funciona con persistencia en el navegador.

## Stack

Next.js (App Router) · TypeScript · React · Tailwind CSS 4 · Zustand · React Hook Form + Zod · Firebase (Auth + Firestore + Storage, opcional) · Recharts · Hanzi Writer · Lucide Icons · Web Speech / MediaRecorder / Web Audio APIs · PWA.

## Puesta en marcha

```bash
git clone <repo>
cd hanyu
npm install
cp .env.example .env.local   # opcional: añade tus claves de Firebase
npm run dev
```

Abre `http://localhost:3000`.

**Modo local (sin Firebase):** no necesitas configurar nada. Cuentas de prueba:

| Cuenta | Correo | Contraseña |
| --- | --- | --- |
| Estudiante demo | `demo@hanyu.academy` | `hanyu-demo` |
| Admin demo (solo desarrollo) | `admin@hanyu.academy` | `hanyu-demo` |

## Firebase

1. Crea un proyecto en [console.firebase.google.com](https://console.firebase.google.com).
2. Activa **Authentication** (Email/Password y Google) y **Cloud Firestore**.
3. Copia la configuración web en `.env.local` (ver `.env.example`).
4. Despliega reglas e índices:

```bash
npm install -g firebase-tools
firebase login
firebase deploy --only firestore:rules,firestore:indexes,storage
```

Las reglas (`firestore.rules`, `storage.rules`) garantizan que cada usuario solo accede a sus propios datos, que el contenido publicado es de solo lectura para estudiantes y que los roles no pueden modificarse desde el cliente.

## Despliegue en Vercel

1. Importa el repositorio en [vercel.com](https://vercel.com).
2. Añade las variables de entorno de `.env.example`.
3. Añade el dominio de Vercel a los **dominios autorizados** de Firebase Authentication.
4. `npm run build` debe terminar sin errores antes de publicar.

## Estructura

```
src/
  app/            Rutas (landing, auth, /app protegida, legal, sistema)
  components/     UI base, shell de la app, marketing, ejercicios
  data/           Contenido seed: currículo, vocabulario, hanzi, gramática…
  lib/            Firebase, SRS (SM-2), audio, utilidades, contexto de auth
  stores/         Estado global persistente (ajustes, progreso)
  types/          Modelo de dominio
firestore.rules   Reglas de seguridad de Firestore
storage.rules     Reglas de seguridad de Storage
```

## Scripts

| Comando | Descripción |
| --- | --- |
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Build de producción |
| `npm run start` | Servir el build |
| `npm run lint` | ESLint |

## Datos y créditos

- Contenido didáctico (lecciones, vocabulario, gramática, lecturas) de elaboración propia, alineado con los niveles públicos del HSK.
- Trazos de caracteres: [Hanzi Writer](https://hanziwriter.org) (MIT), datos derivados de [Make Me a Hanzi](https://github.com/skishore/makemeahanzi).
- Iconos: [Lucide](https://lucide.dev) (ISC).
- Tipografías: Inter y Source Serif 4 (SIL OFL) vía `next/font`.
- La voz china procede del sintetizador del navegador; no se usan servicios de pago.

HSK es una marca de sus titulares; este proyecto no está afiliado al examen oficial.

## Roadmap

- Sincronización completa del progreso con Firestore y resolución de conflictos.
- Editor de contenido en el panel administrativo (escritura en Firestore).
- Minijuegos restantes: Hanzi Builder, Stroke Challenge, Classifier Lab, Grammar Duel, Dialogue Rush, Radical Explorer.
- Evaluación de pronunciación con Whisper u otro modelo open source.
- Internacionalización de la interfaz (next-intl) y segundo idioma de estudio.
- Rankings opcionales entre estudiantes.

## Licencia

[MIT](LICENSE).
