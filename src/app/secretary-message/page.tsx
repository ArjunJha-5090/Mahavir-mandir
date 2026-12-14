"use client";

import { useState } from "react";
import { Quote } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SideEdgeTabs from "@/components/SideEdgeTabs";
import DonationModal from "@/components/DonationModal";
import LiveDarshanModal from "@/components/LiveDarshanModal";
import DisclaimerModal from "@/components/DisclaimerModal";
import { useLang } from "@/lib/i18n";
import { forewordMeta, forewordParagraphs } from "@/lib/foreword";

export default function SecretaryMessagePage() {
  const [isDonateOpen, setIsDonateOpen] = useState(false);
  const [isLiveOpen, setIsLiveOpen] = useState(false);
  const [isDisclaimerOpen, setIsDisclaimerOpen] = useState(false);
  const { t, lang } = useLang();

  return (
    <main className="min-h-screen bg-[#faf7f2] text-[#2a1e17] relative">
      <SideEdgeTabs onOpenLive={() => setIsLiveOpen(true)} onOpenDonate={() => setIsDonateOpen(true)} />
      <Header
        onOpenDonate={() => setIsDonateOpen(true)}
        onOpenLive={() => setIsLiveOpen(true)}
        onOpenDisclaimer={() => setIsDisclaimerOpen(true)}
      />

      {/* Hero */}
      <section className="bg-gradient-to-br from-[#5c1208] via-[#75190b] to-[#3d0903] text-white py-12 sm:py-16 px-4 border-b-4 border-[#d4af37]">
        <div className="max-w-4xl mx-auto text-center space-y-3">
          <span className="text-xs font-bold text-amber-300 uppercase tracking-widest block">
            {t("Secretary's Message", "सचिव का सन्देश")}
          </span>
          <h1 className="font-serif-title text-3xl sm:text-5xl font-extrabold">{forewordMeta.title[lang]}</h1>
          <p className="text-sm sm:text-base text-amber-100/90">
            {t("By", "")} <strong className="text-amber-200">{forewordMeta.author[lang]}</strong>
            <span className="block text-xs sm:text-sm text-amber-100/70 mt-1">{forewordMeta.role[lang]}</span>
          </p>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Author card */}
        <aside className="lg:col-span-4 lg:sticky lg:top-28 lg:self-start space-y-5">
          <div className="bg-white rounded-3xl overflow-hidden border border-amber-900/15 shadow-sm">
            <div className="aspect-[4/3] bg-gradient-to-br from-amber-50 to-[#faf0e6] overflow-hidden">
              <img
                src="/images/M10.png"
                alt={forewordMeta.author[lang]}
                className="w-full h-full object-cover object-top"
              />
            </div>
            <div className="p-5">
              <div className="w-8 h-0.5 bg-amber-400 rounded-full mb-3" />
              <p className="font-serif-title text-lg font-bold">{forewordMeta.author[lang]}</p>
              <p className="text-xs font-semibold text-[#8b1e0f] mt-1">{forewordMeta.role[lang]}</p>
            </div>
          </div>
          <blockquote className="bg-[#2a1e17] text-amber-100 rounded-3xl p-6 shadow-sm">
            <Quote className="w-6 h-6 text-amber-400 mb-3" />
            <p className="text-sm leading-relaxed italic">{forewordMeta.quote[lang]}</p>
            <footer className="mt-3 text-xs text-amber-300/80">
              — {t("Padma Shri Acharya Kishore Kunal", "पद्मश्री आचार्य किशोर कुणाल")}
            </footer>
          </blockquote>
        </aside>

        {/* Text */}
        <article className="lg:col-span-8 bg-white rounded-3xl p-6 sm:p-10 border border-amber-900/15 shadow-sm">
          <div className="space-y-5 text-sm sm:text-[15px] leading-relaxed text-[#2a1e17]/90">
            {forewordParagraphs.map((p, i) => (
              <p
                key={i}
                className={
                  i === 0
                    ? "first-letter:font-serif-title first-letter:text-5xl first-letter:font-bold first-letter:text-[#8b1e0f] first-letter:float-left first-letter:mr-2 first-letter:leading-none"
                    : ""
                }
              >
                {p[lang]}
              </p>
            ))}
          </div>
          <div className="mt-8 pt-6 border-t border-amber-900/10">
            <p className="font-serif-title text-lg font-bold">{forewordMeta.author[lang]}</p>
            <p className="text-xs font-semibold text-[#8b1e0f]">{forewordMeta.role[lang]}</p>
          </div>
        </article>
      </div>

      <Footer />
      <DonationModal isOpen={isDonateOpen} onClose={() => setIsDonateOpen(false)} />
      <LiveDarshanModal isOpen={isLiveOpen} onClose={() => setIsLiveOpen(false)} />
      <DisclaimerModal isOpen={isDisclaimerOpen} onClose={() => setIsDisclaimerOpen(false)} />
    </main>
  );
}
