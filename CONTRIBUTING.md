# Contribuir a HanYu Academy

¡Gracias por tu interés! Este documento resume cómo colaborar.

## Flujo de trabajo

1. Abre un issue describiendo el error o la propuesta antes de un cambio grande.
2. Haz fork y crea una rama descriptiva: `feat/nombre-corto` o `fix/nombre-corto`.
3. Asegúrate de que `npm run lint` y `npm run build` pasan sin errores.
4. Abre un pull request explicando el qué y el porqué.

## Convenciones

- **Commits**: [Conventional Commits](https://www.conventionalcommits.org/es) (`feat:`, `fix:`, `docs:`, `refactor:`…).
- **Código**: TypeScript estricto, componentes accesibles (labels, roles, foco visible) y estados de carga/vacío/error en toda UI nueva.
- **Contenido didáctico**: el chino debe revisarse con fuentes fiables; indica el nivel HSK y añade pinyin con tonos correctos.

## Añadir contenido

El contenido vive en `src/data/`:

- `curriculum.ts` — niveles, unidades y lecciones.
- `vocabulary.ts`, `characters.ts`, `grammar.ts` — diccionario del curso.
- `readings.ts`, `conversations.ts`, `assessments.ts` — materiales de práctica.

Mantén los identificadores estables: el progreso de los usuarios se referencia por `id`.

## Errores en el contenido

Si detectas una errata lingüística, abre un issue con la etiqueta `content` citando la lección o el identificador de la palabra.
