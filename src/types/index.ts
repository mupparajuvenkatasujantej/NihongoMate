export type Role = "learner" | "teacher" | "admin";
export type DisplayLanguage = "en" | "ja";
export type Level = "Beginner" | "N5" | "N4" | "N3" | "N2" | "N1";
export type PlacementStatus = "not_taken" | "skipped" | "completed";

export interface PlacementResult {
  score: number;
  total: number;
  recommended: Level;
  takenAt: string;
}

export interface LearningProfile {
  currentLevel: Level | null;
  goals: string[];
  interests: string[];
  placementStatus: PlacementStatus;
  placementResult: PlacementResult | null;
  recommendedLevel: Level | null;
  onboardingComplete: boolean;
}

export interface TeacherApplication {
  qualification: "JLPT N1" | "JLPT N2";
  experienceYears: number;
  experienceDetails: string;
  proofReference: string;
  languages: string[];
  status: "pending" | "approved" | "rejected";
  submittedAt: string;
}

export interface User {
  id: string;
  role: Role;
  fullName: string;
  dateOfBirth: string;
  profilePicture: string | null;
  country: string;
  callingCode: string;
  phone: string;
  email: string;
  displayLanguage: DisplayLanguage;
  accountStatus: "active" | "pending_verification";
  emailVerified: boolean;
  createdAt: string;
  learning: LearningProfile;
  progress: { completedLessons: Record<string, string>; lastActivity: string | null };
  teacherApplication: TeacherApplication | null;
}

export interface Example {
  ja: string;
  reading: string;
  en: string;
}

export interface LessonSection {
  heading: string;
  body: string;
  examples?: Example[];
}

export interface Lesson {
  id: string;
  title: string;
  titleJa: string;
  glyph: string;
  description: string;
  level: Level;
  category: string;
  minutes: number;
  sections: LessonSection[];
}

export interface VocabularyItem {
  id: string;
  word: string;
  reading: string;
  romaji: string;
  meaning: string;
  level: Level;
  category: string;
  example: string;
  exampleEn: string;
}

export interface PlacementQuestion {
  id: string;
  level: Exclude<Level, "Beginner">;
  question: string;
  options: string[];
  answer: number; // index of the correct option in `options`
}
