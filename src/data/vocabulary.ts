import type { VocabularyItem } from "../types";

// Starter vocabulary. Add your own words in the same format.
const v = (
  id: string, word: string, reading: string, romaji: string, meaning: string,
  level: VocabularyItem["level"], category: string, example: string, exampleEn: string,
): VocabularyItem => ({ id, word, reading, romaji, meaning, level, category, example, exampleEn });

export const VOCABULARY: VocabularyItem[] = [
  v("v1", "水", "みず", "mizu", "water", "N5", "Food and drink", "水をください。", "Water, please."),
  v("v2", "猫", "ねこ", "neko", "cat", "N5", "Animals", "猫が好きです。", "I like cats."),
  v("v3", "犬", "いぬ", "inu", "dog", "N5", "Animals", "犬が走っています。", "The dog is running."),
  v("v4", "学校", "がっこう", "gakkō", "school", "N5", "Places", "学校に行きます。", "I go to school."),
  v("v5", "先生", "せんせい", "sensei", "teacher", "N5", "People", "先生は優しいです。", "The teacher is kind."),
  v("v6", "友達", "ともだち", "tomodachi", "friend", "N5", "People", "友達と話します。", "I talk with a friend."),
  v("v7", "食べる", "たべる", "taberu", "to eat", "N5", "Verbs", "ごはんを食べる。", "I eat a meal."),
  v("v8", "飲む", "のむ", "nomu", "to drink", "N5", "Verbs", "お茶を飲む。", "I drink tea."),
  v("v9", "大きい", "おおきい", "ōkii", "big", "N5", "Adjectives", "大きい山ですね。", "That is a big mountain."),
  v("v10", "新しい", "あたらしい", "atarashii", "new", "N5", "Adjectives", "新しい本を買いました。", "I bought a new book."),
  v("v11", "電車", "でんしゃ", "densha", "train", "N5", "Places", "電車で行きます。", "I go by train."),
  v("v12", "桜", "さくら", "sakura", "cherry blossom", "N5", "Nature", "春に桜が咲きます。", "Cherry blossoms bloom in spring."),
  v("v13", "約束", "やくそく", "yakusoku", "promise, appointment", "N4", "Daily life", "明日、約束があります。", "I have an appointment tomorrow."),
  v("v14", "準備", "じゅんび", "junbi", "preparation", "N4", "Daily life", "旅行の準備をする。", "I prepare for the trip."),
  v("v15", "経験", "けいけん", "keiken", "experience", "N4", "Abstract", "いい経験になりました。", "It was a good experience."),
  v("v16", "季節", "きせつ", "kisetsu", "season", "N4", "Nature", "日本は季節がきれいです。", "Japan's seasons are beautiful."),
  v("v17", "運動", "うんどう", "undō", "exercise", "N4", "Health", "毎朝、運動します。", "I exercise every morning."),
  v("v18", "文化", "ぶんか", "bunka", "culture", "N3", "Society", "日本の文化に興味があります。", "I am interested in Japanese culture."),
  v("v19", "習慣", "しゅうかん", "shūkan", "habit, custom", "N3", "Society", "早起きは良い習慣です。", "Waking up early is a good habit."),
  v("v20", "環境", "かんきょう", "kankyō", "environment", "N3", "Society", "環境を守りましょう。", "Let's protect the environment."),
  v("v21", "影響", "えいきょう", "eikyō", "influence", "N2", "Abstract", "天気の影響を受ける。", "It is affected by the weather."),
  v("v22", "維持", "いじ", "iji", "maintenance", "N2", "Abstract", "健康を維持する。", "I maintain my health."),
  v("v23", "憂鬱", "ゆううつ", "yūutsu", "gloom, melancholy", "N1", "Emotions", "月曜日は憂鬱だ。", "Mondays make me gloomy."),
  v("v24", "趣", "おもむき", "omomuki", "charm, elegance", "N1", "Abstract", "古い町並みに趣がある。", "The old streets have a refined charm."),
];

export const VOCAB_LEVELS = ["All", "N5", "N4", "N3", "N2", "N1"] as const;
