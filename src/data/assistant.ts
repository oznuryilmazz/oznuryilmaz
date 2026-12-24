export type Intent = {
  prompt: string;
  answer: string;
  link?: { href: string; label: string };
  keywords: string[];
};

export const intents: Intent[] = [
  {
    prompt: "What do you build?",
    answer:
      "Interfaces people enjoy using. Right now that's multi-tenant SaaS for travel companies at Sanalogi. Before that: analytics dashboards built from scratch, production Next.js apps, and checkout flows wired into Masterpass.",
    link: { href: "#projects", label: "See the projects" },
    keywords: ["build", "project", "proje", "make", "made", "portfolio", "app", "dashboard", "ne yap"],
  },
  {
    prompt: "Where have you worked?",
    answer:
      "Nine teams so far: travel SaaS at Sanalogi, an analytics dashboard at Dedecta, e-commerce at Alışgidiş, game dashboards at Frostline Games, the Marmara University website, and agency work before that.",
    link: { href: "#experience", label: "Open the timeline" },
    keywords: ["work", "experience", "deneyim", "company", "şirket", "job", "career", "kariyer", "where", "nerede"],
  },
  {
    prompt: "What's your stack?",
    answer:
      "React, Next.js, Vue 3 and TypeScript on the front, TanStack Query for data, Tailwind and shadcn/ui for the interface. On the back end: .NET, C# and SQL Server.",
    link: { href: "#about", label: "Read more about me" },
    keywords: ["stack", "tech", "skill", "teknoloji", "yetenek", "react", "next", "vue", "svelte", "language", "tool", "framework"],
  },
  {
    prompt: "Can we work together?",
    answer: "Yes. I'm open to senior frontend roles, remote or in Istanbul, and to freelance projects. I usually reply within a day.",
    link: { href: "#contact", label: "Get in touch" },
    keywords: ["hire", "contact", "iletişim", "together", "freelance", "email", "mail", "reach", "available", "birlikte", "çalış", "role", "job offer"],
  },
  {
    prompt: "Can I play something?",
    answer: "Yes. There are three tiny games near the bottom of the page: find the odd tile, space the letters, or squash some bugs.",
    link: { href: "#play", label: "Play a game" },
    keywords: ["game", "oyun", "play", "oyna", "bored", "sıkıldım"],
  },
];

export const fallback: Intent = {
  prompt: "",
  answer: "I can answer questions about my projects, experience, stack, or how to reach me. Try one of the suggestions below.",
  keywords: [],
};

export const classify = (q: string): Intent => {
  const text = q.toLocaleLowerCase("tr");
  const scored = intents
    .map((intent) => ({ intent, score: intent.keywords.filter((k) => text.includes(k)).length }))
    .sort((a, b) => b.score - a.score);
  return scored[0].score > 0 ? scored[0].intent : fallback;
};

/** Opens the assistant panel from anywhere on the page. */
export const openAssistant = (question?: string) =>
  window.dispatchEvent(new CustomEvent("assistant:open", { detail: { question } }));
