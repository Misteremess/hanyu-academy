import type { Course, Exercise, Lesson, Level, Unit } from "@/types";

/* ------------------------------ Course & levels ---------------------------- */

export const COURSE: Course = {
  id: "zh-core",
  language: "zh",
  title: "Chino mandarín — Programa completo",
  description:
    "Itinerario intensivo desde cero absoluto hasta dominio profesional, estructurado sobre los niveles oficiales HSK.",
  levelIds: ["lv-hsk1", "lv-hsk2", "lv-hsk3", "lv-hsk4", "lv-hsk5", "lv-hsk6", "lv-hsk79"],
  status: "published",
};

export const LEVELS: Level[] = [
  {
    id: "lv-hsk1",
    courseId: "zh-core",
    hsk: 1,
    title: "HSK 1 · Fundamentos",
    subtitle: "Principiante",
    description:
      "El punto de partida: pinyin, tonos, primeros caracteres y las estructuras esenciales para presentarte y desenvolverte en situaciones básicas.",
    objectives: [
      "Dominar el sistema pinyin: iniciales, finales y sílabas",
      "Distinguir y producir los cuatro tonos y el tono neutro",
      "Presentarte y saludar con naturalidad",
      "Contar, decir fechas y preguntar precios",
      "Hablar de tu familia y tu rutina",
      "Leer y escribir tus primeros 50 caracteres",
      "Comprender el orden básico de la oración china",
    ],
    unitIds: ["u-pinyin", "u-saludos", "u-numeros", "u-familia", "u-rutinas"],
    estimatedHours: 60,
  },
  {
    id: "lv-hsk2",
    courseId: "zh-core",
    hsk: 2,
    title: "HSK 2 · Comunicación cotidiana",
    subtitle: "Básico",
    description:
      "Amplía tu capacidad de conversación: pasado y experiencia, comparaciones, compras, transporte y planes.",
    objectives: [
      "Narrar acciones pasadas con 了 y 过",
      "Comparar con 比 y expresar preferencias",
      "Comprar, pedir en restaurantes y moverte por la ciudad",
      "Hablar de planes, tiempo y clima",
      "Alcanzar 300 palabras y 150 caracteres",
    ],
    unitIds: [],
    estimatedHours: 80,
  },
  {
    id: "lv-hsk3",
    courseId: "zh-core",
    hsk: 3,
    title: "HSK 3 · Autonomía",
    subtitle: "Intermedio",
    description:
      "Estructuras complejas (把, complementos resultativos y direccionales), conversaciones extensas y primeras lecturas sin pinyin.",
    objectives: [
      "Dominar 把, 是…的 y complementos resultativos",
      "Mantener conversaciones de varios minutos",
      "Leer textos adaptados sin pinyin",
      "Escribir textos breves conectados",
      "Alcanzar 600 palabras y 300 caracteres",
    ],
    unitIds: [],
    estimatedHours: 110,
  },
  {
    id: "lv-hsk4",
    courseId: "zh-core",
    hsk: 4,
    title: "HSK 4 · Fluidez funcional",
    subtitle: "Intermedio alto",
    description:
      "Vocabulario profesional, matices de registro formal e informal, comprensión de vídeo y expresión escrita estructurada.",
    objectives: [
      "Discutir temas abstractos con conectores avanzados",
      "Comprender audio a velocidad casi nativa",
      "Distinguir registro formal e informal",
      "Redactar correos y textos argumentativos sencillos",
      "Alcanzar 1.200 palabras",
    ],
    unitIds: [],
    estimatedHours: 150,
  },
  {
    id: "lv-hsk5",
    courseId: "zh-core",
    hsk: 5,
    title: "HSK 5 · Competencia avanzada",
    subtitle: "Avanzado",
    description:
      "Lectura de prensa adaptada, debates, presentaciones y primeros chengyu. El chino deja de ser un obstáculo.",
    objectives: [
      "Leer artículos periodísticos adaptados",
      "Debatir y argumentar con fluidez",
      "Usar chengyu y expresiones idiomáticas frecuentes",
      "Escribir textos de 400+ caracteres",
      "Alcanzar 2.500 palabras",
    ],
    unitIds: [],
    estimatedHours: 220,
  },
  {
    id: "lv-hsk6",
    courseId: "zh-core",
    hsk: 6,
    title: "HSK 6 · Dominio",
    subtitle: "Avanzado superior",
    description:
      "Literatura adaptada, lenguaje académico y empresarial, comprensión de hablantes nativos a velocidad real.",
    objectives: [
      "Comprender nativos a velocidad natural",
      "Leer literatura y prensa general",
      "Negociar y presentar en entornos profesionales",
      "Redactar textos formales complejos",
      "Alcanzar 5.000 palabras",
    ],
    unitIds: [],
    estimatedHours: 300,
  },
  {
    id: "lv-hsk79",
    courseId: "zh-core",
    hsk: 7,
    title: "HSK 7-9 · Dominio profesional",
    subtitle: "Maestría",
    description:
      "El nivel de quien trabaja, investiga o vive plenamente en chino: matiz, retórica, cultura profunda y precisión nativa.",
    objectives: [
      "Expresarte con precisión y matiz en cualquier contexto",
      "Dominar lenguaje académico, técnico y literario",
      "Comprender dialectos de la norma y variantes regionales del estándar",
      "Producir textos profesionales de alto nivel",
    ],
    unitIds: [],
    estimatedHours: 500,
  },
];

/* ---------------------------------- Units ---------------------------------- */

export const UNITS: Unit[] = [
  {
    id: "u-pinyin",
    levelId: "lv-hsk1",
    order: 1,
    title: "El sistema de sonidos",
    subtitle: "Pinyin y tonos",
    description:
      "Antes de la primera palabra: cómo suena el chino. Pinyin, iniciales, finales, los cuatro tonos y el tono neutro.",
    lessonIds: ["l-pinyin-intro", "l-iniciales-finales", "l-tonos"],
    skills: ["pronunciation", "listening"],
  },
  {
    id: "u-saludos",
    levelId: "lv-hsk1",
    order: 2,
    title: "Primeras palabras",
    subtitle: "Saludos y presentaciones",
    description:
      "Saludar, presentarte, preguntar el nombre y despedirte. Tus primeras conversaciones reales.",
    lessonIds: ["l-nihao", "l-presentarse", "l-cortesia"],
    skills: ["speaking", "vocabulary", "characters"],
  },
  {
    id: "u-numeros",
    levelId: "lv-hsk1",
    order: 3,
    title: "Números y tiempo",
    subtitle: "Contar, fechas y precios",
    description:
      "Los números del 1 al 99, la hora, las fechas y cuánto cuestan las cosas.",
    lessonIds: ["l-numeros", "l-fechas", "l-precios"],
    skills: ["vocabulary", "listening", "grammar"],
  },
  {
    id: "u-familia",
    levelId: "lv-hsk1",
    order: 4,
    title: "Personas y familia",
    subtitle: "Hablar de los tuyos",
    description:
      "La familia, los amigos, las profesiones y la posesión con 的. Clasificadores para contar personas y cosas.",
    lessonIds: ["l-familia", "l-profesiones", "l-clasificadores"],
    skills: ["vocabulary", "grammar", "characters"],
  },
  {
    id: "u-rutinas",
    levelId: "lv-hsk1",
    order: 5,
    title: "Mi día a día",
    subtitle: "Rutinas y verbos básicos",
    description:
      "Comer, beber, ir, venir, estudiar y trabajar: el verbo en acción y el orden de la oración china.",
    lessonIds: ["l-verbos", "l-rutina-diaria", "l-repaso-hsk1"],
    skills: ["grammar", "speaking", "reading"],
  },
];

/* --------------------------------- Lessons --------------------------------- */

function mc(
  id: string,
  prompt: string,
  options: [string, string?][],
  correct: string,
  skill: Exercise["skill"],
  extras: Partial<Exercise> = {}
): Exercise {
  return {
    id,
    type: "multiple-choice",
    prompt,
    options: options.map(([label, sublabel], i) => ({ id: `o${i}`, label, sublabel })),
    correct,
    skill,
    hsk: 1,
    ...extras,
  };
}

export const LESSONS: Lesson[] = [
  {
    id: "l-pinyin-intro",
    unitId: "u-pinyin",
    order: 1,
    title: "Qué es el pinyin",
    subtitle: "El mapa de sonidos del chino",
    durationMin: 15,
    skills: ["pronunciation"],
    xp: 60,
    steps: [
      {
        id: "s1",
        type: "intro",
        title: "Bienvenido a tu primera clase",
        body: [
          "El chino no se escribe con letras, sino con caracteres. Entonces, ¿cómo sabemos cómo se pronuncia 你好? La respuesta es el pinyin: el sistema oficial de romanización del chino mandarín.",
          "El pinyin usa el alfabeto latino para representar los sonidos del chino. No es una traducción ni un idioma: es una guía de pronunciación que te acompañará durante todo el aprendizaje.",
        ],
      },
      {
        id: "s2",
        type: "objectives",
        title: "Objetivos de esta lección",
        body: [
          "Entender qué es el pinyin y para qué sirve.",
          "Conocer la estructura de una sílaba china: inicial + final + tono.",
          "Leer tus primeras sílabas en pinyin.",
        ],
      },
      {
        id: "s3",
        type: "explanation",
        title: "La sílaba china",
        body: [
          "Toda sílaba china tiene hasta tres partes: una inicial (consonante), una final (vocal o grupo vocálico) y un tono.",
          "Por ejemplo, en «mā» (妈, mamá): la inicial es «m», la final es «a» y el tono es el primero, marcado con la raya horizontal sobre la vocal.",
          "El chino mandarín tiene 21 iniciales y unas 36 finales. Combinadas con los tonos, producen alrededor de 1.300 sílabas posibles: muchas menos que en español. Por eso los tonos son imprescindibles: distinguen palabras que de otro modo sonarían igual.",
        ],
      },
      {
        id: "s4",
        type: "explanation",
        title: "El ejemplo clásico: ma",
        body: [
          "La sílaba «ma» puede significar cosas completamente distintas según el tono: mā (妈, mamá), má (麻, cáñamo), mǎ (马, caballo), mà (骂, regañar) y ma (吗, partícula de pregunta).",
          "Escucha cada una con el botón de audio y fíjate en cómo cambia la melodía de la sílaba. No te preocupes por producirlas todavía: primero, tu oído.",
        ],
      },
      {
        id: "s5",
        type: "exercise",
        title: "Comprueba lo esencial",
        exercise: mc(
          "e-pinyin-1",
          "¿Qué es el pinyin?",
          [
            ["Un sistema de escritura que sustituye a los caracteres"],
            ["Una guía de pronunciación con alfabeto latino"],
            ["Un dialecto del chino"],
            ["El nombre del alfabeto chino antiguo"],
          ],
          "o1",
          "pronunciation",
          { explanation: "El pinyin no sustituye a los caracteres: es la herramienta oficial para representar su pronunciación." }
        ),
      },
      {
        id: "s6",
        type: "summary",
        title: "Resumen",
        body: [
          "El pinyin representa los sonidos del chino con alfabeto latino.",
          "Cada sílaba tiene inicial, final y tono.",
          "Los tonos distinguen significados: mā, má, mǎ y mà son palabras diferentes.",
        ],
      },
    ],
  },
  {
    id: "l-iniciales-finales",
    unitId: "u-pinyin",
    order: 2,
    title: "Iniciales y finales",
    subtitle: "Las piezas de cada sílaba",
    durationMin: 20,
    skills: ["pronunciation", "listening"],
    xp: 70,
    steps: [
      {
        id: "s1",
        type: "intro",
        title: "Las piezas del puzle",
        body: [
          "Hoy desmontamos la sílaba china. Conocerás los grupos de iniciales que más cuestan a los hispanohablantes y las finales esenciales.",
        ],
      },
      {
        id: "s2",
        type: "explanation",
        title: "Iniciales fáciles y difíciles",
        body: [
          "Muchas iniciales suenan casi como en español: b, p, m, f, d, t, n, l. Otras exigen oído nuevo:",
          "· zh, ch, sh, r: se pronuncian con la lengua doblada hacia atrás (retroflejas). «zh» suena parecido a una «ch» suave; «r» recuerda a la «r» inglesa con vibración.",
          "· j, q, x: se pronuncian con la lengua plana y los labios estirados. «x» está entre «s» y «sh»; «q» es como «ch» pero más tensa.",
          "· z, c, s: «z» suena como «ds», «c» como «ts» (¡con soplo de aire!).",
        ],
      },
      {
        id: "s3",
        type: "explanation",
        title: "Finales esenciales",
        body: [
          "Las finales simples son a, o, e, i, u, ü. La «e» china suena entre «e» y «o» (como en «de» dicho con pereza). La «ü» es como la u francesa: di «i» con los labios de «u».",
          "Después vienen las compuestas: ai, ei, ao, ou, an, en, ang, eng, ong… La diferencia entre -n y -ng es clave: «an» termina con la lengua tocando los dientes; «ang» resuena en la nariz.",
        ],
      },
      {
        id: "s4",
        type: "exercise",
        title: "Práctica: retroflejas",
        exercise: mc(
          "e-inic-1",
          "¿Qué grupo de iniciales se pronuncia con la lengua doblada hacia atrás?",
          [["j, q, x"], ["zh, ch, sh, r"], ["z, c, s"], ["b, p, m, f"]],
          "o1",
          "pronunciation",
          { explanation: "zh, ch, sh y r son las retroflejas: la punta de la lengua se curva hacia el paladar." }
        ),
      },
      {
        id: "s5",
        type: "exercise",
        title: "Práctica: la ü",
        exercise: mc(
          "e-inic-2",
          "¿Cómo se pronuncia la final «ü»?",
          [
            ["Como la u española"],
            ["Como una i con labios redondeados de u"],
            ["Como ou"],
            ["Es muda"],
          ],
          "o1",
          "pronunciation",
          { explanation: "La ü se produce diciendo «i» mientras los labios forman una «u»: igual que la u francesa." }
        ),
      },
      {
        id: "s6",
        type: "summary",
        title: "Resumen",
        body: [
          "Iniciales retroflejas: zh, ch, sh, r. Palatales: j, q, x. Sibilantes: z, c, s.",
          "La ü es una i con labios redondeados.",
          "Distingue -n (dental) de -ng (nasal).",
        ],
      },
    ],
  },
  {
    id: "l-tonos",
    unitId: "u-pinyin",
    order: 3,
    title: "Los cuatro tonos",
    subtitle: "La melodía que cambia el significado",
    durationMin: 25,
    skills: ["pronunciation", "listening"],
    xp: 80,
    steps: [
      {
        id: "s1",
        type: "intro",
        title: "La música del chino",
        body: [
          "Los tonos son la parte más famosa —y más temida— del chino. La buena noticia: solo hay cuatro, más uno neutro, y siguen patrones completamente regulares.",
        ],
      },
      {
        id: "s2",
        type: "explanation",
        title: "Los cinco patrones",
        body: [
          "Primer tono (ā): alto y sostenido, como una nota mantenida. Piensa en un pitido: «aaaa».",
          "Segundo tono (á): ascendente, como cuando preguntas «¿qué?» con sorpresa.",
          "Tercer tono (ǎ): baja y luego sube, como un «mmm» pensativo. En el habla rápida a menudo solo baja.",
          "Cuarto tono (à): descendente y tajante, como una orden: «¡ya!».",
          "Tono neutro (a): breve y sin énfasis, se apoya en la sílaba anterior.",
        ],
      },
      {
        id: "s3",
        type: "explanation",
        title: "Cambios de tono (sandhi)",
        body: [
          "Dos terceros tonos seguidos: el primero se convierte en segundo. «nǐ hǎo» se pronuncia «ní hǎo».",
          "不 (bù) se convierte en bú delante de otro cuarto tono: bú shì.",
          "一 (yī) cambia según lo que sigue: yí delante de cuarto tono (yí ge), yì delante de los demás (yì bēi).",
        ],
      },
      {
        id: "s4",
        type: "exercise",
        title: "Identifica el tono",
        exercise: {
          id: "e-tonos-1",
          type: "tone-id",
          prompt: "Escucha la sílaba y elige el tono que oyes.",
          audioText: "妈",
          subject: "mā",
          options: [
            { id: "t1", label: "1.º tono", sublabel: "alto y plano" },
            { id: "t2", label: "2.º tono", sublabel: "ascendente" },
            { id: "t3", label: "3.º tono", sublabel: "baja y sube" },
            { id: "t4", label: "4.º tono", sublabel: "descendente" },
          ],
          correct: "t1",
          explanation: "mā (妈) lleva el primer tono: alto y sostenido.",
          skill: "listening",
          hsk: 1,
        },
      },
      {
        id: "s5",
        type: "exercise",
        title: "Sandhi del tercer tono",
        exercise: mc(
          "e-tonos-2",
          "¿Cómo se pronuncia realmente 你好 (nǐ hǎo)?",
          [["nǐ hǎo, ambos terceros"], ["ní hǎo: el primero pasa a segundo tono"], ["nì hào, ambos cuartos"], ["ni hao, sin tonos"]],
          "o1",
          "pronunciation",
          { explanation: "Cuando se juntan dos terceros tonos, el primero se pronuncia como segundo: ní hǎo." }
        ),
      },
      {
        id: "s6",
        type: "summary",
        title: "Resumen",
        body: [
          "1.º alto y plano · 2.º ascendente · 3.º baja-sube · 4.º descendente · neutro breve.",
          "Dos terceros tonos: el primero se vuelve segundo.",
          "不 y 一 cambian de tono según el contexto.",
        ],
      },
    ],
  },
  {
    id: "l-nihao",
    unitId: "u-saludos",
    order: 1,
    title: "你好 — Hola",
    subtitle: "Tu primer diálogo",
    durationMin: 20,
    skills: ["speaking", "vocabulary", "characters"],
    xp: 80,
    steps: [
      {
        id: "s1",
        type: "intro",
        title: "Tu primera conversación",
        body: [
          "Hoy pronuncias tus primeras palabras reales en chino. Al terminar sabrás saludar, preguntar cómo está alguien y responder.",
        ],
      },
      {
        id: "s2",
        type: "vocabulary",
        title: "Vocabulario nuevo",
        vocabIds: ["ni3", "hao3", "wo3", "ma5", "hen3", "xiexie", "zaijian"],
      },
      {
        id: "s3",
        type: "dialogue",
        title: "Diálogo: en el pasillo",
        dialogue: [
          { speaker: "李明", hanzi: "你好！", pinyin: "nǐ hǎo!", translation: "¡Hola!" },
          { speaker: "Ana", hanzi: "你好！你好吗？", pinyin: "nǐ hǎo! nǐ hǎo ma?", translation: "¡Hola! ¿Cómo estás?" },
          { speaker: "李明", hanzi: "我很好，谢谢。你呢？", pinyin: "wǒ hěn hǎo, xièxie. nǐ ne?", translation: "Muy bien, gracias. ¿Y tú?" },
          { speaker: "Ana", hanzi: "我也很好。再见！", pinyin: "wǒ yě hěn hǎo. zàijiàn!", translation: "Yo también estoy bien. ¡Adiós!" },
          { speaker: "李明", hanzi: "再见！", pinyin: "zàijiàn!", translation: "¡Adiós!" },
        ],
      },
      {
        id: "s4",
        type: "grammar",
        title: "Gramática: 吗 y 很",
        grammarIds: ["g-ma", "g-hen"],
      },
      {
        id: "s5",
        type: "writing",
        title: "Escritura: 你 y 好",
        characterIds: ["c-ni", "c-hao"],
        body: ["Observa la animación del orden de trazos y practica cada carácter en la cuadrícula."],
      },
      {
        id: "s6",
        type: "exercise",
        title: "Comprensión",
        exercise: mc(
          "e-nihao-1",
          "¿Cómo respondes a «你好吗？»?",
          [["我很好，谢谢。", "wǒ hěn hǎo, xièxie."], ["再见！", "zàijiàn!"], ["你好！", "nǐ hǎo!"], ["谢谢。", "xièxie."]],
          "o0",
          "speaking",
          { explanation: "«¿Cómo estás?» se responde con tu estado: 我很好 (estoy muy bien)." }
        ),
      },
      {
        id: "s7",
        type: "exercise",
        title: "Ordena la frase",
        exercise: {
          id: "e-nihao-2",
          type: "order-words",
          prompt: "Ordena las palabras para decir «Yo estoy muy bien».",
          tokens: [
            { id: "t1", label: "我" },
            { id: "t2", label: "很" },
            { id: "t3", label: "好" },
          ],
          correct: ["t1", "t2", "t3"],
          explanation: "Sujeto + 很 + adjetivo: 我很好.",
          skill: "grammar",
          hsk: 1,
        },
      },
      {
        id: "s8",
        type: "summary",
        title: "Resumen",
        body: [
          "你好 para saludar; 你好吗 para preguntar cómo está alguien.",
          "Responde con 我很好 y devuelve la pregunta con 你呢.",
          "再见 para despedirte; 谢谢 para dar las gracias.",
        ],
      },
    ],
  },
  {
    id: "l-presentarse",
    unitId: "u-saludos",
    order: 2,
    title: "Me llamo…",
    subtitle: "Presentarse y preguntar el nombre",
    durationMin: 20,
    skills: ["speaking", "vocabulary", "grammar"],
    xp: 80,
    steps: [
      {
        id: "s1",
        type: "intro",
        title: "¿Cómo te llamas?",
        body: ["Presentarte es la llave de cualquier conversación. Hoy aprendes a decir tu nombre, tu nacionalidad y tu ocupación."],
      },
      {
        id: "s2",
        type: "vocabulary",
        title: "Vocabulario nuevo",
        vocabIds: ["jiao4", "mingzi", "shenme", "shi4", "ren2", "zhongguo", "laoshi", "xuesheng"],
      },
      {
        id: "s3",
        type: "dialogue",
        title: "Diálogo: primer día de clase",
        dialogue: [
          { speaker: "老师", hanzi: "你好！你叫什么名字？", pinyin: "nǐ hǎo! nǐ jiào shénme míngzi?", translation: "¡Hola! ¿Cómo te llamas?" },
          { speaker: "Ana", hanzi: "我叫 Ana。", pinyin: "wǒ jiào Ana.", translation: "Me llamo Ana." },
          { speaker: "老师", hanzi: "你是哪国人？", pinyin: "nǐ shì nǎ guó rén?", translation: "¿De qué país eres?" },
          { speaker: "Ana", hanzi: "我是西班牙人。我是学生。", pinyin: "wǒ shì xībānyárén. wǒ shì xuésheng.", translation: "Soy española. Soy estudiante." },
        ],
      },
      { id: "s4", type: "grammar", title: "Gramática: oraciones con 是", grammarIds: ["g-shi"] },
      {
        id: "s5",
        type: "exercise",
        title: "Elige la respuesta",
        exercise: mc(
          "e-pres-1",
          "«你叫什么名字？» significa…",
          [["¿Cómo te llamas?"], ["¿De dónde eres?"], ["¿Cómo estás?"], ["¿Qué haces?"]],
          "o0",
          "reading",
          { explanation: "叫 = llamarse; 什么名字 = qué nombre." }
        ),
      },
      {
        id: "s6",
        type: "exercise",
        title: "Construye la frase",
        exercise: {
          id: "e-pres-2",
          type: "order-words",
          prompt: "Ordena para decir «Soy estudiante».",
          tokens: [
            { id: "t1", label: "我" },
            { id: "t2", label: "是" },
            { id: "t3", label: "学生" },
          ],
          correct: ["t1", "t2", "t3"],
          explanation: "A + 是 + B: 我是学生.",
          skill: "grammar",
          hsk: 1,
        },
      },
      {
        id: "s7",
        type: "summary",
        title: "Resumen",
        body: ["我叫… para tu nombre; 我是…人 para tu nacionalidad; 我是学生/老师 para tu ocupación."],
      },
    ],
  },
  {
    id: "l-cortesia",
    unitId: "u-saludos",
    order: 3,
    title: "Gracias, perdón, por favor",
    subtitle: "Fórmulas de cortesía",
    durationMin: 15,
    skills: ["speaking", "vocabulary", "culture"],
    xp: 70,
    steps: [
      {
        id: "s1",
        type: "intro",
        title: "La cortesía china",
        body: [
          "La cortesía en China funciona distinto que en España: se dan menos las gracias entre personas cercanas (marcaría distancia), pero las fórmulas son esenciales con desconocidos.",
        ],
      },
      {
        id: "s2",
        type: "vocabulary",
        title: "Vocabulario nuevo",
        vocabIds: ["xiexie", "duibuqi", "qing3", "zaijian"],
      },
      {
        id: "s3",
        type: "explanation",
        title: "Responder a las gracias",
        body: [
          "A 谢谢 se responde 不客气 (bú kèqi, «de nada», literalmente «no seas cortés») o 不用谢 (bú yòng xiè, «no hace falta agradecer»).",
          "A 对不起 (lo siento) se responde 没关系 (méi guānxi, «no pasa nada»).",
        ],
      },
      {
        id: "s4",
        type: "exercise",
        title: "Práctica",
        exercise: mc(
          "e-cort-1",
          "Alguien te dice 谢谢. ¿Qué respondes?",
          [["不客气", "bú kèqi"], ["对不起", "duìbuqǐ"], ["再见", "zàijiàn"], ["你好", "nǐ hǎo"]],
          "o0",
          "speaking",
          { explanation: "不客气 es la respuesta natural a las gracias." }
        ),
      },
      {
        id: "s5",
        type: "summary",
        title: "Resumen",
        body: ["谢谢 → 不客气 · 对不起 → 没关系 · 请 suaviza cualquier petición."],
      },
    ],
  },
  {
    id: "l-numeros",
    unitId: "u-numeros",
    order: 1,
    title: "Números del 0 al 99",
    subtitle: "El sistema más lógico del mundo",
    durationMin: 20,
    skills: ["vocabulary", "listening"],
    xp: 80,
    steps: [
      {
        id: "s1",
        type: "intro",
        title: "Un sistema perfecto",
        body: [
          "Los números chinos son de una lógica absoluta: aprende diez palabras y sabrás contar hasta 99. Once es «diez-uno» (十一), veinte es «dos-diez» (二十), y noventa y nueve es «nueve-diez-nueve» (九十九).",
        ],
      },
      {
        id: "s2",
        type: "vocabulary",
        title: "Los diez primeros",
        vocabIds: ["yi1", "er4", "san1", "si4", "wu3", "liu4", "qi1", "ba1", "jiu3", "shi2"],
      },
      {
        id: "s3",
        type: "explanation",
        title: "Componer números",
        body: [
          "11-19: 十 + unidad → 十一 (11), 十五 (15).",
          "Decenas: unidad + 十 → 二十 (20), 五十 (50).",
          "Combinados: 二十三 (23), 九十八 (98).",
          "Ojo: para «dos» delante de clasificador se usa 两 (liǎng), no 二: 两个人 (dos personas).",
        ],
      },
      {
        id: "s4",
        type: "exercise",
        title: "Lee el número",
        exercise: mc("e-num-1", "¿Qué número es 四十七?", [["47"], ["74"], ["407"], ["14"]], "o0", "reading", {
          explanation: "四十 = 40, 七 = 7 → 47.",
        }),
      },
      {
        id: "s5",
        type: "exercise",
        title: "Escucha y elige",
        exercise: {
          id: "e-num-2",
          type: "listening-choice",
          prompt: "Escucha el número y elige el correcto.",
          audioText: "六十八",
          options: [
            { id: "a", label: "68" },
            { id: "b", label: "86" },
            { id: "c", label: "16" },
            { id: "d", label: "60" },
          ],
          correct: "a",
          explanation: "六十八: 60 + 8 = 68.",
          skill: "listening",
          hsk: 1,
        },
      },
      { id: "s6", type: "summary", title: "Resumen", body: ["Diez palabras bastan para llegar a 99. 两 sustituye a 二 delante de clasificadores."] },
    ],
  },
  {
    id: "l-fechas",
    unitId: "u-numeros",
    order: 2,
    title: "Fechas y días",
    subtitle: "Hoy, mañana y el calendario",
    durationMin: 20,
    skills: ["vocabulary", "grammar"],
    xp: 80,
    steps: [
      {
        id: "s1",
        type: "intro",
        title: "El calendario chino moderno",
        body: [
          "Meses y días de la semana también son números: enero es «mes uno» (一月), el lunes es «día de la semana uno» (星期一). Solo el domingo es especial: 星期天.",
        ],
      },
      {
        id: "s2",
        type: "vocabulary",
        title: "Vocabulario de tiempo",
        vocabIds: ["jintian", "mingtian", "zuotian"],
      },
      {
        id: "s3",
        type: "explanation",
        title: "Fechas completas",
        body: [
          "El orden es siempre de mayor a menor: año → mes → día. 2026年7月18日 = 18 de julio de 2026.",
          "年 (nián) = año, 月 (yuè) = mes, 日/号 (rì/hào) = día.",
          "Los días de la semana: 星期一 (lunes) … 星期六 (sábado), 星期天/星期日 (domingo).",
        ],
      },
      {
        id: "s4",
        type: "exercise",
        title: "Lee la fecha",
        exercise: mc("e-fecha-1", "¿Qué fecha es 十月一日?", [["1 de octubre"], ["10 de enero"], ["1 de noviembre"], ["11 de octubre"]], "o0", "reading", {
          explanation: "十月 = mes 10 (octubre), 一日 = día 1.",
        }),
      },
      { id: "s5", type: "summary", title: "Resumen", body: ["Fechas de mayor a menor: 年 → 月 → 日. Días de la semana con 星期 + número."] },
    ],
  },
  {
    id: "l-precios",
    unitId: "u-numeros",
    order: 3,
    title: "¿Cuánto cuesta?",
    subtitle: "Precios y compras básicas",
    durationMin: 20,
    skills: ["speaking", "vocabulary", "listening"],
    xp: 80,
    steps: [
      { id: "s1", type: "intro", title: "En el mercado", body: ["Preguntar precios es de las primeras cosas que usarás en China. La moneda es el yuan (元), llamado coloquialmente 块 (kuài)."] },
      { id: "s2", type: "vocabulary", title: "Vocabulario nuevo", vocabIds: ["duoshao", "qian2", "mai3", "zhe4", "na4"] },
      {
        id: "s3",
        type: "dialogue",
        title: "Diálogo: comprando fruta",
        dialogue: [
          { speaker: "Ana", hanzi: "你好，这个多少钱？", pinyin: "nǐ hǎo, zhè ge duōshao qián?", translation: "Hola, ¿cuánto cuesta esto?" },
          { speaker: "老板", hanzi: "五块钱。", pinyin: "wǔ kuài qián.", translation: "Cinco yuanes." },
          { speaker: "Ana", hanzi: "好，我买两个。", pinyin: "hǎo, wǒ mǎi liǎng ge.", translation: "Vale, me llevo dos." },
          { speaker: "老板", hanzi: "十块。谢谢！", pinyin: "shí kuài. xièxie!", translation: "Diez yuanes. ¡Gracias!" },
        ],
      },
      {
        id: "s4",
        type: "exercise",
        title: "Comprensión",
        exercise: mc(
          "e-prec-1",
          "¿Cómo preguntas el precio de algo?",
          [["这个多少钱？", "zhè ge duōshao qián?"], ["你叫什么名字？", "nǐ jiào shénme míngzi?"], ["你好吗？", "nǐ hǎo ma?"], ["你去哪儿？", "nǐ qù nǎr?"]],
          "o0",
          "speaking",
          { explanation: "多少钱 = ¿cuánto dinero? Es la fórmula estándar para preguntar precios." }
        ),
      },
      { id: "s5", type: "summary", title: "Resumen", body: ["多少钱 para preguntar precios; 块 es la palabra coloquial para el yuan; recuerda 两 para «dos» + clasificador."] },
    ],
  },
  {
    id: "l-familia",
    unitId: "u-familia",
    order: 1,
    title: "Mi familia",
    subtitle: "Padres, hermanos y la partícula 的",
    durationMin: 20,
    skills: ["vocabulary", "grammar", "characters"],
    xp: 80,
    steps: [
      {
        id: "s1",
        type: "intro",
        title: "La familia china",
        body: [
          "El chino distingue con precisión a cada miembro de la familia: no es lo mismo un hermano mayor (哥哥) que uno menor (弟弟). Hoy empezamos por el núcleo: padres y hermanos.",
        ],
      },
      { id: "s2", type: "vocabulary", title: "Vocabulario nuevo", vocabIds: ["mama", "baba", "jia1", "you3", "mei2you", "ai4"] },
      { id: "s3", type: "grammar", title: "Gramática: posesión con 的", grammarIds: ["g-de"] },
      {
        id: "s4",
        type: "dialogue",
        title: "Diálogo: fotos de familia",
        dialogue: [
          { speaker: "李明", hanzi: "这是你的家吗？", pinyin: "zhè shì nǐ de jiā ma?", translation: "¿Esta es tu familia?" },
          { speaker: "Ana", hanzi: "是。这是我爸爸，这是我妈妈。", pinyin: "shì. zhè shì wǒ bàba, zhè shì wǒ māma.", translation: "Sí. Este es mi padre y esta es mi madre." },
          { speaker: "李明", hanzi: "你有哥哥吗？", pinyin: "nǐ yǒu gēge ma?", translation: "¿Tienes hermanos mayores?" },
          { speaker: "Ana", hanzi: "没有，我有一个弟弟。", pinyin: "méiyǒu, wǒ yǒu yí ge dìdi.", translation: "No, tengo un hermano menor." },
        ],
      },
      { id: "s5", type: "writing", title: "Escritura: 好 y 妈", characterIds: ["c-hao", "c-ma"] },
      {
        id: "s6",
        type: "exercise",
        title: "Práctica de 的",
        exercise: mc(
          "e-fam-1",
          "¿Cuál es la forma más natural de decir «mi madre»?",
          [["我妈妈"], ["我的的妈妈"], ["妈妈我"], ["的我妈妈"]],
          "o0",
          "grammar",
          { explanation: "Con familiares, 的 se omite: 我妈妈 es lo natural." }
        ),
      },
      { id: "s7", type: "summary", title: "Resumen", body: ["有/没有 para tener; 的 marca posesión pero se omite con la familia."] },
    ],
  },
  {
    id: "l-profesiones",
    unitId: "u-familia",
    order: 2,
    title: "¿A qué te dedicas?",
    subtitle: "Profesiones y lugares de trabajo",
    durationMin: 20,
    skills: ["vocabulary", "speaking"],
    xp: 80,
    steps: [
      { id: "s1", type: "intro", title: "Trabajo e identidad", body: ["Preguntar por el trabajo es una forma habitual de iniciar conversación en China. Hoy aprendes las profesiones básicas y a decir dónde trabaja alguien."] },
      { id: "s2", type: "vocabulary", title: "Vocabulario nuevo", vocabIds: ["laoshi", "xuesheng", "gongzuo", "zai4", "nar3"] },
      {
        id: "s3",
        type: "dialogue",
        title: "Diálogo: hablando de trabajo",
        dialogue: [
          { speaker: "李明", hanzi: "你妈妈做什么工作？", pinyin: "nǐ māma zuò shénme gōngzuò?", translation: "¿En qué trabaja tu madre?" },
          { speaker: "Ana", hanzi: "她是医生，在医院工作。", pinyin: "tā shì yīshēng, zài yīyuàn gōngzuò.", translation: "Es médica, trabaja en un hospital." },
          { speaker: "李明", hanzi: "你呢？", pinyin: "nǐ ne?", translation: "¿Y tú?" },
          { speaker: "Ana", hanzi: "我是学生，我学汉语。", pinyin: "wǒ shì xuésheng, wǒ xué hànyǔ.", translation: "Soy estudiante, estudio chino." },
        ],
      },
      {
        id: "s4",
        type: "exercise",
        title: "Comprensión",
        exercise: mc(
          "e-prof-1",
          "«在医院工作» significa…",
          [["trabajar en un hospital"], ["ser médico"], ["ir al hospital"], ["estar enfermo"]],
          "o0",
          "reading",
          { explanation: "在 + lugar + verbo: la acción ocurre en ese lugar." }
        ),
      },
      { id: "s5", type: "summary", title: "Resumen", body: ["做什么工作 para preguntar la profesión; 在 + lugar + 工作 para decir dónde se trabaja."] },
    ],
  },
  {
    id: "l-clasificadores",
    unitId: "u-familia",
    order: 3,
    title: "Contar en chino",
    subtitle: "Los clasificadores",
    durationMin: 20,
    skills: ["grammar", "vocabulary"],
    xp: 80,
    steps: [
      { id: "s1", type: "intro", title: "Una pieza que el español no tiene", body: ["En chino no se dice «tres libros» sino «tres 本 libros». Esa palabra intermedia es el clasificador, y hoy la dominas."] },
      { id: "s2", type: "grammar", title: "Gramática: clasificadores", grammarIds: ["g-classifiers"] },
      { id: "s3", type: "vocabulary", title: "Vocabulario nuevo", vocabIds: ["ge4", "shu1", "duo1"] },
      {
        id: "s4",
        type: "exercise",
        title: "Elige el clasificador",
        exercise: mc("e-clas-1", "Tres libros se dice…", [["三本书"], ["三书"], ["三个书"], ["书三本"]], "o0", "grammar", {
          explanation: "本 es el clasificador de los libros: 三本书.",
        }),
      },
      {
        id: "s5",
        type: "exercise",
        title: "Ordena la frase",
        exercise: {
          id: "e-clas-2",
          type: "order-words",
          prompt: "Ordena para decir «Tengo dos amigos».",
          tokens: [
            { id: "t1", label: "我" },
            { id: "t2", label: "有" },
            { id: "t3", label: "两个" },
            { id: "t4", label: "朋友" },
          ],
          correct: ["t1", "t2", "t3", "t4"],
          explanation: "我有 + número + clasificador + sustantivo.",
          skill: "grammar",
          hsk: 1,
        },
      },
      { id: "s6", type: "summary", title: "Resumen", body: ["Número + clasificador + sustantivo, siempre. 个 es el genérico; 本 para libros; 杯 para vasos."] },
    ],
  },
  {
    id: "l-verbos",
    unitId: "u-rutinas",
    order: 1,
    title: "Verbos en acción",
    subtitle: "Comer, beber, ir, venir",
    durationMin: 20,
    skills: ["grammar", "vocabulary"],
    xp: 80,
    steps: [
      { id: "s1", type: "intro", title: "El verbo chino: sin conjugaciones", body: ["Buenas noticias: los verbos chinos no se conjugan. 我吃, 你吃, 他吃 — el verbo nunca cambia. Todo el trabajo lo hacen el orden y las partículas."] },
      { id: "s2", type: "vocabulary", title: "Vocabulario nuevo", vocabIds: ["chi1", "he1", "qu4", "lai2", "kan4", "shuo1", "cha2", "shui3", "mifan"] },
      { id: "s3", type: "grammar", title: "Gramática: el orden S-V-O", grammarIds: ["g-svo"] },
      {
        id: "s4",
        type: "exercise",
        title: "Construye la frase",
        exercise: {
          id: "e-verb-1",
          type: "order-words",
          prompt: "Ordena para decir «Mañana voy a la escuela».",
          tokens: [
            { id: "t1", label: "我" },
            { id: "t2", label: "明天" },
            { id: "t3", label: "去" },
            { id: "t4", label: "学校" },
          ],
          correct: ["t1", "t2", "t3", "t4"],
          explanation: "El tiempo (明天) va antes del verbo: 我明天去学校.",
          skill: "grammar",
          hsk: 1,
        },
      },
      {
        id: "s5",
        type: "exercise",
        title: "Traduce",
        exercise: mc("e-verb-2", "«我喝茶» significa…", [["Bebo té"], ["Como arroz"], ["Voy a casa"], ["Leo un libro"]], "o0", "reading", {
          explanation: "喝 = beber, 茶 = té.",
        }),
      },
      { id: "s6", type: "summary", title: "Resumen", body: ["Los verbos no se conjugan. El orden es S-V-O y el tiempo va antes del verbo."] },
    ],
  },
  {
    id: "l-rutina-diaria",
    unitId: "u-rutinas",
    order: 2,
    title: "Un día normal",
    subtitle: "Rutinas y negación",
    durationMin: 25,
    skills: ["grammar", "speaking", "reading"],
    xp: 90,
    steps: [
      { id: "s1", type: "intro", title: "Describe tu día", body: ["Con lo que ya sabes más la negación con 不 y 没, hoy podrás describir un día completo de tu vida."] },
      { id: "s2", type: "vocabulary", title: "Vocabulario nuevo", vocabIds: ["shuijiao", "qichuang", "gongzuo", "mang2", "lei4", "xihuan"] },
      { id: "s3", type: "grammar", title: "Gramática: 不 y 没", grammarIds: ["g-bu-mei"] },
      {
        id: "s4",
        type: "dialogue",
        title: "Diálogo: rutinas",
        dialogue: [
          { speaker: "李明", hanzi: "你几点起床？", pinyin: "nǐ jǐ diǎn qǐchuáng?", translation: "¿A qué hora te levantas?" },
          { speaker: "Ana", hanzi: "我七点起床。你呢？", pinyin: "wǒ qī diǎn qǐchuáng. nǐ ne?", translation: "Me levanto a las siete. ¿Y tú?" },
          { speaker: "李明", hanzi: "我八点。我不喜欢早起。", pinyin: "wǒ bā diǎn. wǒ bù xǐhuan zǎo qǐ.", translation: "A las ocho. No me gusta madrugar." },
        ],
      },
      {
        id: "s5",
        type: "exercise",
        title: "Elige la negación",
        exercise: mc(
          "e-rut-1",
          "«Ayer no fui a la escuela» se dice…",
          [["昨天我没去学校。"], ["昨天我不去学校。"], ["昨天我没有学校。"], ["我不昨天去学校。"]],
          "o0",
          "grammar",
          { explanation: "Acción pasada no realizada: se niega con 没." }
        ),
      },
      { id: "s6", type: "summary", title: "Resumen", body: ["不 niega presente/hábitos; 没 niega el pasado. 几点 pregunta la hora de una acción."] },
    ],
  },
  {
    id: "l-repaso-hsk1",
    unitId: "u-rutinas",
    order: 3,
    title: "Repaso del nivel",
    subtitle: "Todo lo aprendido, junto",
    durationMin: 30,
    skills: ["grammar", "vocabulary", "reading", "listening"],
    xp: 120,
    steps: [
      { id: "s1", type: "intro", title: "Mirada atrás", body: ["Has llegado al final del primer tramo. Esta lección repasa lo esencial antes de la evaluación de unidad. Tómatela como un examen amistoso."] },
      {
        id: "s2",
        type: "exercise",
        title: "Repaso 1: presentaciones",
        exercise: mc("e-rep-1", "¿Cómo preguntas el nombre de alguien?", [["你叫什么名字？"], ["你好吗？"], ["你去哪儿？"], ["多少钱？"]], "o0", "vocabulary", {}),
      },
      {
        id: "s3",
        type: "exercise",
        title: "Repaso 2: gramática",
        exercise: mc("e-rep-2", "¿Cuál es correcta?", [["我很忙。"], ["我是忙。"], ["我忙是。"], ["很我忙。"]], "o0", "grammar", {
          explanation: "Adjetivo con 很, sin 是.",
        }),
      },
      {
        id: "s4",
        type: "exercise",
        title: "Repaso 3: escucha",
        exercise: {
          id: "e-rep-3",
          type: "listening-choice",
          prompt: "Escucha y elige lo que oyes.",
          audioText: "我有两个弟弟",
          options: [
            { id: "a", label: "我有两个弟弟", sublabel: "Tengo dos hermanos menores" },
            { id: "b", label: "我有两个哥哥", sublabel: "Tengo dos hermanos mayores" },
            { id: "c", label: "我没有弟弟", sublabel: "No tengo hermanos menores" },
            { id: "d", label: "我有一个弟弟", sublabel: "Tengo un hermano menor" },
          ],
          correct: "a",
          skill: "listening",
          hsk: 1,
        },
      },
      {
        id: "s5",
        type: "exercise",
        title: "Repaso 4: ordena",
        exercise: {
          id: "e-rep-4",
          type: "order-words",
          prompt: "Ordena para decir «¿Cuánto cuesta este libro?»",
          tokens: [
            { id: "t1", label: "这本" },
            { id: "t2", label: "书" },
            { id: "t3", label: "多少" },
            { id: "t4", label: "钱" },
          ],
          correct: ["t1", "t2", "t3", "t4"],
          skill: "grammar",
          hsk: 1,
        },
      },
      {
        id: "s6",
        type: "summary",
        title: "¡Nivel completado!",
        body: [
          "Sabes saludar, presentarte, contar, hablar de tu familia y describir tu rutina.",
          "Siguiente parada: la evaluación de unidad y el nivel HSK 2.",
        ],
      },
    ],
  },
];

export function lessonById(id: string): Lesson | undefined {
  return LESSONS.find((l) => l.id === id);
}
export function unitById(id: string): Unit | undefined {
  return UNITS.find((u) => u.id === id);
}
export function levelById(id: string): Level | undefined {
  return LEVELS.find((l) => l.id === id);
}
export function lessonsOfUnit(unitId: string): Lesson[] {
  return LESSONS.filter((l) => l.unitId === unitId).sort((a, b) => a.order - b.order);
}
