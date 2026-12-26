import type { IntentId } from "@/i18n/en";

/** Questions and answers come from the language files; the keywords cover all three languages at once. */
export const intents: { id: IntentId; href: string; keywords: string[] }[] = [
  {
    id: "build",
    href: "#projects",
    keywords: ["build", "project", "proje", "make", "made", "portfolio", "app", "dashboard", "ne yap", "geliştir", "projekt", "baust", "gebaut"],
  },
  {
    id: "work",
    href: "#experience",
    keywords: ["work", "experience", "deneyim", "company", "şirket", "job", "career", "kariyer", "where", "nerede", "nerelerde", "arbeit", "erfahrung", "firma", "karriere"],
  },
  {
    id: "stack",
    href: "#about",
    keywords: ["stack", "tech", "skill", "teknoloji", "yetenek", "react", "next", "vue", "svelte", "language", "tool", "framework", "kenntnis"],
  },
  {
    id: "contact",
    href: "#contact",
    keywords: ["hire", "contact", "iletişim", "together", "freelance", "email", "mail", "reach", "available", "birlikte", "çalış", "role", "job offer", "kontakt", "zusammen", "zusammenarbeit", "erreich"],
  },
  { id: "play", href: "#play", keywords: ["game", "oyun", "play", "oyna", "bored", "sıkıldım", "spiel", "langweil"] },
];

/** The intent a typed question belongs to, or null when none fits. */
export const classify = (q: string): IntentId | null => {
  const text = q.toLocaleLowerCase("tr");
  const [best] = intents
    .map(({ id, keywords }) => ({ id, score: keywords.filter((k) => text.includes(k)).length }))
    .sort((a, b) => b.score - a.score);
  return best.score > 0 ? best.id : null;
};

/** Opens the assistant panel from anywhere on the page. */
export const openAssistant = (question?: string) =>
  window.dispatchEvent(new CustomEvent("assistant:open", { detail: { question } }));
