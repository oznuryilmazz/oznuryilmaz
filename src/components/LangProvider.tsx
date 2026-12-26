"use client";

import { createContext, useContext } from "react";
import type { Copy, Lang } from "@/i18n";

const LangContext = createContext<{ lang: Lang; t: Copy } | null>(null);

export const LangProvider = ({ lang, copy, children }: { lang: Lang; copy: Copy; children: React.ReactNode }) => (
  <LangContext.Provider value={{ lang, t: copy }}>{children}</LangContext.Provider>
);

/** The page's language and its texts. */
export function useLang() {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error("useLang must be used within a LangProvider");
  return ctx;
}
