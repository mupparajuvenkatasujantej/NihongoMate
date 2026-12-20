import { findCountry } from "../data/countries";

export const isEmail = (e: string) => e.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e);

export const passwordChecks = (p: string) => [
  { key: "len", label: "At least 8 characters", ok: p.length >= 8 },
  { key: "up", label: "One uppercase letter", ok: /[A-Z]/.test(p) },
  { key: "low", label: "One lowercase letter", ok: /[a-z]/.test(p) },
  { key: "num", label: "One number", ok: /\d/.test(p) },
  { key: "sym", label: "One symbol (for example ! @ # ?)", ok: /[^A-Za-z0-9]/.test(p) },
];
export const passwordValid = (p: string) => passwordChecks(p).every((c) => c.ok);

// Returns an error message, or "" when the number looks right for the selected country.
export function phoneError(countryName: string, rawPhone: string): string {
  const country = findCountry(countryName);
  if (!country) return "Select your country first.";
  if (/[^\d\s\-()]/.test(rawPhone)) return "Use digits only (spaces and dashes are fine).";
  const digits = rawPhone.replace(/\D/g, "");
  if (digits.length < country.min || digits.length > country.max) {
    const need = country.min === country.max ? `${country.min}` : `${country.min} to ${country.max}`;
    return `A ${country.name} phone number has ${need} digits (without ${country.dial}).`;
  }
  return "";
}

// Shrinks a chosen photo to a small square JPEG so it is cheap to store.
export function resizeImage(file: File, size = 256): Promise<string> {
  return new Promise((resolve, reject) => {
    if (!file.type.startsWith("image/")) return reject(new Error("Please choose an image file."));
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Could not read that file."));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error("That image could not be opened."));
      img.onload = () => {
        const canvas = document.createElement("canvas");
        canvas.width = canvas.height = size;
        const ctx = canvas.getContext("2d");
        if (!ctx) return reject(new Error("Your browser cannot process images."));
        const side = Math.min(img.width, img.height);
        ctx.drawImage(img, (img.width - side) / 2, (img.height - side) / 2, side, side, 0, 0, size, size);
        resolve(canvas.toDataURL("image/jpeg", 0.85));
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}
