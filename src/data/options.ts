import type { Level } from "../types";

export const LEVELS: { value: Level; label: string; hint: string }[] = [
  { value: "Beginner", label: "Beginner", hint: "I am just starting" },
  { value: "N5", label: "JLPT N5", hint: "Basic phrases and hiragana" },
  { value: "N4", label: "JLPT N4", hint: "Everyday conversations" },
  { value: "N3", label: "JLPT N3", hint: "Natural, intermediate Japanese" },
  { value: "N2", label: "JLPT N2", hint: "Work and study level" },
  { value: "N1", label: "JLPT N1", hint: "Advanced, near native" },
];

export const LEVEL_ORDER: Level[] = ["Beginner", "N5", "N4", "N3", "N2", "N1"];
export const levelLabel = (l: Level) => (l === "Beginner" ? "Beginner" : `JLPT ${l}`);

export const GOALS = [
  "Japanese for travelling",
  "Japanese for education",
  "Japanese for employment",
  "JLPT examination preparation",
  "Everyday conversation",
  "Japanese culture and communication",
  "Reading and writing",
  "Watching Japanese media",
];

export const INTERESTS = [
  "Hiragana", "Katakana", "Kanji", "Vocabulary", "Grammar",
  "Listening", "Speaking", "Reading", "Writing", "Pronunciation",
];

export const TEACHER_QUALIFICATIONS = ["JLPT N1", "JLPT N2"] as const;
export const TEACHER_LANGUAGES = ["Japanese", "English"] as const;
