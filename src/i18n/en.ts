/** Texts that change with the language. Plain data only, so the server can hand it to the browser. */
export type JobText = { period?: string; duration?: string; role?: string; type?: string; location?: string; responsibilities?: string[] };
export type IntentId = "build" | "work" | "stack" | "contact" | "play";
/** Singular and plural. */
export type Plural = [string, string];

export const en = {
  meta: {
    title: "Öznur Yılmaz | Senior Frontend Developer, React, Next.js & Vue, Istanbul",
    description:
      "Senior frontend developer in Istanbul with 5+ years in React, Next.js, TypeScript and Vue: SaaS platforms, e-commerce, payments and dashboards. Open to new roles.",
    ogRole: "Senior Frontend Developer, Istanbul",
    ogLine: "React, Next.js, TypeScript, Vue. Open to new roles.",
  },
  skip: "Skip to content",
  nav: {
    items: { about: "About", experience: "Experience", projects: "Projects", play: "Play", contact: "Contact" },
    main: "Main",
    top: "Öznur Yılmaz, back to top",
    cv: "Download CV",
    language: "Language",
    toLight: "Switch to light colours",
    toNight: "Switch to night colours",
    open: "Open menu",
    close: "Close menu",
  },
  hero: {
    heading: "Öznur Yılmaz, senior frontend developer in Istanbul",
    intro:
      "Senior frontend developer in Istanbul. I build fast, accessible interfaces with React, Next.js and Vue. This one takes requests.",
    wish: "Make this page feel",
    placeholder: "calm, retro, ocean blue",
    submit: "Restyle the page",
    presets: "Page moods",
    unknown: "I don't know that one yet. Try a colour, or a word like calm, loud or dark.",
    portrait: "Illustration of Öznur working on a laptop",
  },
  moods: {
    original: { label: "Original", reply: "Back to my own colours." },
    calm: { label: "Calm", reply: "Lighter type, softer corners, sea-glass colours." },
    retro: { label: "Retro", reply: "Wide heavy type, square corners, arcade colours." },
    night: { label: "Night", reply: "Lights off. Easier on the eyes." },
    custom: { label: "", reply: "Built a new palette around that colour." },
  },
  about: {
    title: "Code with a designer’s eye.",
    lead: "I'm a full-stack developer who cares most about the part people touch. I turn Figma files into interfaces that feel quick, read clearly and work for everyone.",
    now: "At Sanalogi I build multi-tenant SaaS for travel companies: admin panels, booking and accounting workflows, and multilingual public sites, in Vue 3, React and Next.js.",
    before:
      "Before that I integrated Masterpass and other payment providers into large-scale e-commerce, and built an analytics dashboard that cut manual reporting by about 40%. When a product needs it, I also work on the back end with .NET and C# MVC.",
    toolbox: "My toolbox. Go on, throw something.",
  },
  work: {
    title: "Nine teams so far.",
    lead: "Open one to see what I did.",
    current: "Current",
    skills: "Skills used",
    years: ["yr", "yrs"] as Plural,
    months: ["mo", "mos"] as Plural,
    /** English job texts live with the jobs in Work.tsx. */
    jobs: [] as JobText[],
  },
  projects: {
    title: "My projects.",
    more: "More on GitHub",
    visit: "Visit site",
    source: "Source code",
    builtWith: "Built with",
    open: "Open {name}",
    viewSource: "View {name} source code",
    desktop: "{name}, desktop view",
    mobile: "{name}, mobile view",
    /** English project texts live in projects.json. */
    items: {} as Record<string, { kind: string; description: string }>,
  },
  play: {
    title: "Take a break.",
    lead: "Three tiny games about coffee, stacks and bugs.",
    choose: "Choose a game",
    again: "Play again",
    tell: "Tell me your score",
    best: "Your best: {score}",
    coffee: {
      name: "Coffee run",
      hint: "Catch every cup",
      unit: ["coffee", "coffees"] as Plural,
      lives: ["life left", "lives left"] as Plural,
      ready: "Tap to start, then slide to catch the coffee.",
      playing: "Catch the coffee. Dodge the bugs.",
      field: "Coffee run. Use the left and right arrow keys to move.",
      verdicts: ["That's one slow Monday. Another cup?", "Enough coffee to get through a sprint.", "Fully caffeinated. Ship everything."],
    },
    stack: {
      name: "Full stack",
      hint: "One tap, stack it high",
      unit: ["layer", "layers"] as Plural,
      ready: "Tap to drop the block on the stack.",
      playing: "Line it up. What hangs over gets cut.",
      perfect: "Perfect!",
      drop: "Drop the block",
      verdicts: ["A bit of a legacy stack. Refactor?", "Solid architecture. It might even scale.", "Now that's a full stack."],
    },
    bugs: {
      name: "Bug hunt",
      hint: "20 seconds, be quick",
      unit: ["point", "points"] as Plural,
      seconds: "s",
      ready: "Squash the bug to start the clock.",
      playing: "Squash bugs. A feature costs two points.",
      bug: "Bug",
      feature: "Feature",
      empty: "Empty",
      verdicts: ["Some shipped. We'll call them features.", "Solid sprint. Only a few made it to production.", "Zero-bug release. You're hired."],
    },
  },
  contact: {
    heading: "Let's talk",
    big: "LET’S TALK",
    lead: "Open to senior frontend roles, freelance projects and good ideas. Write to me and I'll reply within a day.",
    copy: "Copy email",
    copied: "Copied",
    phone: "Phone",
    city: "Istanbul",
    time: "{time} local time",
    made: "Designed and built by me with Next.js.",
    top: "Back to top",
  },
  ask: {
    trigger: "Ask me",
    title: "Ask about my work",
    subtitle: "Answers come from my portfolio",
    close: "Close",
    hello: "Hi, I'm Öznur. Ask me about my projects, experience or stack, or pick a question below.",
    suggestions: "Suggested questions",
    label: "Your question",
    placeholder: "Type a question",
    send: "Send",
    fallback: "I can answer questions about my projects, experience, stack, or how to reach me. Try one of the suggestions below.",
    intents: {
      build: {
        prompt: "What do you build?",
        answer:
          "Interfaces people enjoy using. Right now that's multi-tenant SaaS for travel companies at Sanalogi. Before that: analytics dashboards built from scratch, production Next.js apps, and checkout flows wired into Masterpass.",
        link: "See the projects",
      },
      work: {
        prompt: "Where have you worked?",
        answer:
          "Nine teams so far: travel SaaS at Sanalogi, an analytics dashboard at Dedecta, e-commerce at Alışgidiş, game dashboards at Frostline Games, the Marmara University website, and agency work before that.",
        link: "See my experience",
      },
      stack: {
        prompt: "What's your stack?",
        answer:
          "React, Next.js, Vue 3 and TypeScript on the front, TanStack Query for data, Tailwind and shadcn/ui for the interface. On the back end: .NET, C# and SQL Server.",
        link: "Read more about me",
      },
      contact: {
        prompt: "Can we work together?",
        answer: "Yes. I'm open to senior frontend roles, remote or in Istanbul, and to freelance projects. I usually reply within a day.",
        link: "Get in touch",
      },
      play: {
        prompt: "Can I play something?",
        answer: "Yes. There are three tiny games near the bottom of the page: catch the coffee, stack the blocks, or squash some bugs.",
        link: "Play a game",
      },
    } as Record<IntentId, { prompt: string; answer: string; link: string }>,
  },
};

export type Copy = typeof en;
