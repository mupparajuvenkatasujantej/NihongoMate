// Browser text-to-speech for Japanese. This uses the voices installed on the device;
// it is NOT an AI pronunciation checker.
export const speechSupported = () => typeof window !== "undefined" && "speechSynthesis" in window;

export function speakJapanese(text: string): boolean {
  if (!speechSupported()) return false;
  const synth = window.speechSynthesis;
  synth.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "ja-JP";
  utterance.rate = 0.85;
  const voice = synth.getVoices().find((v) => v.lang.toLowerCase().startsWith("ja"));
  if (voice) utterance.voice = voice;
  synth.speak(utterance);
  return true;
}
