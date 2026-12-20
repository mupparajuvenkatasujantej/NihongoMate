import type { Lesson } from "../types";

// Starter lessons. If you already have lesson content, add it here in the same format.
export const LESSONS: Lesson[] = [
  {
    id: "welcome-to-japanese",
    title: "Welcome to Japanese",
    titleJa: "日本語へようこそ",
    glyph: "日",
    description: "Meet the three writing systems and the sounds of Japanese.",
    level: "Beginner",
    category: "Introduction",
    minutes: 8,
    sections: [
      {
        heading: "Three ways of writing",
        body: "Japanese uses three scripts together. Hiragana and katakana are sound alphabets with 46 characters each. Kanji are characters borrowed from Chinese that carry meaning.",
        examples: [
          { ja: "ひらがな", reading: "hiragana", en: "the base alphabet" },
          { ja: "カタカナ", reading: "katakana", en: "used for foreign words" },
          { ja: "漢字", reading: "kanji", en: "meaning characters" },
        ],
      },
      {
        heading: "Sounds are simple",
        body: "Japanese has five vowels: a, i, u, e, o. They are short and clear, like in Spanish. Every syllable gets nearly the same length.",
        examples: [
          { ja: "あいうえお", reading: "a i u e o", en: "the five vowels" },
        ],
      },
      {
        heading: "Your first words",
        body: "Start with these. Tap the speaker button to hear them.",
        examples: [
          { ja: "こんにちは", reading: "konnichiwa", en: "hello" },
          { ja: "はい", reading: "hai", en: "yes" },
          { ja: "いいえ", reading: "iie", en: "no" },
        ],
      },
    ],
  },
  {
    id: "hiragana-vowels-k-row",
    title: "Hiragana: Vowels and K-row",
    titleJa: "ひらがな: あ行・か行",
    glyph: "あ",
    description: "Read and say your first ten hiragana characters.",
    level: "Beginner",
    category: "Hiragana",
    minutes: 12,
    sections: [
      {
        heading: "The vowel row",
        body: "These five characters are the base of every other row. Learn them first.",
        examples: [
          { ja: "あ", reading: "a", en: "as in “father”" },
          { ja: "い", reading: "i", en: "as in “see”" },
          { ja: "う", reading: "u", en: "as in “food”" },
          { ja: "え", reading: "e", en: "as in “bed”" },
          { ja: "お", reading: "o", en: "as in “more”" },
        ],
      },
      {
        heading: "The K-row",
        body: "Put a “k” sound in front of each vowel.",
        examples: [
          { ja: "か", reading: "ka", en: "ka" },
          { ja: "き", reading: "ki", en: "ki" },
          { ja: "く", reading: "ku", en: "ku" },
          { ja: "け", reading: "ke", en: "ke" },
          { ja: "こ", reading: "ko", en: "ko" },
        ],
      },
      {
        heading: "Try real words",
        body: "You can already read these words.",
        examples: [
          { ja: "あい", reading: "ai", en: "love" },
          { ja: "いえ", reading: "ie", en: "house" },
          { ja: "かお", reading: "kao", en: "face" },
        ],
      },
    ],
  },
  {
    id: "greetings-and-introductions",
    title: "Greetings and Self-introduction",
    titleJa: "あいさつと自己紹介",
    glyph: "話",
    description: "Greet people politely and introduce yourself in Japanese.",
    level: "N5",
    category: "Conversation",
    minutes: 15,
    sections: [
      {
        heading: "Daily greetings",
        body: "Japanese greetings change with the time of day.",
        examples: [
          { ja: "おはようございます", reading: "ohayō gozaimasu", en: "good morning" },
          { ja: "こんばんは", reading: "konbanwa", en: "good evening" },
          { ja: "おやすみなさい", reading: "oyasuminasai", en: "good night" },
          { ja: "ありがとうございます", reading: "arigatō gozaimasu", en: "thank you very much" },
        ],
      },
      {
        heading: "Introducing yourself",
        body: "Use 「わたしは ___ です」 to say who you are. At the end, say 「よろしくおねがいします」.",
        examples: [
          { ja: "はじめまして。", reading: "hajimemashite", en: "nice to meet you" },
          { ja: "わたしはサンです。", reading: "watashi wa San desu", en: "I am San" },
          { ja: "インドから来ました。", reading: "Indo kara kimashita", en: "I came from India" },
          { ja: "よろしくおねがいします。", reading: "yoroshiku onegaishimasu", en: "please treat me well" },
        ],
      },
    ],
  },
  {
    id: "katakana-basics",
    title: "Katakana Basics",
    titleJa: "カタカナ入門",
    glyph: "カ",
    description: "Learn the angular alphabet used for foreign words and names.",
    level: "Beginner",
    category: "Katakana",
    minutes: 12,
    sections: [
      {
        heading: "What katakana is for",
        body: "Katakana has the same sounds as hiragana but a sharper shape. It is used for foreign words, names and sound effects.",
        examples: [
          { ja: "コーヒー", reading: "kōhī", en: "coffee" },
          { ja: "テレビ", reading: "terebi", en: "television" },
          { ja: "アイスクリーム", reading: "aisukurīmu", en: "ice cream" },
        ],
      },
      {
        heading: "The vowels",
        body: "Compare these with the hiragana vowels.",
        examples: [
          { ja: "ア", reading: "a", en: "a" },
          { ja: "イ", reading: "i", en: "i" },
          { ja: "ウ", reading: "u", en: "u" },
          { ja: "エ", reading: "e", en: "e" },
          { ja: "オ", reading: "o", en: "o" },
        ],
      },
    ],
  },
  {
    id: "numbers-1-to-10",
    title: "Numbers 1 to 10",
    titleJa: "数字 1〜10",
    glyph: "一",
    description: "Count from one to ten and read the kanji numbers.",
    level: "N5",
    category: "Vocabulary",
    minutes: 10,
    sections: [
      {
        heading: "Counting",
        body: "Numbers are written in kanji. Notice that 4 and 7 each have two readings.",
        examples: [
          { ja: "一", reading: "ichi", en: "1" },
          { ja: "二", reading: "ni", en: "2" },
          { ja: "三", reading: "san", en: "3" },
          { ja: "四", reading: "yon / shi", en: "4" },
          { ja: "五", reading: "go", en: "5" },
          { ja: "六", reading: "roku", en: "6" },
          { ja: "七", reading: "nana / shichi", en: "7" },
          { ja: "八", reading: "hachi", en: "8" },
          { ja: "九", reading: "kyū / ku", en: "9" },
          { ja: "十", reading: "jū", en: "10" },
        ],
      },
    ],
  },
  {
    id: "particles-wa-wo-ni",
    title: "Particles: は, を, に",
    titleJa: "助詞: は・を・に",
    glyph: "は",
    description: "Understand the small words that hold Japanese sentences together.",
    level: "N5",
    category: "Grammar",
    minutes: 15,
    sections: [
      {
        heading: "は marks the topic",
        body: "は is written “ha” but pronounced “wa”. It tells us what the sentence is about.",
        examples: [{ ja: "わたしは学生です。", reading: "watashi wa gakusei desu", en: "I am a student." }],
      },
      {
        heading: "を marks the object",
        body: "を (pronounced “o”) comes after the thing that receives the action.",
        examples: [{ ja: "水を飲みます。", reading: "mizu o nomimasu", en: "I drink water." }],
      },
      {
        heading: "に marks a destination or time",
        body: "に points to where you go or when something happens.",
        examples: [
          { ja: "学校に行きます。", reading: "gakkō ni ikimasu", en: "I go to school." },
          { ja: "七時に起きます。", reading: "shichiji ni okimasu", en: "I wake up at seven." },
        ],
      },
    ],
  },
];
