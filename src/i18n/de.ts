import type { Copy } from "./en";

export const de: Copy = {
  meta: {
    title: "Öznur Yılmaz | Senior Frontend-Entwicklung, React, Next.js & Vue, Istanbul",
    description:
      "Senior Frontend Developer in Istanbul mit über 5 Jahren Erfahrung in React, Next.js, TypeScript und Vue: SaaS-Plattformen, E-Commerce, Zahlungen und Dashboards. Offen für neue Aufgaben.",
    ogRole: "Senior Frontend Developer, Istanbul",
    ogLine: "React, Next.js, TypeScript, Vue. Offen für neue Aufgaben.",
  },
  skip: "Zum Inhalt springen",
  nav: {
    items: { about: "Über mich", experience: "Erfahrung", projects: "Projekte", play: "Spiele", contact: "Kontakt" },
    main: "Hauptmenü",
    top: "Öznur Yılmaz, nach oben",
    cv: "Lebenslauf",
    language: "Sprache",
    toLight: "Zu hellen Farben wechseln",
    toNight: "Zu Nachtfarben wechseln",
    open: "Menü öffnen",
    close: "Menü schließen",
  },
  hero: {
    heading: "Öznur Yılmaz, Senior Frontend Developer in Istanbul",
    intro:
      "Senior Frontend Developer in Istanbul. Ich baue schnelle, barrierefreie Oberflächen mit React, Next.js und Vue. Diese hier nimmt Wünsche entgegen.",
    wish: "Diese Seite soll sein:",
    placeholder: "ruhig, retro, meerblau",
    submit: "Aussehen der Seite ändern",
    presets: "Stimmungen der Seite",
    unknown: "Das kenne ich noch nicht. Versuch eine Farbe oder ein Wort wie ruhig, laut oder dunkel.",
    portrait: "Illustration von Öznur bei der Arbeit am Laptop",
  },
  moods: {
    original: { label: "Original", reply: "Zurück zu meinen eigenen Farben." },
    calm: { label: "Ruhig", reply: "Leichtere Schrift, weichere Ecken, Farben wie Meerglas." },
    retro: { label: "Retro", reply: "Breite, fette Schrift, eckige Kanten, Arcade-Farben." },
    night: { label: "Nacht", reply: "Licht aus. Angenehmer für die Augen." },
    custom: { label: "", reply: "Ich habe eine neue Palette aus dieser Farbe gebaut." },
  },
  about: {
    title: "Code mit Blick für Design.",
    lead: "Ich entwickle Full-Stack, doch am wichtigsten ist mir der Teil, den Menschen berühren. Aus Figma-Dateien mache ich Oberflächen, die schnell reagieren, gut lesbar sind und für alle funktionieren.",
    now: "Bei Sanalogi baue ich mandantenfähige SaaS für Reiseunternehmen: Admin-Panels, Buchungs- und Buchhaltungsabläufe und mehrsprachige Websites mit Vue 3, React und Next.js.",
    before:
      "Davor habe ich Masterpass und andere Zahlungsanbieter in einen großen Onlineshop integriert und ein Analyse-Dashboard gebaut, das den manuellen Aufwand für Berichte um etwa 40 % gesenkt hat. Wenn ein Produkt es braucht, arbeite ich auch im Backend mit .NET und C# MVC.",
    toolbox: "Mein Werkzeugkasten. Wirf ruhig etwas.",
  },
  work: {
    title: "Neun Teams bisher.",
    lead: "Öffne eins und sieh, was ich dort gemacht habe.",
    current: "Aktuell",
    skills: "Eingesetzte Technologien",
    years: ["Jahr", "Jahre"],
    months: ["Monat", "Monate"],
    jobs: [
      {
        period: "Juni 2026 – heute",
        responsibilities: [
          "Ein produktiv genutztes, mandantenfähiges SaaS-Admin-Panel und eine mehrsprachige, auf SEO ausgerichtete Website für Reisebüros entwickelt.",
          "Geschäftskritische Abläufe für Touren, Hotels, Reservierungen, Kunden, Kampagnen, Buchhaltung, Zahlungen, Flüge und Checkout gebaut.",
          "JWT-Authentifizierung, RBAC, Feature-Flags, SSR, i18n, serverseitige Validierung, eine wiederverwendbare Komponentenarchitektur sowie Karten- und REST-API-Integrationen umgesetzt.",
          "Eine mandantenfähige SaaS-Plattform für Reiseveranstalter, Reisebüros und Hadsch-/Umra-Anbieter mit Vue 3, TypeScript, PrimeVue, Vuex und Vite entwickelt und gepflegt.",
          "Komplexe Abläufe für Buchhaltung, Tourenverwaltung, Kunden, Reisepässe, Hadsch/Umra, Vertriebskanäle, SEO und den laufenden Betrieb gebaut.",
          "Mit wiederverwendbaren Komponenten, fachlichen Validierungen, automatisierten Tests, Frontend-Monitoring und Sicherheitsverbesserungen zur Migration von Vue 2 auf Vue 3 beigetragen.",
          "Frontend-Anwendungen für eine Visa- und Reiseplattform mit mehreren Kanälen entwickelt, für Endkunden, Händler, Unterhändler und Super-Admins.",
          "Durchgängige Abläufe für das Einreichen von Dokumenten, Angebote mit festem Wechselkurs, Zahlungen, die Weitergabe an Lieferanten und die Übermittlung der Ergebnisse gebaut.",
          "Händler- und White-Label-Plattformen, Kreditkonten, Rechnungsstellung und betriebliche Abläufe entwickelt und dabei React, Next.js, Go-APIs, Redis, Objektspeicher, Zahlungen, Benachrichtigungen und Kubernetes integriert.",
        ],
      },
      {
        period: "Dez. 2025 – März 2026",
        duration: "4 Monate",
        type: "Projektbasiert",
        responsibilities: [
          "Ein komplettes Analyse-Dashboard von Grund auf gebaut, das mehr als 10 Geschäftskennzahlen in Echtzeit auswertet und den manuellen Aufwand für Berichte um etwa 40 % senkt.",
          "Das Dashboard mit Highcharts umgesetzt: Diagramme zur API-Nutzung, Ringdiagramme je Plattform, Heatmaps zum Systemstatus, Inhalte mit der höchsten Interaktion und verbundene Konten.",
          "Türkisch und Englisch mit svelte-i18n integriert, mit gespeicherter Sprachwahl und passender Highcharts-Sprache im Profildialog.",
          "Eine API-Schicht mit OpenAPI und Hey API umgesetzt, mit Authentifizierung, Login und Sitzungsverwaltung für die sichere Kommunikation mit dem Backend.",
          "Das Deployment für Cloudflare (adapter-cloudflare) und die Komponentendokumentation mit Storybook eingerichtet.",
          "Die Codequalität mit TypeScript, ESLint, Prettier und einer klaren Trennung von Routen, Stores und gemeinsamen Komponenten gesichert.",
        ],
      },
      {
        period: "Feb. 2024 – Nov. 2025",
        duration: "1 Jahr 10 Monate",
        type: "Vollzeit, hybrid",
        location: "Istanbul, Türkei",
        responsibilities: [
          "Masterpass und die Zahlungsinfrastruktur für einen sicheren, reibungslosen Checkout integriert.",
          "Drei produktive Next.js-Anwendungen mit TanStack Query, Tailwind CSS und shadcn/ui entwickelt und gepflegt.",
          "Ein komplettes Analyse-Dashboard mit Datenvisualisierungen und Berichten in Echtzeit von Grund auf gebaut und ausgeliefert.",
          "Eigenes Event-Tracking mit Google Tag Manager (GTM) umgesetzt, mit Verantwortung für die Definition des Data Layers und korrekte Messwerte.",
          "In einem sechsköpfigen Frontend-Team an einer großen E-Commerce-Plattform gearbeitet, mit Fokus auf Skalierbarkeit und Wartbarkeit.",
          "Gemeinsam mit UX/UI-Designern Figma-Entwürfe in responsive, barrierefreie und pixelgenaue Komponenten übertragen.",
          "TanStack Query in mehreren Projekten für fortgeschrittenes Caching und effizientes Laden von Daten eingesetzt.",
          "Mit Code-Reviews, einer einheitlichen Komponentenarchitektur und wiederverwendbaren Mustern zur Codequalität beigetragen.",
          "Agil gearbeitet, mit Daily Stand-ups, Sprint-Planung und Aufgabenverwaltung in Jira.",
          "Performance und Barrierefreiheit durch laufende Prüfungen und Best Practices verbessert und hohe Lighthouse-Werte erreicht.",
        ],
      },
      {
        period: "Juli 2022 – Feb. 2024",
        duration: "1 Jahr 8 Monate",
        type: "Vollzeit, vor Ort",
        location: "Istanbul, Türkei",
        responsibilities: [
          "Ein neues Support-Ticketsystem für Spiele (Dashboard und Website) mit RESTful APIs, React Hooks, Context und React-Entwurfsmustern entwickelt.",
          "Maßgeblich an der Modernisierung der Komponenten einer React.js-basierten Dashboard-Anwendung mit HTML, CSS und JavaScript mitgewirkt.",
          "Mit React.js, JavaScript, React Hooks, Context und weiteren React-Mustern zahlreiche Funktionen geliefert, die die Anwendung einfacher und effizienter machen.",
          "Authentifizierung und Login-Seiten für das React.js-Projekt entwickelt, mit RESTful APIs sowie Bearer- und JWT-Token.",
          "Die Entwicklung des Dashboards und der Website für ein MOBA-Spiel begonnen.",
          "Das Backend für Spiel und Website mit .NET und einer MSSQL-Datenbank entwickelt.",
          "RESTful APIs im Frontend mit axios angebunden.",
          "Git im professionellen Umfeld eingesetzt, einschließlich Branching- und Merging-Strategien.",
        ],
      },
      {
        period: "Jan. 2021 – Juli 2022",
        duration: "1 Jahr 7 Monate",
        role: "Praktikum Softwareentwicklung",
        type: "Teilzeit, remote",
        location: "Istanbul, Türkei",
        responsibilities: [
          "Die neue Website der Universität (Dashboard und Website) mit HTML, CSS und JavaScript entwickelt.",
          "Fehler auf der Hauptwebsite behoben und JavaScript-Animationen ergänzt.",
          "Entwurfsmuster für die Datenbank mit klarer Struktur entwickelt und dokumentiert.",
          "Mit ASP.NET MVC ein System entwickelt, das hochgeladene Arbeiten von Studierenden auf ihre Originalität hin bewertet.",
          "Git im professionellen Umfeld eingesetzt, einschließlich Branching- und Merging-Strategien.",
        ],
      },
      {
        period: "Dez. 2021 – Feb. 2022",
        duration: "3 Monate",
        type: "Vollzeit, remote",
        location: "Hongkong, China",
        responsibilities: [
          "Social-Media-Beiträge über Kryptowährungen erstellt.",
          "Das UI-Design für die Website eines Krypto-Spiels gestaltet.",
          "Social-Media-Kanäle wie Telegram betreut.",
        ],
      },
      {
        period: "Mai 2021 – Juli 2021",
        duration: "3 Monate",
        type: "Vollzeit",
        responsibilities: [
          "Maßgeblich an der Modernisierung der Komponenten einer Angular-basierten Dashboard-Anwendung mit HTML, CSS und JavaScript mitgewirkt.",
          "Fehler im Angular-Dashboard behoben.",
          "Fehler im .NET-Backend behoben.",
          "Eine Analyse des Dashboards zu neuen Funktionen, Bedienbarkeit und Effizienz dokumentiert.",
          "Git im professionellen Umfeld eingesetzt, einschließlich Branching- und Merging-Strategien.",
        ],
      },
      {
        period: "Sept. 2019 – Jan. 2021",
        duration: "1 Jahr 5 Monate",
        type: "Vollzeit",
        responsibilities: [
          "Mit PHP, WordPress, CSS und HTML 4 Onlineshops, 5 Softwarelösungen und mehr als 30 Unternehmenswebsites entwickelt.",
          "Adobe-Programme gelernt und viele Social-Media-Beiträge gestaltet.",
          "Als Editor meist WordPress Elementor verwendet.",
          "Websites an MySQL-Datenbanken angebunden.",
        ],
      },
      {
        period: "Juni 2017 – Sept. 2017",
        duration: "4 Monate",
        type: "Praktikum",
        location: "Istanbul, Türkei",
        responsibilities: ["PHP, HTML, SQL und CSS gelernt.", "Erste Berufserfahrung in der Webentwicklung gesammelt."],
      },
    ],
  },
  projects: {
    title: "Meine Projekte.",
    more: "Mehr auf GitHub",
    visit: "Website öffnen",
    source: "Quellcode",
    builtWith: "Gebaut mit",
    open: "{name} öffnen",
    viewSource: "Quellcode von {name} ansehen",
    desktop: "{name}, Desktop-Ansicht",
    mobile: "{name}, mobile Ansicht",
    items: {
      komun: {
        kind: "Online-Kunstgalerie",
        description:
          "Eine Online-Galerie, in der Sammler originale Gemälde, Skulpturen und Fotografien entdecken, Ausstellungen verfolgen und Werke kaufen oder ein Angebot abgeben. Auch das Panel für Verwaltung und Künstler sowie die mobile App in React Native habe ich gebaut.",
      },
      "ai-music-dashboard": {
        kind: "Produkt-Dashboard",
        description:
          "Eine Plattform für Musikverwaltung, die Audioanalysen, Wiedergabestatistiken und Hörverhalten in Echtzeit erfasst. Teams verfolgen die Leistung einzelner Titel, steuern die Wiedergabe über Howler.js und lesen wichtige Kennzahlen in einem responsiven Dashboard.",
      },
      "ai-music-special-ads": {
        kind: "Werbetool",
        description:
          "Ein Modul des AI-Music-Panels, mit dem sich besondere Werbekampagnen für verschiedene Standorte planen und terminieren lassen. Teams erstellen Werbepläne, steuern Platzierung und Zeitpunkt und behalten alle Kampagnen an einem Ort im Blick.",
      },
      "nexus-nil-architect": {
        kind: "Studio-Website",
        description:
          "Eine Website für ein Architekturbüro, die Projekte zeigt, das Team vorstellt und die Kontaktaufnahme leicht macht. Echte Projektfotos, sanfte Übergänge mit Framer Motion und eine eingebettete Karte geben dem Büro einen eleganten Auftritt.",
      },
      "pix-organizasyon": {
        kind: "Website einer Eventagentur",
        description:
          "Eine farbenfrohe One-Page-Website für eine Partyagentur, die Geburtstage, Babypartys und Gender-Reveal-Feiern plant. Besucher sehen sich Leistungen, Partythemen und Fotos vergangener Feste an und fragen dann ein Angebot an.",
      },
      "digital-invitations": {
        kind: "Website für Einladungen",
        description:
          "Eine Website zum Auswählen und Bestellen digitaler Einladungen für Hochzeiten und Hennaabende, auf Türkisch, Englisch und Deutsch. Jedes Design öffnet sich mit einer eigenen Szene, etwa einem Wachssiegel oder einem Rosenbeet, und zeigt dann Datum, Ort und Ablauf. Gäste antworten per WhatsApp.",
      },
      "3d-nzl-website": {
        kind: "Shop für 3D-Modelle",
        description:
          "Ein Onlineshop für 3D-Modelle, Texturen und Szenen mit Produktseiten, Likes, Benutzerkonten und einem Warenkorb, der zu Adress- und Zahlungsseiten führt. Eine eigene Galerie zeigt Projekte aus der Innenarchitektur.",
      },
      "3d-nzl-dashboard": {
        kind: "Admin-Dashboard",
        description:
          "Das Admin-Panel hinter dem 3D-NZL-Shop. Hier bekommen Produkte ihre Fotos, Preise und Maße, hier werden Kategorien und Filter geordnet und Projektgalerien verwaltet.",
      },
    },
  },
  play: {
    title: "Mach mal Pause.",
    lead: "Drei kleine Spiele über Kaffee, Stapel und Bugs.",
    choose: "Spiel auswählen",
    again: "Noch einmal",
    tell: "Schreib mir dein Ergebnis",
    best: "Dein Rekord: {score}",
    coffee: {
      name: "Kaffeepause",
      hint: "Fang jede Tasse",
      unit: ["Kaffee", "Kaffees"],
      lives: ["Leben übrig", "Leben übrig"],
      ready: "Tippe zum Starten und fang dann den Kaffee.",
      playing: "Fang den Kaffee. Weich den Bugs aus.",
      field: "Kaffeepause. Bewege dich mit den Pfeiltasten nach links und rechts.",
      verdicts: ["Ein zäher Montag. Noch eine Tasse?", "Genug Kaffee für einen Sprint.", "Voller Koffein. Alles ausliefern."],
    },
    stack: {
      name: "Full Stack",
      hint: "Ein Tipp, hoch stapeln",
      unit: ["Schicht", "Schichten"],
      ready: "Tippe, um den Block fallen zu lassen.",
      playing: "Genau zielen. Was übersteht, wird abgeschnitten.",
      perfect: "Perfekt!",
      drop: "Block fallen lassen",
      verdicts: ["Eher ein Legacy-Stack. Refactoring?", "Solide Architektur. Skaliert vielleicht sogar.", "Das nenne ich Full Stack."],
    },
    bugs: {
      name: "Bug-Jagd",
      hint: "20 Sekunden, sei schnell",
      unit: ["Punkt", "Punkte"],
      seconds: "s",
      ready: "Zerdrück den Bug, um die Uhr zu starten.",
      playing: "Zerdrück Bugs. Ein Feature kostet zwei Punkte.",
      bug: "Bug",
      feature: "Feature",
      empty: "Leer",
      verdicts: ["Ein paar gingen live. Nennen wir sie Features.", "Solider Sprint. Nur wenige kamen in Produktion.", "Release ohne Bugs. Du hast den Job."],
    },
  },
  contact: {
    heading: "Schreib mir",
    big: "SCHREIB MIR",
    lead: "Offen für Senior-Frontend-Rollen, freie Projekte und gute Ideen. Schreib mir, ich antworte innerhalb eines Tages.",
    copy: "E-Mail kopieren",
    copied: "Kopiert",
    phone: "Telefon",
    city: "Istanbul",
    time: "{time} Uhr Ortszeit",
    made: "Von mir mit Next.js gestaltet und gebaut.",
    top: "Nach oben",
  },
  ask: {
    trigger: "Frag mich",
    title: "Fragen zu meiner Arbeit",
    subtitle: "Die Antworten stammen aus meinem Portfolio",
    close: "Schließen",
    hello: "Hallo, ich bin Öznur. Frag mich nach meinen Projekten, meiner Erfahrung oder meinem Stack, oder wähl unten eine Frage aus.",
    suggestions: "Vorgeschlagene Fragen",
    label: "Deine Frage",
    placeholder: "Frage eingeben",
    send: "Senden",
    fallback: "Ich beantworte Fragen zu meinen Projekten, meiner Erfahrung, meinem Stack und dazu, wie du mich erreichst. Probier einen der Vorschläge unten.",
    intents: {
      build: {
        prompt: "Was baust du?",
        answer:
          "Oberflächen, die Menschen gern benutzen. Zurzeit ist das mandantenfähige SaaS für Reiseunternehmen bei Sanalogi. Davor: Analyse-Dashboards von Grund auf, produktive Next.js-Anwendungen und Checkouts mit Masterpass-Anbindung.",
        link: "Projekte ansehen",
      },
      work: {
        prompt: "Wo hast du gearbeitet?",
        answer:
          "Bisher in neun Teams: Reise-SaaS bei Sanalogi, ein Analyse-Dashboard bei Dedecta, E-Commerce bei Alışgidiş, Spiele-Dashboards bei Frostline Games, die Website der Marmara-Universität und davor Agenturarbeit.",
        link: "Erfahrung ansehen",
      },
      stack: {
        prompt: "Was ist dein Stack?",
        answer:
          "Im Frontend React, Next.js, Vue 3 und TypeScript, für Daten TanStack Query, für die Oberfläche Tailwind und shadcn/ui. Im Backend .NET, C# und SQL Server.",
        link: "Mehr über mich",
      },
      contact: {
        prompt: "Können wir zusammenarbeiten?",
        answer: "Ja. Ich bin offen für Senior-Frontend-Rollen, remote oder in Istanbul, und für freie Projekte. Meist antworte ich innerhalb eines Tages.",
        link: "Kontakt aufnehmen",
      },
      play: {
        prompt: "Kann ich etwas spielen?",
        answer: "Ja. Weiter unten auf der Seite gibt es drei kleine Spiele: Kaffee fangen, Blöcke stapeln oder Bugs zerdrücken.",
        link: "Spielen",
      },
    },
  },
};
