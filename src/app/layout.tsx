import type { Metadata } from "next";
import { Fira_Code, Open_Sans, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";

const firaCode = Fira_Code({
  variable: "--font-fira-code",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

const openSans = Open_Sans({
  variable: "--font-open-sans",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

// Applies the saved theme before first paint so there is no light/dark flash.
const themeScript = `(function(){try{var t=localStorage.getItem("theme");if(t!=="light")document.documentElement.classList.add("dark")}catch(e){document.documentElement.classList.add("dark")}})();`;

export const metadata: Metadata = {
  title: "Öznur Yılmaz | Full-Stack Developer",
  description:
    "Full-Stack Developer passionate about building scalable web applications and innovative solutions. Specialized in React, Next.js, Node.js, and modern web technologies.",
  keywords: [
    "Öznur Yılmaz",
    "Full-Stack Developer",
    "React Developer",
    "Next.js",
    "TypeScript",
    "Node.js",
    "Web Developer",
    "Frontend Developer",
    "Backend Developer",
    "Portfolio",
    "Turkey",
  ],
  authors: [{ name: "Öznur Yılmaz", url: "https://www.linkedin.com/in/oznuryilmazz/" }],
  openGraph: {
    title: "Öznur Yılmaz | Full-Stack Developer",
    description: "Full-Stack Developer passionate about building scalable web applications and innovative solutions.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Öznur Yılmaz | Full-Stack Developer",
    description: "Full-Stack Developer passionate about building scalable web applications and innovative solutions.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${firaCode.variable} ${openSans.variable} ${spaceGrotesk.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
