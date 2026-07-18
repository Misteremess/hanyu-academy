export interface GameMeta {
  id: string;
  title: string;
  hanzi: string;
  description: string;
  skill: string;
  available: boolean;
}

export const GAMES: GameMeta[] = [
  { id: "tone-master", title: "Tone Master", hanzi: "声", description: "Escucha sílabas y palabras e identifica su tono en rondas cronometradas.", skill: "Tonos y escucha", available: true },
  { id: "character-match", title: "Character Match", hanzi: "配", description: "Relaciona carácter, pinyin y significado antes de que se agote el tiempo.", skill: "Caracteres y vocabulario", available: true },
  { id: "word-sprint", title: "Word Sprint", hanzi: "速", description: "Responde el significado de cada palabra a contrarreloj. La velocidad importa.", skill: "Vocabulario", available: true },
  { id: "sentence-forge", title: "Sentence Forge", hanzi: "句", description: "Ordena palabras para forjar frases correctas de dificultad creciente.", skill: "Gramática", available: true },
  { id: "memory-grid", title: "Memory Grid", hanzi: "记", description: "Encuentra las parejas de carácter y significado en la cuadrícula.", skill: "Memoria y caracteres", available: true },
  { id: "listening-hunt", title: "Listening Hunt", hanzi: "听", description: "Escucha una palabra y localízala entre las candidatas.", skill: "Comprensión auditiva", available: true },
  { id: "hanzi-builder", title: "Hanzi Builder", hanzi: "构", description: "Construye caracteres a partir de radicales y componentes.", skill: "Composición de caracteres", available: false },
  { id: "stroke-challenge", title: "Stroke Challenge", hanzi: "笔", description: "Completa el orden correcto de trazos contra el reloj.", skill: "Escritura", available: false },
  { id: "classifier-lab", title: "Classifier Lab", hanzi: "量", description: "Elige el clasificador correcto para cada sustantivo.", skill: "Clasificadores", available: false },
  { id: "grammar-duel", title: "Grammar Duel", hanzi: "辩", description: "Elige entre estructuras gramaticales similares en duelos rápidos.", skill: "Gramática avanzada", available: false },
  { id: "dialogue-rush", title: "Dialogue Rush", hanzi: "答", description: "Elige la respuesta más natural de cada diálogo a toda velocidad.", skill: "Conversación", available: false },
  { id: "radical-explorer", title: "Radical Explorer", hanzi: "部", description: "Identifica radicales y descubre familias de caracteres.", skill: "Radicales", available: false },
];
