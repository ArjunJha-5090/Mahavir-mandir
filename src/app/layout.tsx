import type { Metadata } from "next";
import { cookies } from "next/headers";
import "./globals.css";
import { LanguageProvider } from "@/lib/i18n";
import { DEFAULT_LANG, LANG_COOKIE, type Lang } from "@/lib/lang";

export const metadata: Metadata = {
  title: "महावीर मन्दिर पटना | Mahavir Mandir Patna | Shri Mahavir Sthan Nyas Samiti",
  description:
    "महावीर मन्दिर पटना (श्री महावीर स्थान न्यास समिति) — पूजा, चढ़ावा, दैनिक आरती समय एवं स्वास्थ्य संस्थानों की जानकारी। Portal of Mahavir Mandir Patna (Shri Mahavir Sthan Nyas Samiti, Patna, Bihar).",
  keywords: [
    "महावीर मन्दिर पटना",
    "Mahavir Mandir Patna",
    "Shri Mahavir Sthan Nyas Samiti",
    "Hanuman Temple Patna",
    "Patna Junction Mandir",
    "Mahavir Cancer Institute",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Hindi by default; the language switch stores the visitor's choice in a cookie.
  const saved = cookies().get(LANG_COOKIE)?.value;
  const lang: Lang = saved === "en" || saved === "hi" ? saved : DEFAULT_LANG;

  return (
    <html lang={lang} className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Cinzel:wght@600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700&family=Noto+Sans+Devanagari:wght@400;500;600;700;800&family=Tiro+Devanagari+Hindi&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-[#faf7f2] text-[#2a1e17] antialiased selection:bg-[#8b1e0f] selection:text-white">
        <LanguageProvider initialLang={lang}>{children}</LanguageProvider>
      </body>
    </html>
  );
}
