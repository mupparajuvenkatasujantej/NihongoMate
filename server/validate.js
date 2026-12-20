// Server-side validation. The browser also validates, but the server is the real authority.
export const LEVELS = ["Beginner", "N5", "N4", "N3", "N2", "N1"];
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
export const TEACHER_QUALIFICATIONS = ["JLPT N1", "JLPT N2"];
export const TEACHER_LANGUAGES = ["Japanese", "English"];

export const isEmail = (e) => typeof e === "string" && e.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e);

export function passwordOk(p) {
  return (
    typeof p === "string" && p.length >= 8 && p.length <= 128 &&
    /[A-Z]/.test(p) && /[a-z]/.test(p) && /\d/.test(p) && /[^A-Za-z0-9]/.test(p)
  );
}

export function validateSignup(b) {
  const e = {};
  const name = String(b.fullName ?? "").trim();
  if (name.length < 2 || name.length > 100) e.fullName = "Enter your full name (2-100 characters).";

  const dob = new Date(b.dateOfBirth);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(String(b.dateOfBirth)) || Number.isNaN(dob.getTime()) ||
      dob > new Date() || dob.getFullYear() < 1900) e.dateOfBirth = "Enter a valid date of birth.";

  if (!String(b.country ?? "").trim()) e.country = "Select your country.";
  if (!/^\+\d{1,4}$/.test(String(b.callingCode ?? ""))) e.callingCode = "Invalid country calling code.";
  if (!/^\d{4,15}$/.test(String(b.phone ?? ""))) e.phone = "Enter a valid phone number.";
  if (!isEmail(String(b.email ?? "").trim().toLowerCase())) e.email = "Enter a valid email address.";
  if (!passwordOk(b.password)) e.password = "Password does not meet the requirements.";
  if (b.password !== b.confirmPassword) e.confirmPassword = "Passwords do not match.";
  if (!["en", "ja"].includes(b.displayLanguage)) e.displayLanguage = "Choose a display language.";
  if (b.acceptedTerms !== true) e.acceptedTerms = "You must accept the Terms and Conditions.";
  if (b.acceptedPrivacy !== true) e.acceptedPrivacy = "You must accept the Privacy Policy.";

  if (b.profilePicture != null && b.profilePicture !== "") {
    if (typeof b.profilePicture !== "string" || !b.profilePicture.startsWith("data:image/") || b.profilePicture.length > 400_000)
      e.profilePicture = "Profile picture is not valid or is too large.";
  }
  return e;
}
