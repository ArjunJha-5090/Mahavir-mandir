"use client";

import { useLang } from "@/lib/i18n";

/** Daily aarti & darshan timings — single source for the hero card. */
export const aartiTimings = [
  { en: "Mangla Aarti (Morning)", hi: "मंगला आरती (प्रातः)", time: "05:00 AM" },
  { en: "Bhog Aarti (Noon)", hi: "भोग आरती (दोपहर)", time: "11:00 AM" },
  { en: "Sandhya Aarti (Evening)", hi: "संध्या आरती (सायं)", time: "07:30 PM" },
];

export default function AartiTimings({ className = "" }: { className?: string }) {
  const { t } = useLang();

  const rows = [
    ...aartiTimings.map((a) => ({ label: t(a.en, a.hi), value: a.time })),
    { label: t("YouTube Live Streaming", "YouTube लाइव स्ट्रीमिंग"), value: t("18 hours daily", "18 घंटे निरंतर") },
  ];

  return (
    <div
      className={`rounded-2xl border border-amber-400/25 bg-[#21212f]/95 backdrop-blur-sm p-5 sm:p-6 shadow-2xl text-left ${className}`}
    >
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-white/10 pb-3 mb-4">
        <h2 className="text-lg sm:text-xl font-bold text-amber-300">
          {t("Daily Aarti & Darshan Timings", "दैनिक आरती एवं दर्शन समय")}
        </h2>
        <p className="text-xs sm:text-sm font-semibold text-amber-100/80">
          {t("5:00 AM to 10:30 PM", "प्रातः 5:00 से रात्रि 10:30")}
        </p>
      </div>

      <ul className="space-y-2.5">
        {rows.map((r) => (
          <li
            key={r.label}
            className="flex items-center justify-between gap-3 rounded-xl bg-white/[0.06] px-4 py-3"
          >
            <span className="text-sm sm:text-base font-semibold text-white">{r.label}</span>
            <span className="shrink-0 rounded-full bg-[#d9622b] px-3.5 py-1 text-xs sm:text-sm font-bold text-white">
              {r.value}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
