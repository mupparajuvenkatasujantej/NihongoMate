import type { Level, PlacementResult, PlacementStatus, User } from "../types";

export class ApiError extends Error {
  status: number;
  fields: Record<string, string>;
  constructor(message: string, status: number, fields: Record<string, string> = {}) {
    super(message);
    this.status = status;
    this.fields = fields;
  }
}

async function request<T>(method: string, path: string, body?: unknown): Promise<T> {
  let res: Response;
  try {
    res = await fetch(`/api${path}`, {
      method,
      headers: body ? { "Content-Type": "application/json" } : undefined,
      body: body ? JSON.stringify(body) : undefined,
      credentials: "same-origin",
    });
  } catch {
    throw new ApiError("Cannot reach the server. Start the project with “npm run dev”.", 0);
  }
  let data: { error?: string; fields?: Record<string, string> } | null = null;
  try {
    data = await res.json();
  } catch {
    /* empty body */
  }
  if (!res.ok) throw new ApiError(data?.error ?? "Something went wrong. Please try again.", res.status, data?.fields ?? {});
  return data as T;
}

type UserRes = { user: User };

export interface SignupPayload {
  fullName: string; dateOfBirth: string; profilePicture: string | null;
  country: string; callingCode: string; phone: string; email: string;
  password: string; confirmPassword: string; displayLanguage: "en" | "ja";
  acceptedTerms: boolean; acceptedPrivacy: boolean;
}

export interface LearningPatch {
  currentLevel?: Level;
  goals?: string[];
  interests?: string[];
  placementStatus?: PlacementStatus;
  placementResult?: Omit<PlacementResult, "takenAt">;
  recommendedLevel?: Level;
  onboardingComplete?: boolean;
}

export interface TeacherApplyPayload {
  qualification: string; experienceYears: number; experienceDetails: string;
  proofReference: string; languages: string[];
}

export const api = {
  me: () => request<UserRes>("GET", "/me"),
  signup: (p: SignupPayload) => request<UserRes>("POST", "/auth/signup", p),
  login: (email: string, password: string) => request<UserRes>("POST", "/auth/login", { email, password }),
  logout: () => request<{ ok: true }>("POST", "/auth/logout"),
  checkEmail: (email: string) => request<{ available: boolean }>("GET", `/auth/check-email?email=${encodeURIComponent(email)}`),
  updateLearning: (p: LearningPatch) => request<UserRes>("PATCH", "/me/learning", p),
  updateSettings: (displayLanguage: "en" | "ja") => request<UserRes>("PATCH", "/me/settings", { displayLanguage }),
  setLessonComplete: (id: string, completed: boolean) => request<UserRes>("POST", `/me/lessons/${id}`, { completed }),
  applyTeacher: (p: TeacherApplyPayload) => request<UserRes>("POST", "/teacher/application", p),
};
