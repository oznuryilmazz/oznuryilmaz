export type Lang = "en" | "tr" | "de";

/** English lives at the root address; the others get their own path. */
export const languages: { code: Lang; name: string; path: string; locale: string }[] = [
  { code: "tr", name: "Türkçe", path: "/tr", locale: "tr_TR" },
  { code: "en", name: "English", path: "/", locale: "en_US" },
  { code: "de", name: "Deutsch", path: "/de", locale: "de_DE" },
];

/** hreflang map shared by the page head and the sitemap. */
export const alternates = (base = "") => ({
  ...Object.fromEntries(languages.map((l) => [l.code, `${base}${l.path}`])),
  "x-default": `${base}/`,
});
