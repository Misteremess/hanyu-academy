/**
 * Tutor content engine. The provider interface is designed so an LLM-backed
 * implementation (Ollama, self-hosted, etc.) can replace the local knowledge
 * base without touching the UI.
 */

import { GRAMMAR_POINTS } from "@/data/grammar";
import { VOCABULARY } from "@/data/vocabulary";

export interface TutorPersona {
  id: string;
  name: string;
  seal: string;
  role: string;
  description: string;
  greeting: string;
  style: string;
}

export const TUTOR_PERSONAS: TutorPersona[] = [
  {
    id: "academic",
    name: "Profesora Wang",
    seal: "王",
    role: "Profesora académica",
    description: "Rigurosa y estructurada. Explica la gramática con precisión técnica y ejemplos graduados.",
    greeting: "你好。Soy la profesora Wang. Dime qué estructura o duda quieres trabajar y la desmontaremos paso a paso.",
    style: "formal",
  },
  {
    id: "patient",
    name: "Lin",
    seal: "林",
    role: "Tutora paciente",
    description: "Tranquila y cercana. Repite lo que haga falta y celebra cada avance.",
    greeting: "¡Hola! Soy Lin. No hay preguntas tontas: cuéntame qué se te resiste y lo vemos juntos, sin prisa.",
    style: "warm",
  },
  {
    id: "intensive",
    name: "Profesor Zhao",
    seal: "赵",
    role: "Profesor intensivo",
    description: "Exigente y directo. Ideal si quieres avanzar rápido y no te asusta el esfuerzo.",
    greeting: "Soy Zhao. Vamos al grano: dime tu objetivo y te diré exactamente qué practicar hoy.",
    style: "direct",
  },
  {
    id: "conversation",
    name: "Xiao Mei",
    seal: "美",
    role: "Compañera de conversación",
    description: "Como charlar con una amiga china: expresiones naturales, cultura y lengua viva.",
    greeting: "嗨！Soy Xiao Mei. ¿Practicamos? Pregúntame cómo se dice algo de verdad, como lo diría la gente en la calle.",
    style: "casual",
  },
  {
    id: "hsk",
    name: "Entrenador Chen",
    seal: "陈",
    role: "Entrenador HSK",
    description: "Especialista en el examen: estrategia, tiempos, tipos de pregunta y simulacros.",
    greeting: "Soy Chen, tu entrenador HSK. Dime qué nivel preparas y montamos el plan de ataque.",
    style: "coach",
  },
];

export interface TutorMessage {
  role: "user" | "tutor";
  content: string;
  at: string;
}

interface TopicResponse {
  keywords: string[];
  respond: (personaId: string) => string;
}

const personaPrefix: Record<string, string> = {
  academic: "Analicémoslo con precisión.",
  patient: "Muy buena pregunta, vamos poco a poco.",
  intensive: "Bien. Al grano:",
  conversation: "¡Ah, esto sale un montón en conversación!",
  hsk: "Esto cae seguro en el examen, apúntalo:",
};

const TOPICS: TopicResponse[] = [
  {
    keywords: ["tono", "tonos", "sandhi"],
    respond: (p) =>
      `${personaPrefix[p]} El chino tiene 4 tonos + neutro. 1.º alto y plano (mā), 2.º ascendente (má), 3.º baja-sube (mǎ), 4.º descendente (mà). Dos reglas de oro: dos terceros tonos seguidos → el primero se pronuncia como segundo (nǐ hǎo → ní hǎo); y 不 se vuelve bú ante cuarto tono (bú shì). Mi consejo práctico: practica los tonos en pares de sílabas, no aislados — así entrena tu oído el contexto real. ¿Quieres que te proponga pares mínimos para practicar?`,
  },
  {
    keywords: ["了", "le", "pasado"],
    respond: (p) =>
      `${personaPrefix[p]} 了 no es el pasado: marca acción completada (吃了两个苹果) o cambio de situación (下雨了). Tres claves: 1) con 没 desaparece el 了 (没吃, nunca 没吃了); 2) los estados no llevan 了 (昨天我很累, sin 了); 3) puede aparecer dos veces: 我吃了饭了 = ya he comido. ¿Te preparo ejercicios sobre esto?`,
  },
  {
    keywords: ["把", "ba"],
    respond: (p) =>
      `${personaPrefix[p]} La estructura 把 adelanta el objeto para decir qué le haces: 请把门关上 (la puerta → ciérrala). Requisitos: objeto definido (la puerta, no "una puerta cualquiera") y verbo con complemento (关上, 做完, 放在…). Nunca con 喜欢, 是, 有 o 看见. Truco: si en español dirías «coge X y hazle Y», probablemente es una frase con 把.`,
  },
  {
    keywords: ["会", "能", "可以", "poder"],
    respond: (p) =>
      `${personaPrefix[p]} Tres formas de «poder»: 会 = habilidad aprendida (我会游泳, sé nadar); 能 = capacidad o circunstancia (今天我不能来, hoy no puedo venir); 可以 = permiso (可以进来吗?, ¿puedo entrar?). Error típico: usar 可以 para idiomas. Se dice 我会说汉语, no 我可以说汉语.`,
  },
  {
    keywords: ["clasificador", "clasificadores", "个", "本"],
    respond: (p) =>
      `${personaPrefix[p]} Entre número y sustantivo siempre hay un clasificador: 三本书, nunca 三书. Los esenciales para empezar: 个 (genérico), 本 (libros), 杯 (vasos), 张 (planos: mesas, papel, fotos), 位 (personas, respetuoso), 只 (animales). Y recuerda: «dos» + clasificador es 两, no 二 (两个人).`,
  },
  {
    keywords: ["的", "得", "地", "de"],
    respond: (p) =>
      `${personaPrefix[p]} Los tres «de»: 的 une con sustantivos (我的书, mi libro); 地 convierte adjetivos en adverbios (慢慢地走, caminar despacio); 得 introduce el resultado o grado tras un verbo (说得很好, habla muy bien). Si dudas: mira qué palabra sigue — ¿sustantivo? 的. ¿Verbo detrás? 地. ¿Valoración detrás de un verbo? 得.`,
  },
  {
    keywords: ["hsk", "examen", "nivel"],
    respond: (p) =>
      `${personaPrefix[p]} El HSK tiene 7 niveles principales (el último agrupa 7-9). HSK 1 pide ~150 palabras; HSK 2, ~300; HSK 3, ~600; HSK 4, ~1.200; HSK 5, ~2.500; HSK 6, ~5.000. Mi estrategia recomendada: 1) vocabulario oficial con repaso espaciado a diario, 2) un simulacro semanal, 3) análisis de errores después de cada simulacro — di el nivel que preparas y te monto un plan semanal.`,
  },
  {
    keywords: ["escribir", "caracteres", "hanzi", "trazos"],
    respond: (p) =>
      `${personaPrefix[p]} Para escribir hanzi con solvencia: aprende los radicales primero (son ~200 y componen todo), respeta el orden de trazos (de arriba abajo, de izquierda a derecha, horizontal antes que vertical) y practica en cuadrícula Tian Zi Ge para las proporciones. En la sección Caracteres tienes animaciones de trazos y práctica guiada. 10 minutos diarios valen más que una hora semanal.`,
  },
  {
    keywords: ["pinyin", "pronunciación", "pronunciar"],
    respond: (p) =>
      `${personaPrefix[p]} Los tres frentes difíciles del pinyin para hispanohablantes: las retroflejas zh/ch/sh/r (lengua curvada atrás), las palatales j/q/x (lengua plana, labios estirados) y la ü (di «i» con labios de «u»). Y la e china, que suena entre «e» y «o». Ve al Laboratorio de pronunciación y trabaja pares mínimos: zhī/jī, chī/qī, shī/xī.`,
  },
  {
    keywords: ["plan", "estudiar", "organizar", "tiempo"],
    respond: (p) =>
      `${personaPrefix[p]} Una sesión diaria equilibrada de 30 minutos: 10 de repaso espaciado (siempre primero), 15 de lección nueva y 5 de audición o escritura. Si tienes 60, añade lectura graduada y un minijuego de tonos. La constancia gana a la intensidad: 6 días de 30 minutos rinden más que un sábado de 3 horas. ¿Configuro contigo el objetivo diario en Ajustes?`,
  },
];

export function tutorRespond(personaId: string, userText: string): string {
  const text = userText.toLowerCase();

  for (const topic of TOPICS) {
    if (topic.keywords.some((k) => text.includes(k))) {
      return topic.respond(personaId);
    }
  }

  // Grammar point lookup
  const g = GRAMMAR_POINTS.find(
    (g) => text.includes(g.title.toLowerCase()) || (g.pattern && text.includes(g.pattern.toLowerCase()))
  );
  if (g) {
    return `${personaPrefix[personaId]} ${g.title}: ${g.simpleExplanation} Estructura: ${g.pattern}. Ejemplo: ${g.examples[0].hanzi} (${g.examples[0].pinyin}) — ${g.examples[0].translation}. Cuidado: ${g.commonMistakes[0] ?? g.avoidWhen}`;
  }

  // Vocabulary lookup (hanzi or Spanish)
  const v = VOCABULARY.find(
    (v) => (v.hanzi.length > 1 && text.includes(v.hanzi)) || text.includes(v.translation.toLowerCase())
  );
  if (v) {
    return `${personaPrefix[personaId]} ${v.hanzi} (${v.pinyin}) significa «${v.translation}» y es ${v.pos} de nivel HSK ${v.hsk}. Ejemplo: ${v.examples[0].hanzi} (${v.examples[0].pinyin}) — ${v.examples[0].translation}. ¿Quieres que la añada a tu repaso?`;
  }

  return `Puedo ayudarte con gramática (了, 把, clasificadores, los tres «de», 会/能/可以…), tonos y pronunciación, caracteres y orden de trazos, vocabulario concreto, o con tu plan de estudio y preparación HSK. Formula la duda con la palabra o estructura que te interese — por ejemplo: «¿cuándo uso 了?» o «¿cómo se dice amigo?».`;
}

export const TUTOR_SUGGESTIONS = [
  "¿Cuándo se usa 了?",
  "Diferencia entre 会, 能 y 可以",
  "¿Cómo funcionan los tonos?",
  "Explícame la estructura 把",
  "Los tres «de»: 的, 得, 地",
  "Hazme un plan de estudio",
  "¿Cómo preparo el HSK?",
  "Consejos para escribir caracteres",
];
