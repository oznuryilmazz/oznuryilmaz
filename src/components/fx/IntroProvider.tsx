"use client";

import { createContext, useContext, useState } from "react";

interface IntroContextType {
  introDone: boolean;
  finishIntro: () => void;
}

const IntroContext = createContext<IntroContextType>({
  introDone: true,
  finishIntro: () => {},
});

export function IntroProvider({ children }: { children: React.ReactNode }) {
  const [introDone, setIntroDone] = useState(false);

  return (
    <IntroContext.Provider value={{ introDone, finishIntro: () => setIntroDone(true) }}>
      {children}
    </IntroContext.Provider>
  );
}

export function useIntro() {
  return useContext(IntroContext);
}
