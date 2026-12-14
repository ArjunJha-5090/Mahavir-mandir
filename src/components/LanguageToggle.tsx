"use client";

import { Languages } from "lucide-react";
import { useLang } from "@/lib/i18n";

/** Two-option switch: हिन्दी | English. */
export default function LanguageToggle({ dark = false }: { dark?: boolean }) {
  const { lang, setLang } = useLang();

  const base = "px-2 sm:px-2.5 py-1 rounded-lg text-xs font-bold transition-colors cursor-pointer";
  const active = dark ? "bg-amber-400 text-[#2a1e17]" : "bg-[#8b1e0f] text-white";
  const idle = dark ? "text-amber-100/80 hover:text-white" : "text-[#2a1e17] hover:text-[#8b1e0f]";

  return (
    <div
      role="group"
      aria-label={lang === "hi" ? "भाषा चुनें" : "Choose language"}
      className={`flex items-center gap-0.5 sm:gap-1 p-0.5 sm:p-1 rounded-xl border ${
        dark ? "border-amber-400/30 bg-white/5" : "border-amber-400/30 bg-amber-50/60"
      }`}
    >
      <Languages className={`hidden xl:block w-4 h-4 mx-1 ${dark ? "text-amber-300" : "text-[#8b1e0f]"}`} aria-hidden />
      <button
        type="button"
        lang="hi"
        aria-pressed={lang === "hi"}
        onClick={() => setLang("hi")}
        className={`${base} ${lang === "hi" ? active : idle}`}
      >
        हिन्दी
      </button>
      <button
        type="button"
        lang="en"
        aria-pressed={lang === "en"}
        onClick={() => setLang("en")}
        className={`${base} ${lang === "en" ? active : idle}`}
      >
        English
      </button>
    </div>
  );
}
