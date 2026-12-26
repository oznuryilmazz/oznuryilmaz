/** The looks this site can switch between. Colours live in globals.css under [data-mood]. */
export type MoodName = "original" | "calm" | "retro" | "night" | "custom";
export type Mood = { name: MoodName; hue?: number };

/** Labels and replies come from the language files; the keywords cover all three languages at once. */
type Preset = { name: MoodName; keywords: string[] };

export const presets: Preset[] = [
  {
    name: "original",
    keywords: ["original", "default", "reset", "normal", "öznur", "oznur", "happy", "fun", "mutlu", "eğlenceli", "bright", "orijinal", "fröhlich", "bunt", "lustig"],
  },
  {
    name: "calm",
    keywords: ["calm", "soft", "quiet", "minimal", "clean", "relax", "gentle", "simple", "sakin", "yumuşak", "sade", "huzur", "ruhig", "leise", "sanft", "schlicht", "entspannt"],
  },
  {
    name: "retro",
    keywords: ["retro", "loud", "bold", "arcade", "vintage", "70s", "80s", "90s", "old", "cesur", "nostalji", "energetic", "laut", "mutig", "alt", "kräftig"],
  },
  {
    name: "night",
    keywords: ["night", "dark", "midnight", "space", "future", "futuristic", "gece", "karanlık", "koyu", "uzay", "gelecek", "black", "siyah", "nacht", "dunkel", "schwarz", "weltraum", "zukunft"],
  },
];

/** Colour words map to a hue, and the whole palette is generated from it. */
const hues: [string[], number][] = [
  [["red", "kırmızı", "tomato", "fire", "ateş", "rot", "feuer"], 25],
  [["orange", "turuncu", "autumn", "sonbahar", "herbst"], 55],
  [["yellow", "sarı", "sun", "güneş", "summer", "yaz", "gelb", "sonne", "sommer"], 95],
  [["lime", "spring", "ilkbahar", "frühling"], 125],
  [["green", "yeşil", "forest", "orman", "nature", "doğa", "grün", "wald", "natur"], 150],
  [["mint", "teal", "turquoise", "turkuaz", "türkis"], 180],
  [["cyan", "ice", "buz", "winter", "kış", "eis"], 215],
  [["blue", "mavi", "ocean", "sea", "deniz", "sky", "gökyüzü", "blau", "meer", "meerblau", "himmel"], 250],
  [["purple", "violet", "mor", "lilac", "lila", "lavender", "lavendel", "violett"], 305],
  [["pink", "pembe", "love", "aşk", "rosa", "liebe"], 350],
];

/** Reads a typed wish. Returns null when it names neither a mood nor a colour. */
export const readMood = (input: string): Mood | null => {
  const words = input.toLocaleLowerCase("tr").replace(/i̇/g, "i").split(/[^\p{L}\p{N}]+/u);
  // Turkish lowercasing turns "I" into "ı", so check the plain form as well.
  const all = new Set([...words, ...input.toLowerCase().split(/[^\p{L}\p{N}]+/u)]);
  const preset = presets.find((p) => p.keywords.some((k) => all.has(k)));
  if (preset) return { name: preset.name };
  const hue = hues.find(([names]) => names.some((n) => all.has(n)));
  if (hue) return { name: "custom", hue: hue[1] };
  return null;
};
