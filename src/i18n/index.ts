import { useAuth } from "../context/AuthContext";

// Small translation table for navigation, dashboard and settings.
const en = {
  home: "Home", lessons: "Lessons", vocabulary: "Vocabulary", dashboard: "Dashboard", settings: "Settings",
  login: "Log in", signup: "Sign up", logout: "Log out",
  hello: "Welcome back", progress: "Your progress", continueLearning: "Continue learning",
  phraseOfDay: "Word of the day", lessonsDone: "lessons completed", startPlacement: "Take the placement test",
  comingSoon: "Coming soon", save: "Save", saved: "Saved", language: "Display language",
  yourLevel: "Your level", quickLinks: "Where to next?",
};
const ja: Record<keyof typeof en, string> = {
  home: "ホーム", lessons: "レッスン", vocabulary: "単語", dashboard: "ダッシュボード", settings: "設定",
  login: "ログイン", signup: "新規登録", logout: "ログアウト",
  hello: "おかえりなさい", progress: "学習の進み具合", continueLearning: "続きから学ぶ",
  phraseOfDay: "今日の単語", lessonsDone: "レッスン完了", startPlacement: "レベル診断テストを受ける",
  comingSoon: "近日公開", save: "保存", saved: "保存しました", language: "表示言語",
  yourLevel: "あなたのレベル", quickLinks: "次はどこへ？",
};

const dict = { en, ja };
export type TKey = keyof typeof en;

export function useT() {
  const { user } = useAuth();
  const lang = user?.displayLanguage ?? "en";
  return (key: TKey) => dict[lang][key];
}
