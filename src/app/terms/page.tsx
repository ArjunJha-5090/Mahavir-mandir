"use client";

import { useLang } from "@/lib/i18n";

import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SideEdgeTabs from "@/components/SideEdgeTabs";

// Modals
import DonationModal from "@/components/DonationModal";
import LiveDarshanModal from "@/components/LiveDarshanModal";
import DisclaimerModal from "@/components/DisclaimerModal";
import { termsSections } from "@/lib/terms-content";

export default function TermsPage() {
  const [isDonateOpen, setIsDonateOpen] = useState(false);
  const [isLiveOpen, setIsLiveOpen] = useState(false);
  const [isDisclaimerOpen, setIsDisclaimerOpen] = useState(false);

  const { t, lang } = useLang();

  return (
    <main className="min-h-screen bg-[#faf7f2] text-[#2a1e17] relative">
      {/* Sideways Edge Tabs */}
      <SideEdgeTabs
        onOpenLive={() => setIsLiveOpen(true)}
        onOpenDonate={() => setIsDonateOpen(true)}
      />

      {/* Header */}
      <Header
        onOpenDonate={() => setIsDonateOpen(true)}
        onOpenLive={() => setIsLiveOpen(true)}
        onOpenDisclaimer={() => setIsDisclaimerOpen(true)}
      />

      {/* Hero Header */}
      <section className="bg-gradient-to-br from-[#5c1208] via-[#75190b] to-[#3d0903] text-white py-12 sm:py-16 px-4 border-b-4 border-[#d4af37]">
        <div className="max-w-5xl mx-auto text-center space-y-2">
          <span className="text-xs font-semibold text-amber-300 uppercase tracking-widest block">
            {t("Shri Mahavir Sthan Nyas Samiti, Patna", "श्री महावीर स्थान न्यास समिति, पटना")}
          </span>
          <h1 className="font-serif-title text-3xl sm:text-5xl font-extrabold text-white">
            {t("Terms and Conditions", "नियम एवं शर्तें")}
          </h1>
          <p className="text-xs sm:text-sm text-amber-200 font-medium">
            {t("Last Revised: 07/07/2025", "अन्तिम संशोधन: 07/07/2025")}
          </p>
          {lang === "hi" && (
            <p className="text-[11px] text-amber-100/70">
              यह हिन्दी अनुवाद सुविधा के लिए है; किसी विवाद की स्थिति में अंग्रेज़ी संस्करण मान्य होगा।
            </p>
          )}
        </div>
      </section>

      {/* Main Content Layout */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Table of Contents Sticky Sidebar */}
          <aside className="lg:col-span-4 lg:sticky lg:top-28 lg:self-start h-fit bg-white rounded-2xl p-6 border border-amber-900/15 shadow-sm space-y-4">
            <h2 className="font-serif-title text-base font-bold text-[#8b1e0f] border-b border-amber-900/15 pb-2">
              {t("Table of Contents", "विषय-सूची")}
            </h2>
            <nav className="space-y-1.5 text-xs max-h-[calc(100vh-220px)] overflow-y-auto pr-1">
              {termsSections.map((sec) => (
                <a
                  key={sec.id}
                  href={`#${sec.id}`}
                  className="block py-1.5 px-2.5 rounded-lg text-[#2a1e17]/85 hover:text-[#8b1e0f] hover:bg-amber-100/50 transition-colors font-medium leading-snug"
                >
                  <span className="font-bold text-[#8b1e0f] mr-1.5">{sec.number}.</span>
                  {sec.title[lang]}
                </a>
              ))}
            </nav>
          </aside>

          {/* Legal Document Content */}
          <article className="lg:col-span-8 bg-white rounded-2xl p-6 sm:p-10 border border-amber-900/15 shadow-sm space-y-10">
            
            {termsSections.map((sec, i) => (
              <section
                key={sec.id}
                id={sec.id}
                className={`scroll-mt-28 space-y-4 ${i < termsSections.length - 1 ? "border-b border-amber-900/10 pb-8" : ""}`}
              >
                <h2 className="font-serif-title text-xl font-bold text-[#8b1e0f]">
                  {sec.number}. {sec.title[lang]}
                </h2>
                {sec.intro && (
                  <p className="text-xs sm:text-sm text-[#2a1e17]/90 leading-relaxed font-normal">{sec.intro[lang]}</p>
                )}
                <div className="space-y-3 pl-2 sm:pl-4 text-xs sm:text-sm text-[#2a1e17]/90 leading-relaxed font-normal">
                  {sec.clauses.map((c) => (
                    <div key={c.num}>
                      <p>
                        <strong className="text-[#8b1e0f]">{c.num}</strong> {c.text[lang]}
                        {c.link && (
                          <>
                            {" "}
                            <a href={c.link.href} target="_blank" rel="noreferrer" className="text-[#8b1e0f] underline font-medium break-all">
                              {c.link.href}
                            </a>
                            {c.link.after[lang]}
                          </>
                        )}
                      </p>
                      {c.list && (
                        <ul className="pl-6 pt-1.5 space-y-1.5 list-disc text-[#2a1e17]/85">
                          {c.list[lang].map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            ))}
          </article>

        </div>
      </div>

      {/* Footer */}
      <Footer />

      {/* Modals */}
      <DonationModal
        isOpen={isDonateOpen}
        onClose={() => setIsDonateOpen(false)}
      />

      <LiveDarshanModal
        isOpen={isLiveOpen}
        onClose={() => setIsLiveOpen(false)}
      />

      <DisclaimerModal
        isOpen={isDisclaimerOpen}
        onClose={() => setIsDisclaimerOpen(false)}
      />
    </main>
  );
}
