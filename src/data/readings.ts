import type { Reading } from "@/types";

export const READINGS: Reading[] = [
  {
    id: "r-wo-de-yitian",
    title: "我的一天 — Mi día",
    type: "story",
    hsk: 1,
    wordCount: 58,
    summary: "Una estudiante describe su rutina diaria: levantarse, estudiar chino y descansar.",
    paragraphs: [
      { hanzi: "我叫安娜，我是学生。", pinyin: "wǒ jiào ānnà, wǒ shì xuésheng.", translation: "Me llamo Ana, soy estudiante." },
      { hanzi: "我七点起床，喝一杯咖啡。", pinyin: "wǒ qī diǎn qǐchuáng, hē yì bēi kāfēi.", translation: "Me levanto a las siete y tomo un café." },
      { hanzi: "我很喜欢学汉语。", pinyin: "wǒ hěn xǐhuan xué hànyǔ.", translation: "Me gusta mucho estudiar chino." },
      { hanzi: "晚上我看书，十一点睡觉。", pinyin: "wǎnshang wǒ kàn shū, shíyī diǎn shuìjiào.", translation: "Por la noche leo y me acuesto a las once." },
    ],
    questions: [
      {
        id: "rq-1",
        type: "multiple-choice",
        prompt: "¿A qué hora se levanta Ana?",
        options: [
          { id: "a", label: "A las siete" },
          { id: "b", label: "A las once" },
          { id: "c", label: "A las ocho" },
          { id: "d", label: "No se dice" },
        ],
        correct: "a",
        skill: "reading",
        hsk: 1,
      },
    ],
  },
  {
    id: "r-zai-fandian",
    title: "在饭店 — En el restaurante",
    type: "conversation",
    hsk: 1,
    wordCount: 52,
    summary: "Una conversación sencilla pidiendo comida en un restaurante.",
    paragraphs: [
      { hanzi: "服务员：你好！你要什么？", pinyin: "fúwùyuán: nǐ hǎo! nǐ yào shénme?", translation: "Camarero: ¡Hola! ¿Qué desea?" },
      { hanzi: "客人：我要米饭和茶。", pinyin: "kèrén: wǒ yào mǐfàn hé chá.", translation: "Cliente: Quiero arroz y té." },
      { hanzi: "服务员：好的。一共十五块。", pinyin: "fúwùyuán: hǎo de. yígòng shíwǔ kuài.", translation: "Camarero: Muy bien. En total, quince yuanes." },
      { hanzi: "客人：谢谢！", pinyin: "kèrén: xièxie!", translation: "Cliente: ¡Gracias!" },
    ],
    questions: [
      {
        id: "rq-2",
        type: "multiple-choice",
        prompt: "¿Cuánto cuesta la comida?",
        options: [
          { id: "a", label: "15 yuanes" },
          { id: "b", label: "5 yuanes" },
          { id: "c", label: "50 yuanes" },
          { id: "d", label: "10 yuanes" },
        ],
        correct: "a",
        skill: "reading",
        hsk: 1,
      },
    ],
  },
  {
    id: "r-wo-de-jia",
    title: "我的家 — Mi familia",
    type: "story",
    hsk: 1,
    wordCount: 55,
    summary: "Presentación de una familia: padres, hermano y la mascota.",
    paragraphs: [
      { hanzi: "我家有四个人：爸爸、妈妈、弟弟和我。", pinyin: "wǒ jiā yǒu sì ge rén: bàba, māma, dìdi hé wǒ.", translation: "En mi familia somos cuatro: papá, mamá, mi hermano menor y yo." },
      { hanzi: "爸爸是老师，妈妈是医生。", pinyin: "bàba shì lǎoshī, māma shì yīshēng.", translation: "Papá es profesor y mamá es médica." },
      { hanzi: "弟弟很小，他六岁。", pinyin: "dìdi hěn xiǎo, tā liù suì.", translation: "Mi hermano es pequeño, tiene seis años." },
      { hanzi: "我们都很爱我们的家。", pinyin: "wǒmen dōu hěn ài wǒmen de jiā.", translation: "Todos queremos mucho a nuestra familia." },
    ],
    questions: [
      {
        id: "rq-3",
        type: "multiple-choice",
        prompt: "¿Cuántas personas hay en la familia?",
        options: [
          { id: "a", label: "Cuatro" },
          { id: "b", label: "Tres" },
          { id: "c", label: "Cinco" },
          { id: "d", label: "Seis" },
        ],
        correct: "a",
        skill: "reading",
        hsk: 1,
      },
    ],
  },
  {
    id: "r-chunjie",
    title: "春节 — El Año Nuevo chino",
    type: "culture",
    hsk: 2,
    wordCount: 74,
    summary: "Texto cultural sobre la fiesta más importante de China: la Fiesta de la Primavera.",
    paragraphs: [
      { hanzi: "春节是中国最重要的节日。", pinyin: "chūnjié shì zhōngguó zuì zhòngyào de jiérì.", translation: "La Fiesta de la Primavera es la festividad más importante de China." },
      { hanzi: "春节的时候，人们回家看爸爸妈妈。", pinyin: "chūnjié de shíhou, rénmen huí jiā kàn bàba māma.", translation: "Durante el Año Nuevo, la gente vuelve a casa a ver a sus padres." },
      { hanzi: "大家一起吃饭，孩子们有红包。", pinyin: "dàjiā yìqǐ chīfàn, háizimen yǒu hóngbāo.", translation: "Todos comen juntos y los niños reciben sobres rojos." },
      { hanzi: "人们说：新年快乐！", pinyin: "rénmen shuō: xīnnián kuàilè!", translation: "La gente dice: ¡feliz año nuevo!" },
    ],
    questions: [
      {
        id: "rq-4",
        type: "multiple-choice",
        prompt: "¿Qué reciben los niños en el Año Nuevo chino?",
        options: [
          { id: "a", label: "Sobres rojos" },
          { id: "b", label: "Libros" },
          { id: "c", label: "Té" },
          { id: "d", label: "Flores" },
        ],
        correct: "a",
        skill: "reading",
        hsk: 2,
      },
    ],
  },
  {
    id: "r-xuexi-hanyu",
    title: "为什么学汉语 — Por qué estudiar chino",
    type: "news",
    hsk: 2,
    wordCount: 70,
    summary: "Texto adaptado sobre las razones para aprender chino hoy.",
    paragraphs: [
      { hanzi: "现在很多人学习汉语。", pinyin: "xiànzài hěn duō rén xuéxí hànyǔ.", translation: "Hoy en día mucha gente estudia chino." },
      { hanzi: "有的人因为工作，有的人因为喜欢中国文化。", pinyin: "yǒude rén yīnwèi gōngzuò, yǒude rén yīnwèi xǐhuan zhōngguó wénhuà.", translation: "Algunos por trabajo, otros porque les gusta la cultura china." },
      { hanzi: "汉语不容易，可是很有意思。", pinyin: "hànyǔ bù róngyì, kěshì hěn yǒuyìsi.", translation: "El chino no es fácil, pero es muy interesante." },
      { hanzi: "每天学习一点儿，就会越来越好。", pinyin: "měitiān xuéxí yìdiǎnr, jiù huì yuèláiyuè hǎo.", translation: "Estudiando un poco cada día, se mejora más y más." },
    ],
    questions: [
      {
        id: "rq-5",
        type: "multiple-choice",
        prompt: "Según el texto, el chino es…",
        options: [
          { id: "a", label: "difícil pero interesante" },
          { id: "b", label: "fácil y aburrido" },
          { id: "c", label: "imposible" },
          { id: "d", label: "solo para trabajar" },
        ],
        correct: "a",
        skill: "reading",
        hsk: 2,
      },
    ],
  },
];

export function readingById(id: string): Reading | undefined {
  return READINGS.find((r) => r.id === id);
}
