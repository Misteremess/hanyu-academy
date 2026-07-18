import type { Exercise, HskLevel, Skill } from "@/types";

export interface PlacementQuestion extends Exercise {
  /** Difficulty band used by the adaptive engine: 1 (HSK1 easy) … 6 (HSK5+) */
  band: number;
}

function pq(
  id: string,
  band: number,
  hsk: HskLevel,
  skill: Skill,
  prompt: string,
  options: [string, string?][],
  correctIndex: number,
  extras: Partial<Exercise> = {}
): PlacementQuestion {
  return {
    id,
    band,
    type: extras.audioText ? "listening-choice" : "multiple-choice",
    prompt,
    options: options.map(([label, sublabel], i) => ({ id: `o${i}`, label, sublabel })),
    correct: `o${correctIndex}`,
    skill,
    hsk,
    ...extras,
  };
}

/** Adaptive placement bank: bands 1-6, several skills per band. */
export const PLACEMENT_BANK: PlacementQuestion[] = [
  // Band 1 — absolute basics
  pq("p1-1", 1, 1, "vocabulary", "¿Qué significa 你好?", [["Hola"], ["Adiós"], ["Gracias"], ["Perdón"]], 0),
  pq("p1-2", 1, 1, "pronunciation", "En pinyin, la marca «ǎ» indica…", [["tercer tono (baja y sube)"], ["primer tono (plano)"], ["cuarto tono (desciende)"], ["ausencia de tono"]], 0),
  pq("p1-3", 1, 1, "characters", "¿Qué carácter significa «persona»?", [["人"], ["大"], ["山"], ["口"]], 0),
  pq("p1-4", 1, 1, "listening", "Escucha y elige lo que oyes.", [["你好"], ["谢谢"], ["再见"], ["请"]], 0, { audioText: "你好" }),
  // Band 2 — HSK1 core
  pq("p2-1", 2, 1, "grammar", "Elige la frase correcta:", [["我很累。"], ["我是累。"], ["累我很。"], ["我累是。"]], 0),
  pq("p2-2", 2, 1, "vocabulary", "«maestro/profesor» se dice…", [["老师"], ["学生"], ["朋友"], ["医生"]], 0),
  pq("p2-3", 2, 1, "reading", "Lee: 我有三本书。¿Cuántos libros?", [["3"], ["2"], ["13"], ["30"]], 0),
  pq("p2-4", 2, 1, "listening", "Escucha el número.", [["47"], ["74"], ["17"], ["40"]], 0, { audioText: "四十七" }),
  pq("p2-5", 2, 1, "grammar", "«¿Eres profesor?» se dice…", [["你是老师吗？"], ["你是吗老师？"], ["吗你是老师？"], ["你老师是？"]], 0),
  // Band 3 — HSK2
  pq("p3-1", 3, 2, "grammar", "«He estado en China» se dice…", [["我去过中国。"], ["我去了中国吗。"], ["我过去中国。"], ["我中国去过吗。"]], 0),
  pq("p3-2", 3, 2, "grammar", "Completa: 今天___昨天热。", [["比"], ["跟"], ["和"], ["从"]], 0),
  pq("p3-3", 3, 2, "vocabulary", "¿Qué significa 因为…所以…?", [["como… por eso…"], ["aunque… pero…"], ["si… entonces…"], ["ni… ni…"]], 0),
  pq("p3-4", 3, 2, "listening", "Escucha: ¿qué quiere hacer?", [["dormir"], ["comer"], ["trabajar"], ["estudiar"]], 0, { audioText: "我很累，想睡觉" }),
  pq("p3-5", 3, 2, "reading", "Lee: 他会说一点儿汉语。Él…", [["habla un poco de chino"], ["no habla chino"], ["enseña chino"], ["quiere aprender chino"]], 0),
  // Band 4 — HSK3
  pq("p4-1", 4, 3, "grammar", "Elige la frase correcta con 把:", [["请把门关上。"], ["请关把门上。"], ["把请门关上。"], ["请门把关上。"]], 0),
  pq("p4-2", 4, 3, "grammar", "«No entiendo (al escuchar)» se dice…", [["我听不懂。"], ["我不能听懂。"], ["我没听懂吗。"], ["我不听得懂。"]], 0),
  pq("p4-3", 4, 3, "vocabulary", "¿Qué significa 解决问题?", [["resolver un problema"], ["crear un problema"], ["explicar una pregunta"], ["evitar una discusión"]], 0),
  pq("p4-4", 4, 3, "listening", "Escucha: ¿dónde aprendió chino?", [["en Pekín"], ["en España"], ["en la escuela"], ["en casa"]], 0, { audioText: "我是在北京学的汉语" }),
  // Band 5 — HSK4
  pq("p5-1", 5, 4, "reading", "«随着经济的发展» significa…", [["con el desarrollo de la economía"], ["a pesar de la economía"], ["antes del desarrollo"], ["sin desarrollo económico"]], 0),
  pq("p5-2", 5, 4, "grammar", "Completa: 他___忙，___没时间吃饭。", [["越来越 / 甚至"], ["虽然 / 但是"], ["因为 / 所以"], ["不但 / 而且"]], 0),
  pq("p5-3", 5, 4, "vocabulary", "¿Qué significa 印象?", [["impresión"], ["imprenta"], ["imagen"], ["recuerdo"]], 0),
  // Band 6 — HSK5+
  pq("p6-1", 6, 5, "reading", "El chengyu 半途而废 significa…", [["abandonar a medio camino"], ["esforzarse al máximo"], ["llegar el primero"], ["empezar de nuevo"]], 0),
  pq("p6-2", 6, 5, "vocabulary", "¿Cuál es el registro de 鄙人?", [["humilde y arcaico (yo)"], ["insulto"], ["coloquial juvenil"], ["técnico"]], 0),
  pq("p6-3", 6, 5, "grammar", "«宁可…也不…» expresa…", [["preferir A antes que B"], ["ni A ni B"], ["tanto A como B"], ["primero A luego B"]], 0),
];
