import type { AssessmentDef, Exercise } from "@/types";

function q(
  id: string,
  prompt: string,
  options: [string, string?][],
  correctIndex: number,
  skill: Exercise["skill"],
  extras: Partial<Exercise> = {}
): Exercise {
  return {
    id,
    type: "multiple-choice",
    prompt,
    options: options.map(([label, sublabel], i) => ({ id: `o${i}`, label, sublabel })),
    correct: `o${correctIndex}`,
    skill,
    hsk: 1,
    ...extras,
  };
}

export const ASSESSMENTS: AssessmentDef[] = [
  {
    id: "a-quick-hsk1",
    title: "Test rápido · Fundamentos",
    description: "Diez preguntas para comprobar los fundamentos de HSK 1: saludos, números y estructuras básicas.",
    kind: "quick",
    hsk: 1,
    durationMin: 5,
    passScore: 60,
    exercises: [
      q("aq1", "¿Cómo se dice «hola»?", [["你好"], ["再见"], ["谢谢"], ["对不起"]], 0, "vocabulary"),
      q("aq2", "«我是学生» significa…", [["Soy estudiante"], ["Soy profesor"], ["Estoy bien"], ["Tengo un libro"]], 0, "reading"),
      q("aq3", "¿Qué número es 二十五?", [["25"], ["52"], ["205"], ["15"]], 0, "reading"),
      q("aq4", "Elige la frase correcta:", [["我很忙。"], ["我是忙。"], ["很我忙。"], ["忙我很。"]], 0, "grammar"),
      q("aq5", "¿Cómo preguntas el precio?", [["多少钱？"], ["什么名字？"], ["你好吗？"], ["哪儿？"]], 0, "vocabulary"),
      q("aq6", "«No tengo tiempo» se dice…", [["我没有时间。"], ["我不有时间。"], ["我没是时间。"], ["时间没有我。"]], 0, "grammar"),
      q("aq7", "El clasificador de los libros es…", [["本"], ["个"], ["杯"], ["位"]], 0, "grammar"),
      q("aq8", "¿Qué significa 妈妈?", [["mamá"], ["caballo"], ["regañar"], ["cáñamo"]], 0, "vocabulary"),
      q("aq9", "«¿Y tú?» se dice…", [["你呢？"], ["你吗？"], ["你的？"], ["你了？"]], 0, "grammar"),
      q("aq10", "El tercer tono…", [["baja y luego sube"], ["es alto y plano"], ["sube"], ["baja tajante"]], 0, "pronunciation"),
    ],
  },
  {
    id: "a-unit-saludos",
    title: "Evaluación de unidad · Primeras palabras",
    description: "Evalúa la unidad de saludos y presentaciones: diálogo, vocabulario y gramática.",
    kind: "unit",
    hsk: 1,
    durationMin: 10,
    passScore: 70,
    exercises: [
      q("au1", "Te presentan a alguien. ¿Qué dices?", [["很高兴认识你！"], ["再见！"], ["没关系。"], ["不客气。"]], 0, "vocabulary"),
      q("au2", "«你叫什么名字？» pregunta por…", [["tu nombre"], ["tu edad"], ["tu país"], ["tu trabajo"]], 0, "reading"),
      q("au3", "«Soy española» se dice…", [["我是西班牙人。"], ["我在西班牙人。"], ["我有西班牙。"], ["西班牙是我。"]], 0, "grammar"),
      q("au4", "A 谢谢 respondes…", [["不客气"], ["没关系"], ["再见"], ["请"]], 0, "vocabulary"),
      q("au5", "A 对不起 respondes…", [["没关系"], ["不客气"], ["你好"], ["谢谢你"]], 0, "vocabulary"),
      q("au6", "¿Cuál lleva 吗?", [["你是老师吗？"], ["你叫什么吗？"], ["哪儿吗？"], ["为什么吗？"]], 0, "grammar"),
      q("au7", "你好吗 se responde con…", [["我很好。"], ["我叫李明。"], ["我是学生。"], ["再见。"]], 0, "reading"),
      q("au8", "«也» en 我也很好 significa…", [["también"], ["muy"], ["no"], ["y"]], 0, "vocabulary"),
    ],
  },
  {
    id: "a-vocab-hsk1",
    title: "Prueba de vocabulario · HSK 1",
    description: "Vocabulario esencial del nivel: comida, familia, verbos y tiempo.",
    kind: "vocabulary",
    hsk: 1,
    durationMin: 8,
    passScore: 70,
    exercises: [
      q("av1", "¿Qué significa 喝?", [["beber"], ["comer"], ["ir"], ["mirar"]], 0, "vocabulary"),
      q("av2", "«libro» se dice…", [["书"], ["水"], ["茶"], ["家"]], 0, "vocabulary"),
      q("av3", "¿Qué significa 明天?", [["mañana"], ["hoy"], ["ayer"], ["ahora"]], 0, "vocabulary"),
      q("av4", "«comprar» se dice…", [["买"], ["卖"], ["钱"], ["块"]], 0, "vocabulary"),
      q("av5", "¿Qué significa 朋友?", [["amigo"], ["familia"], ["profesor"], ["estudiante"]], 0, "vocabulary"),
      q("av6", "«gustar» se dice…", [["喜欢"], ["爱"], ["要"], ["想"]], 0, "vocabulary"),
      q("av7", "¿Qué significa 学校?", [["escuela"], ["casa"], ["hospital"], ["restaurante"]], 0, "vocabulary"),
      q("av8", "«agua» se dice…", [["水"], ["茶"], ["咖啡"], ["牛奶"]], 0, "vocabulary"),
      q("av9", "¿Qué significa 都?", [["todos"], ["muy"], ["también"], ["un poco"]], 0, "vocabulary"),
      q("av10", "«ocupado» se dice…", [["忙"], ["累"], ["好"], ["大"]], 0, "vocabulary"),
    ],
  },
  {
    id: "a-grammar-hsk1",
    title: "Prueba de gramática · HSK 1-2",
    description: "Estructuras esenciales: 是, 很, 的, negación, clasificadores y partículas.",
    kind: "grammar",
    hsk: 1,
    durationMin: 10,
    passScore: 70,
    exercises: [
      q("ag1", "Completa: 我___学生。", [["是"], ["很"], ["在"], ["有"]], 0, "grammar"),
      q("ag2", "Completa: 今天天气___好。", [["很"], ["是"], ["的"], ["吗"]], 0, "grammar"),
      q("ag3", "«El libro del profesor»:", [["老师的书"], ["书的老师"], ["老师书的"], ["的老师书"]], 0, "grammar"),
      q("ag4", "«Él no vino» (ayer):", [["他没来。"], ["他不来。"], ["他没有来吗。"], ["不他来。"]], 0, "grammar"),
      q("ag5", "Elige la correcta:", [["我有两个弟弟。"], ["我有二个弟弟。"], ["我有两弟弟。"], ["我两有个弟弟。"]], 0, "grammar"),
      q("ag6", "«Estoy leyendo»:", [["我在看书。"], ["我看在书。"], ["在我看书。"], ["我看书在。"]], 0, "grammar"),
      q("ag7", "«¿Sabes nadar?»:", [["你会游泳吗？"], ["你可以游泳吗？"], ["你要游泳吗？"], ["你游泳会吗？"]], 0, "grammar"),
      q("ag8", "El tiempo va…", [["antes del verbo"], ["después del verbo"], ["al final"], ["donde sea"]], 0, "grammar"),
    ],
  },
  {
    id: "a-mock-hsk1",
    title: "Simulacro HSK 1",
    description: "Simulacro reducido del examen oficial HSK 1: comprensión auditiva y lectura.",
    kind: "hsk-mock",
    hsk: 1,
    durationMin: 15,
    passScore: 60,
    exercises: [
      {
        id: "am1", type: "listening-choice", prompt: "Escucha y elige la traducción correcta.",
        audioText: "我很喜欢喝中国茶",
        options: [
          { id: "a", label: "Me gusta mucho el té chino" },
          { id: "b", label: "No me gusta el café" },
          { id: "c", label: "Bebo agua cada día" },
          { id: "d", label: "El té está caliente" },
        ],
        correct: "a", skill: "listening", hsk: 1,
      },
      {
        id: "am2", type: "listening-choice", prompt: "Escucha: ¿qué se pregunta?",
        audioText: "你爸爸做什么工作",
        options: [
          { id: "a", label: "El trabajo del padre" },
          { id: "b", label: "La edad del padre" },
          { id: "c", label: "Dónde vive el padre" },
          { id: "d", label: "El nombre del padre" },
        ],
        correct: "a", skill: "listening", hsk: 1,
      },
      q("am3", "Lee: 我家有五个人。¿Cuántos son?", [["5"], ["4"], ["3"], ["50"]], 0, "reading"),
      q("am4", "Lee: 他明天不来学校。¿Cuándo no viene?", [["mañana"], ["hoy"], ["ayer"], ["nunca"]], 0, "reading"),
      q("am5", "Completa: 你___哪国人？", [["是"], ["很"], ["在"], ["叫"]], 0, "grammar"),
      q("am6", "«¿Dónde está mi libro?»:", [["我的书在哪儿？"], ["哪儿是我的书吗？"], ["我的书是哪儿？"], ["书哪儿我的在？"]], 0, "grammar"),
      {
        id: "am7", type: "listening-choice", prompt: "Escucha el número.",
        audioText: "九十二",
        options: [
          { id: "a", label: "92" }, { id: "b", label: "29" }, { id: "c", label: "912" }, { id: "d", label: "20" },
        ],
        correct: "a", skill: "listening", hsk: 1,
      },
      q("am8", "Lee: 现在十点。¿Qué hora es?", [["las 10"], ["las 4"], ["las 12"], ["las 2"]], 0, "reading"),
    ],
  },
];

export function assessmentById(id: string): AssessmentDef | undefined {
  return ASSESSMENTS.find((a) => a.id === id);
}
