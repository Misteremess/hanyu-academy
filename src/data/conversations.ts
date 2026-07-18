import type { ConversationScenario } from "@/types";

export const CONVERSATIONS: ConversationScenario[] = [
  {
    id: "conv-presentarse",
    title: "Presentarse",
    context: "Conoces a un compañero chino en tu primer día de clase.",
    hsk: 1,
    formality: "neutral",
    turns: [
      { speaker: "tutor", hanzi: "你好！我叫李明。你叫什么名字？", pinyin: "nǐ hǎo! wǒ jiào lǐ míng. nǐ jiào shénme míngzi?", translation: "¡Hola! Me llamo Li Ming. ¿Cómo te llamas?" },
      {
        speaker: "user", hanzi: "", pinyin: "", translation: "",
        choices: [
          { hanzi: "你好！我叫安娜。", pinyin: "nǐ hǎo! wǒ jiào ānnà.", translation: "¡Hola! Me llamo Ana.", natural: true, feedback: "Perfecto: saludas y respondes con 我叫 + nombre." },
          { hanzi: "我很好。", pinyin: "wǒ hěn hǎo.", translation: "Estoy muy bien.", natural: false, feedback: "Eso responde a 你好吗, no a la pregunta por tu nombre." },
          { hanzi: "再见！", pinyin: "zàijiàn!", translation: "¡Adiós!", natural: false, feedback: "Despedirse aquí cortaría la conversación." },
        ],
      },
      { speaker: "tutor", hanzi: "很高兴认识你！你是哪国人？", pinyin: "hěn gāoxìng rènshi nǐ! nǐ shì nǎ guó rén?", translation: "¡Encantado de conocerte! ¿De qué país eres?" },
      {
        speaker: "user", hanzi: "", pinyin: "", translation: "",
        choices: [
          { hanzi: "我是西班牙人。", pinyin: "wǒ shì xībānyárén.", translation: "Soy española.", natural: true, feedback: "Correcto: 我是 + país + 人." },
          { hanzi: "我是学生。", pinyin: "wǒ shì xuésheng.", translation: "Soy estudiante.", natural: false, feedback: "Responde a la profesión, no a la nacionalidad." },
          { hanzi: "我不知道。", pinyin: "wǒ bù zhīdào.", translation: "No lo sé.", natural: false, feedback: "Gramatical, pero poco creíble como respuesta." },
        ],
      },
      { speaker: "tutor", hanzi: "太好了！我们一起学习吧。", pinyin: "tài hǎo le! wǒmen yìqǐ xuéxí ba.", translation: "¡Genial! Estudiemos juntos." },
    ],
  },
  {
    id: "conv-pedir-comida",
    title: "Pedir comida",
    context: "Entras en un pequeño restaurante en Pekín a la hora de comer.",
    hsk: 1,
    formality: "neutral",
    turns: [
      { speaker: "tutor", hanzi: "欢迎！你要什么？", pinyin: "huānyíng! nǐ yào shénme?", translation: "¡Bienvenido! ¿Qué desea?" },
      {
        speaker: "user", hanzi: "", pinyin: "", translation: "",
        choices: [
          { hanzi: "我要米饭和茶。", pinyin: "wǒ yào mǐfàn hé chá.", translation: "Quiero arroz y té.", natural: true, feedback: "Perfecto: 我要 + lo que pides." },
          { hanzi: "我是米饭。", pinyin: "wǒ shì mǐfàn.", translation: "Soy arroz.", natural: false, feedback: "是 identifica, no sirve para pedir. Usa 我要." },
          { hanzi: "米饭喜欢我。", pinyin: "mǐfàn xǐhuan wǒ.", translation: "El arroz me quiere.", natural: false, feedback: "Orden invertido: serías tú quien quiere el arroz." },
        ],
      },
      { speaker: "tutor", hanzi: "好的。要喝水吗？", pinyin: "hǎo de. yào hē shuǐ ma?", translation: "Muy bien. ¿Quiere beber agua?" },
      {
        speaker: "user", hanzi: "", pinyin: "", translation: "",
        choices: [
          { hanzi: "不用，谢谢。有茶就好。", pinyin: "búyòng, xièxie. yǒu chá jiù hǎo.", translation: "No hace falta, gracias. Con el té está bien.", natural: true, feedback: "Respuesta natural y cortés." },
          { hanzi: "我不是水。", pinyin: "wǒ bú shì shuǐ.", translation: "No soy agua.", natural: false, feedback: "De nuevo: 是 no sirve aquí." },
          { hanzi: "多少钱？", pinyin: "duōshao qián?", translation: "¿Cuánto es?", natural: false, feedback: "Válido, pero no responde a la pregunta del camarero." },
        ],
      },
      { speaker: "tutor", hanzi: "好，请等一下。", pinyin: "hǎo, qǐng děng yíxià.", translation: "Bien, espere un momento, por favor." },
    ],
  },
  {
    id: "conv-comprar",
    title: "Comprar en el mercado",
    context: "Quieres comprar fruta en un puesto del mercado.",
    hsk: 1,
    formality: "informal",
    turns: [
      { speaker: "tutor", hanzi: "你好！要买什么？", pinyin: "nǐ hǎo! yào mǎi shénme?", translation: "¡Hola! ¿Qué quiere comprar?" },
      {
        speaker: "user", hanzi: "", pinyin: "", translation: "",
        choices: [
          { hanzi: "这个多少钱？", pinyin: "zhè ge duōshao qián?", translation: "¿Cuánto cuesta esto?", natural: true, feedback: "La pregunta clave de cualquier compra." },
          { hanzi: "你多少钱？", pinyin: "nǐ duōshao qián?", translation: "¿Cuánto cuestas tú?", natural: false, feedback: "¡Cuidado! Pregunta por el objeto: 这个多少钱." },
          { hanzi: "我是钱。", pinyin: "wǒ shì qián.", translation: "Soy dinero.", natural: false, feedback: "Eso no tiene sentido aquí." },
        ],
      },
      { speaker: "tutor", hanzi: "八块钱。很好吃！", pinyin: "bā kuài qián. hěn hǎochī!", translation: "Ocho yuanes. ¡Está buenísima!" },
      {
        speaker: "user", hanzi: "", pinyin: "", translation: "",
        choices: [
          { hanzi: "好，我买两个。", pinyin: "hǎo, wǒ mǎi liǎng ge.", translation: "Vale, me llevo dos.", natural: true, feedback: "Recuerda: 两 y no 二 delante del clasificador." },
          { hanzi: "好，我买二个。", pinyin: "hǎo, wǒ mǎi èr ge.", translation: "Vale, me llevo dos.", natural: false, feedback: "Casi: delante de clasificador se usa 两, no 二." },
          { hanzi: "再见。", pinyin: "zàijiàn.", translation: "Adiós.", natural: false, feedback: "Te irías sin comprar." },
        ],
      },
      { speaker: "tutor", hanzi: "十六块。谢谢！", pinyin: "shíliù kuài. xièxie!", translation: "Dieciséis yuanes. ¡Gracias!" },
    ],
  },
  {
    id: "conv-direcciones",
    title: "Preguntar direcciones",
    context: "Estás perdido y buscas la estación de metro.",
    hsk: 2,
    formality: "neutral",
    turns: [
      { speaker: "tutor", hanzi: "你好，需要帮助吗？", pinyin: "nǐ hǎo, xūyào bāngzhù ma?", translation: "Hola, ¿necesita ayuda?" },
      {
        speaker: "user", hanzi: "", pinyin: "", translation: "",
        choices: [
          { hanzi: "请问，地铁站在哪儿？", pinyin: "qǐngwèn, dìtiězhàn zài nǎr?", translation: "Disculpe, ¿dónde está la estación de metro?", natural: true, feedback: "请问 abre la pregunta con cortesía; 在哪儿 pregunta el lugar." },
          { hanzi: "地铁站是哪儿？", pinyin: "dìtiězhàn shì nǎr?", translation: "¿La estación es dónde?", natural: false, feedback: "Para ubicaciones se usa 在, no 是." },
          { hanzi: "我在地铁站。", pinyin: "wǒ zài dìtiězhàn.", translation: "Estoy en la estación.", natural: false, feedback: "Eso afirma, no pregunta." },
        ],
      },
      { speaker: "tutor", hanzi: "地铁站不远，一直走，五分钟就到。", pinyin: "dìtiězhàn bù yuǎn, yìzhí zǒu, wǔ fēnzhōng jiù dào.", translation: "No está lejos: siga recto y en cinco minutos llega." },
      {
        speaker: "user", hanzi: "", pinyin: "", translation: "",
        choices: [
          { hanzi: "太好了，谢谢你！", pinyin: "tài hǎo le, xièxie nǐ!", translation: "¡Genial, gracias!", natural: true, feedback: "Cierre perfecto." },
          { hanzi: "不客气。", pinyin: "bú kèqi.", translation: "De nada.", natural: false, feedback: "不客气 lo diría quien recibe las gracias, no quien las da." },
          { hanzi: "多少钱？", pinyin: "duōshao qián?", translation: "¿Cuánto cuesta?", natural: false, feedback: "Las indicaciones son gratis." },
        ],
      },
    ],
  },
  {
    id: "conv-hotel",
    title: "En el hotel",
    context: "Llegas a un hotel en Shanghái con una reserva a tu nombre.",
    hsk: 2,
    formality: "formal",
    turns: [
      { speaker: "tutor", hanzi: "晚上好！欢迎光临。", pinyin: "wǎnshang hǎo! huānyíng guānglín.", translation: "¡Buenas noches! Bienvenido." },
      {
        speaker: "user", hanzi: "", pinyin: "", translation: "",
        choices: [
          { hanzi: "你好，我有预订，我叫安娜。", pinyin: "nǐ hǎo, wǒ yǒu yùdìng, wǒ jiào ānnà.", translation: "Hola, tengo una reserva, me llamo Ana.", natural: true, feedback: "Claro y completo: reserva + nombre." },
          { hanzi: "我要睡觉。", pinyin: "wǒ yào shuìjiào.", translation: "Quiero dormir.", natural: false, feedback: "Directo de más: primero identifícate." },
          { hanzi: "这个多少钱？", pinyin: "zhè ge duōshao qián?", translation: "¿Cuánto cuesta esto?", natural: false, feedback: "Con reserva hecha, primero confirma tu nombre." },
        ],
      },
      { speaker: "tutor", hanzi: "好的，安娜女士。您的房间是三零五。", pinyin: "hǎo de, ānnà nǚshì. nín de fángjiān shì sān líng wǔ.", translation: "Muy bien, señora Ana. Su habitación es la 305." },
      {
        speaker: "user", hanzi: "", pinyin: "", translation: "",
        choices: [
          { hanzi: "谢谢。请问，几点有早饭？", pinyin: "xièxie. qǐngwèn, jǐ diǎn yǒu zǎofàn?", translation: "Gracias. ¿A qué hora hay desayuno?", natural: true, feedback: "Pregunta útil y bien formulada con 几点." },
          { hanzi: "我不要房间。", pinyin: "wǒ bú yào fángjiān.", translation: "No quiero habitación.", natural: false, feedback: "Contradice tu reserva." },
          { hanzi: "三零五是我。", pinyin: "sān líng wǔ shì wǒ.", translation: "La 305 soy yo.", natural: false, feedback: "Suena extraño: bastaría con dar las gracias." },
        ],
      },
      { speaker: "tutor", hanzi: "早上七点到十点。祝您入住愉快！", pinyin: "zǎoshang qī diǎn dào shí diǎn. zhù nín rùzhù yúkuài!", translation: "De siete a diez de la mañana. ¡Disfrute de su estancia!" },
    ],
  },
  {
    id: "conv-amigos",
    title: "Hacer amigos",
    context: "En una cafetería, un estudiante chino se sienta a tu lado.",
    hsk: 2,
    formality: "informal",
    turns: [
      { speaker: "tutor", hanzi: "你也喜欢这家咖啡店吗？", pinyin: "nǐ yě xǐhuan zhè jiā kāfēidiàn ma?", translation: "¿A ti también te gusta esta cafetería?" },
      {
        speaker: "user", hanzi: "", pinyin: "", translation: "",
        choices: [
          { hanzi: "对，我常常来。你呢？", pinyin: "duì, wǒ chángcháng lái. nǐ ne?", translation: "Sí, vengo a menudo. ¿Y tú?", natural: true, feedback: "Devuelves la pregunta con 你呢: conversación viva." },
          { hanzi: "我不知道你。", pinyin: "wǒ bù zhīdào nǐ.", translation: "No te sé.", natural: false, feedback: "认识 es conocer personas; y aquí no encaja." },
          { hanzi: "咖啡是我。", pinyin: "kāfēi shì wǒ.", translation: "El café soy yo.", natural: false, feedback: "Otra vez ese 是 travieso." },
        ],
      },
      { speaker: "tutor", hanzi: "我每天都来！你是留学生吧？你的汉语很好！", pinyin: "wǒ měitiān dōu lái! nǐ shì liúxuéshēng ba? nǐ de hànyǔ hěn hǎo!", translation: "¡Yo vengo cada día! Eres estudiante extranjera, ¿no? ¡Tu chino es muy bueno!" },
      {
        speaker: "user", hanzi: "", pinyin: "", translation: "",
        choices: [
          { hanzi: "哪里哪里，我还在学习。", pinyin: "nǎli nǎli, wǒ hái zài xuéxí.", translation: "Qué va, todavía estoy aprendiendo.", natural: true, feedback: "哪里哪里 es la forma tradicional y humilde de responder a un cumplido." },
          { hanzi: "对，我的汉语非常好。", pinyin: "duì, wǒ de hànyǔ fēicháng hǎo.", translation: "Sí, mi chino es buenísimo.", natural: false, feedback: "Gramaticalmente bien, culturalmente inmodesto." },
          { hanzi: "你说什么？", pinyin: "nǐ shuō shénme?", translation: "¿Qué dices?", natural: false, feedback: "Útil si no entiendes, pero aquí rompe el ritmo." },
        ],
      },
      { speaker: "tutor", hanzi: "我们加个微信吧，以后一起练习！", pinyin: "wǒmen jiā ge wēixìn ba, yǐhòu yìqǐ liànxí!", translation: "¡Añadámonos a WeChat y practicamos juntos!" },
    ],
  },
];

export function conversationById(id: string): ConversationScenario | undefined {
  return CONVERSATIONS.find((c) => c.id === id);
}
