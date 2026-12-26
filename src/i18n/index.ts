// Server side only: it holds all three languages. Browser code reads one through useLang().
import { de } from "./de";
import { en, type Copy } from "./en";
import type { Lang } from "./languages";
import { tr } from "./tr";

export type { Copy } from "./en";
export type { Lang } from "./languages";

const copies: Record<Lang, Copy> = { en, tr, de };
export const getCopy = (lang: Lang) => copies[lang];

/** The languages that live under /[lang]. */
export const translated = ["tr", "de"] as const;
export const toLang = (value: string): Lang => translated.find((l) => l === value) ?? "en";
