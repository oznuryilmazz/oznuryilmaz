/** The looks this site can switch between. Colours live in globals.css under [data-mood]. */
export type MoodName = "original" | "calm" | "retro" | "night" | "custom";
export type Mood = { name: MoodName; hue?: number };

type Preset = { name: MoodName; label: string; reply: string; keywords: string[] };

export const presets: Preset[] = [
  {
    name: "original",
    label: "Original",
    reply: "Back to my own colours.",
    keywords: ["original", "default", "reset", "normal", "öznur", "oznur", "happy", "fun", "mutlu", "eğlenceli", "bright"],
  },
  {
    name: "calm",
    label: "Calm",
    reply: "Lighter type, softer corners, sea-glass colours.",
    keywords: ["calm", "soft", "quiet", "minimal", "clean", "relax", "gentle", "simple", "sakin", "yumuşak", "sade", "huzur"],
  },
  {
    name: "retro",
    label: "Retro",
    reply: "Wide heavy type, square corners, arcade colours.",
    keywords: ["retro", "loud", "bold", "arcade", "vintage", "70s", "80s", "90s", "old", "cesur", "nostalji", "energetic"],
  },
  {
    name: "night",
    label: "Night",
    reply: "Lights off. Easier on the eyes.",
    keywords: ["night", "dark", "midnight", "space", "future", "futuristic", "gece", "karanlık", "koyu", "uzay", "gelecek", "black", "siyah"],
  },
];

/** Colour words map to a hue, and the whole palette is generated from it. */
const hues: [string[], number][] = [
  [["red", "kırmızı", "tomato", "fire", "ateş"], 25],
  [["orange", "turuncu", "autumn", "sonbahar"], 55],
  [["yellow", "sarı", "sun", "güneş", "summer", "yaz"], 95],
  [["lime", "spring", "ilkbahar"], 125],
  [["green", "yeşil", "forest", "orman", "nature", "doğa"], 150],
  [["mint", "teal", "turquoise", "turkuaz"], 180],
  [["cyan", "ice", "buz", "winter", "kış"], 215],
  [["blue", "mavi", "ocean", "sea", "deniz", "sky", "gökyüzü"], 250],
  [["purple", "violet", "mor", "lilac", "lila", "lavender"], 305],
  [["pink", "pembe", "love", "aşk"], 350],
];

export type MoodResult = { mood: Mood; reply: string };

/** Reads a typed wish. Returns null when it names neither a mood nor a colour. */
export const readMood = (input: string): MoodResult | null => {
  const words = input.toLocaleLowerCase("tr").replace(/i̇/g, "i").split(/[^\p{L}\p{N}]+/u);
  // Turkish lowercasing turns "I" into "ı", so check the plain form as well.
  const all = new Set([...words, ...input.toLowerCase().split(/[^\p{L}\p{N}]+/u)]);
  const preset = presets.find((p) => p.keywords.some((k) => all.has(k)));
  if (preset) return { mood: { name: preset.name }, reply: preset.reply };
  const hue = hues.find(([names]) => names.some((n) => all.has(n)));
  if (hue) return { mood: { name: "custom", hue: hue[1] }, reply: "Built a new palette around that colour." };
  return null;
};
