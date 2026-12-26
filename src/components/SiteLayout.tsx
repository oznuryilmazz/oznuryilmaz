import type { Metadata, Viewport } from "next";
import { Anybody, Instrument_Sans } from "next/font/google";
import "@/app/globals.css";
import { LangProvider } from "@/components/LangProvider";
import { MoodProvider } from "@/components/MoodProvider";
import { getCopy, type Lang } from "@/i18n";
import { alternates, languages } from "@/i18n/languages";
import { SITE_URL, site } from "@/lib/site";

// The width axis lets headline letters stretch and squeeze.
const anybody = Anybody({
  variable: "--font-anybody",
  subsets: ["latin", "latin-ext"],
  axes: ["wdth"],
  display: "swap",
});

const instrument = Instrument_Sans({
  variable: "--font-instrument",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

// Applies the saved mood before first paint so the page never flashes another palette.
const moodScript = `(function(){var d=document.documentElement;d.dataset.mood="original";try{var m=JSON.parse(localStorage.getItem("mood"));if(m&&/^(original|calm|retro|night|custom)$/.test(m.name)){d.dataset.mood=m.name;if(typeof m.hue==="number")d.style.setProperty("--hue",m.hue)}}catch(e){}})();`;

export const siteViewport: Viewport = { themeColor: "#ffb3de" };

const info = (lang: Lang) => languages.find((l) => l.code === lang)!;

export const siteMetadata = (lang: Lang): Metadata => {
  const { meta } = getCopy(lang);
  const { path, locale } = info(lang);
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: meta.title, template: `%s | ${site.name}` },
    description: meta.description,
    applicationName: `${site.name} Portfolio`,
    keywords: [
      "Öznur Yılmaz",
      "Senior Frontend Developer",
      "Frontend Developer Istanbul",
      "React Developer",
      "Next.js Developer",
      "TypeScript Developer",
      "Vue.js Developer",
      "SaaS frontend developer",
      "Full-Stack Developer Turkey",
      "Frontend Engineer",
      "E-commerce frontend",
      "Payment integration developer",
      "Remote frontend developer",
      "Frontend geliştirici İstanbul",
      "React geliştirici",
      "Next.js geliştirici",
    ],
    authors: [{ name: site.name, url: site.linkedin }],
    creator: site.name,
    publisher: site.name,
    category: "technology",
    alternates: { canonical: path, languages: alternates() },
    formatDetection: { telephone: false },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
    },
    openGraph: {
      type: "profile",
      url: path,
      siteName: `${site.name} Portfolio`,
      title: meta.title,
      description: meta.description,
      locale,
      alternateLocale: languages.filter((l) => l.code !== lang).map((l) => l.locale),
      firstName: "Öznur",
      lastName: "Yılmaz",
    },
    twitter: {
      card: "summary_large_image",
      title: meta.title,
      description: meta.description,
    },
  };
};

const jsonLd = (lang: Lang) => {
  const { meta } = getCopy(lang);
  const url = `${SITE_URL}${info(lang).path}`.replace(/\/$/, "");
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${SITE_URL}/#person`,
        name: site.name,
        alternateName: "Oznur Yilmaz",
        url: SITE_URL,
        image: `${SITE_URL}${site.image}`,
        jobTitle: site.jobTitle,
        description: meta.description,
        email: `mailto:${site.email}`,
        telephone: site.phone,
        worksFor: { "@type": "Organization", name: site.employer },
        alumniOf: { "@type": "CollegeOrUniversity", name: "Marmara University" },
        address: { "@type": "PostalAddress", addressLocality: site.city, addressCountry: site.country },
        knowsAbout: site.skills,
        knowsLanguage: ["Turkish", "English"],
        hasOccupation: {
          "@type": "Occupation",
          name: site.jobTitle,
          occupationLocation: { "@type": "City", name: site.city },
          skills: site.skills.join(", "),
        },
        sameAs: [site.github, site.linkedin],
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: `${site.name} Portfolio`,
        inLanguage: languages.map((l) => l.code),
        publisher: { "@id": `${SITE_URL}/#person` },
      },
      {
        "@type": "ProfilePage",
        "@id": `${url}/#profile`,
        url,
        name: meta.title,
        inLanguage: lang,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        mainEntity: { "@id": `${SITE_URL}/#person` },
        hasPart: site.projects.map((p) => ({
          "@type": "CreativeWork",
          name: p.name,
          url: p.url,
          description: p.description,
          creator: { "@id": `${SITE_URL}/#person` },
        })),
      },
    ],
  };
};

export default function SiteLayout({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  return (
    <html lang={lang} className={`${anybody.variable} ${instrument.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: moodScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd(lang)).replace(/</g, "\\u003c") }} />
      </head>
      <body>
        <LangProvider lang={lang} copy={getCopy(lang)}>
          <MoodProvider>{children}</MoodProvider>
        </LangProvider>
      </body>
    </html>
  );
}
