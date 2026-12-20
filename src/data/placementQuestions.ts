import type { PlacementQuestion } from "../types";

// Starter placement bank: 4 questions per level, N5 to N1.
// If you already have your own 10-per-level questions, paste them here in the same format
// (options = 4 answers, answer = position of the correct one, counting from 0).
export const PLACEMENT_QUESTIONS: PlacementQuestion[] = [
  { id: "n5-1", level: "N5", question: "What does 「ありがとう」 mean?", options: ["Thank you", "I'm sorry", "Good morning", "Goodbye"], answer: 0 },
  { id: "n5-2", level: "N5", question: "Which hiragana is read as “ka”?", options: ["か", "さ", "た", "な"], answer: 0 },
  { id: "n5-3", level: "N5", question: "How do you read 「水」?", options: ["みず", "ひ", "き", "つち"], answer: 0 },
  { id: "n5-4", level: "N5", question: "Choose the right particle: わたし＿がくせいです。", options: ["は", "を", "に", "で"], answer: 0 },

  { id: "n4-1", level: "N4", question: "What does 「食べたい」 mean?", options: ["want to eat", "ate", "will eat", "do not eat"], answer: 0 },
  { id: "n4-2", level: "N4", question: "昨日、友達＿映画を見ました。 (with a friend)", options: ["と", "の", "ので", "より"], answer: 0 },
  { id: "n4-3", level: "N4", question: "What is the て-form of 書く?", options: ["書いて", "書って", "書きて", "書くて"], answer: 0 },
  { id: "n4-4", level: "N4", question: "What does 「雨が降ったら」 mean?", options: ["If it rains", "Because it rained", "Although it rains", "While it is raining"], answer: 0 },

  { id: "n3-1", level: "N3", question: "「彼は医者のようだ」 means:", options: ["He seems to be a doctor", "He must not be a doctor", "He wants to be a doctor", "He has become a doctor"], answer: 0 },
  { id: "n3-2", level: "N3", question: "How do you read 「経験」?", options: ["けいけん", "けいげん", "きょうけん", "けいかん"], answer: 0 },
  { id: "n3-3", level: "N3", question: "宿題を忘れて、先生に＿。", options: ["叱られた", "叱った", "叱らせた", "叱れた"], answer: 0 },
  { id: "n3-4", level: "N3", question: "「〜わけにはいかない」 means:", options: ["cannot do (because of circumstances)", "must do", "is able to do", "ought to do"], answer: 0 },

  { id: "n2-1", level: "N2", question: "「〜に違いない」 means:", options: ["must be, no doubt", "might be", "should not be", "is not"], answer: 0 },
  { id: "n2-2", level: "N2", question: "How do you read 「影響」?", options: ["えいきょう", "えいけい", "かげひびき", "ようきょう"], answer: 0 },
  { id: "n2-3", level: "N2", question: "彼は忙しい＿、毎日ジムに通っている。", options: ["にもかかわらず", "ばかりに", "ことから", "ためには"], answer: 0 },
  { id: "n2-4", level: "N2", question: "The closest meaning of 「結局」 is:", options: ["in the end", "suddenly", "at first", "especially"], answer: 0 },

  { id: "n1-1", level: "N1", question: "「〜をものともせず」 means:", options: ["undaunted by", "because of", "thanks to", "unable to"], answer: 0 },
  { id: "n1-2", level: "N1", question: "How do you read 「憂鬱」?", options: ["ゆううつ", "ゆうつ", "うつゆう", "ゆうゆう"], answer: 0 },
  { id: "n1-3", level: "N1", question: "彼女は失敗を恐れる＿、挑戦を続けた。", options: ["ことなく", "ことに", "ことが", "ことで"], answer: 0 },
  { id: "n1-4", level: "N1", question: "「ひとえに」 means:", options: ["entirely, solely", "reluctantly", "gradually", "carelessly"], answer: 0 },
];

export const TEST_MINUTES = 12;
export const PASS_RATIO = 0.75; // 3 out of 4 correct to pass a level
