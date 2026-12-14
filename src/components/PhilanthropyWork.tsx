"use client";

import { motion } from "framer-motion";
import { Utensils, Soup, HandHeart, HeartPulse, ExternalLink } from "lucide-react";
import { useLang } from "@/lib/i18n";

const works = [
  {
    icon: Utensils,
    en: "Daridranarayan Bhoj",
    hi: "दरिद्रनारायण भोज",
    descEn:
      "Free meals served every day at the temple to the poor and needy, honouring them as Narayan himself. Devotees can sponsor a bhoj on any day.",
    descHi:
      "मन्दिर में प्रतिदिन गरीबों और ज़रूरतमन्दों को नारायण स्वरूप मानकर नि:शुल्क भोजन कराया जाता है। भक्त किसी भी दिन भोज प्रायोजित कर सकते हैं।",
    noteEn: "Daily at 12:00 noon & 8:00 PM",
    noteHi: "प्रतिदिन दोपहर 12:00 एवं रात्रि 8:00 बजे",
    link: "/rituals",
    accent: "from-[#8b1e0f] to-[#c0392b]",
    tint: "bg-red-50 text-[#8b1e0f] border-red-200",
  },
  {
    icon: Soup,
    en: "Ram Rasoi",
    hi: "राम रसोई",
    descEn:
      "A free community kitchen in Ayodhya run by the Trust, serving prasad meals to pilgrims who come for darshan of Shri Ram.",
    descHi:
      "न्यास द्वारा अयोध्या में संचालित नि:शुल्क रसोई, जहाँ श्री राम के दर्शन को आने वाले श्रद्धालुओं को प्रसाद रूप में भोजन कराया जाता है।",
    noteEn: "Ayodhya",
    noteHi: "अयोध्या",
    link: "https://ramrasoi.org/",
    accent: "from-amber-700 to-amber-500",
    tint: "bg-amber-50 text-amber-800 border-amber-200",
  },
  {
    icon: HandHeart,
    en: "Sita Rasoi",
    hi: "सीता रसोई",
    descEn:
      "A free kitchen at Sitamarhi, the birthplace of Mata Sita, offering meals to devotees and visitors in the spirit of seva.",
    descHi:
      "माता सीता की जन्मभूमि सीतामढ़ी में नि:शुल्क रसोई, जहाँ सेवा भाव से भक्तों और श्रद्धालुओं को भोजन कराया जाता है।",
    noteEn: "Sitamarhi",
    noteHi: "सीतामढ़ी",
    link: null,
    accent: "from-rose-700 to-pink-500",
    tint: "bg-rose-50 text-rose-800 border-rose-200",
  },
  {
    icon: HeartPulse,
    en: "Free Food to Cancer Patients",
    hi: "कैंसर रोगियों को नि:शुल्क भोजन",
    descEn:
      "Free nutritious meals for patients undergoing treatment at Mahavir Cancer Sansthan, so that no family has to worry about food during treatment.",
    descHi:
      "महावीर कैंसर संस्थान में इलाज करा रहे रोगियों को नि:शुल्क पौष्टिक भोजन, ताकि उपचार के दौरान किसी परिवार को भोजन की चिन्ता न करनी पड़े।",
    noteEn: "Mahavir Cancer Sansthan, Patna",
    noteHi: "महावीर कैंसर संस्थान, पटना",
    link: "https://mahavirmandirpatna.org/mahavir-cancer-sansthan/",
    accent: "from-emerald-700 to-emerald-500",
    tint: "bg-emerald-50 text-emerald-800 border-emerald-200",
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] },
  }),
};

export default function PhilanthropyWork() {
  const { t, lang } = useLang();

  return (
    <section id="philanthropy" className="relative py-16 sm:py-24 bg-white overflow-hidden">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-0 left-0 w-80 h-80 bg-amber-50 rounded-full blur-3xl opacity-80" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#8b1e0f]/5 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="block w-8 h-px bg-amber-400" />
            <span className="text-[#8b1e0f] text-xs font-bold uppercase tracking-[0.2em]">
              {t("Service to humanity is service to God", "मानव सेवा ही माधव सेवा")}
            </span>
            <span className="block w-8 h-px bg-amber-400" />
          </div>
          <h2 className="font-serif-title text-3xl sm:text-4xl md:text-5xl font-bold text-[#2a1e17]">
            {lang === "hi" ? (
              <>
                जनकल्याणकारी <span className="text-[#8b1e0f]">कार्य</span>
              </>
            ) : (
              <>
                Philanthropy <span className="text-[#8b1e0f]">Work</span>
              </>
            )}
          </h2>
          {lang === "en" && (
            <p className="mt-2 text-[#8b1e0f]/70 text-sm font-medium">जनकल्याणकारी / परोपकारी कार्य</p>
          )}
          <p className="mt-3 text-[#5a3a1a]/70 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            {t(
              "With the offerings of devotees, Shri Mahavir Sthan Nyas Samiti serves free meals every day — at the temple, at pilgrimage sites and at its hospitals.",
              "भक्तों के चढ़ावे से श्री महावीर स्थान न्यास समिति प्रतिदिन नि:शुल्क भोजन सेवा करती है — मन्दिर में, तीर्थ स्थलों पर और अपने अस्पतालों में।"
            )}
          </p>
          <div className="mt-5 flex items-center justify-center gap-3">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-amber-400" />
            <span className="text-amber-500">✦</span>
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-amber-400" />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {works.map((w, i) => {
            const Icon = w.icon;
            const external = w.link?.startsWith("http");
            return (
              <motion.article
                key={w.en}
                custom={i}
                variants={cardVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-60px" }}
                className="group relative flex flex-col bg-[#faf7f2] rounded-2xl overflow-hidden border border-amber-100 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <div className={`h-1.5 w-full bg-gradient-to-r ${w.accent}`} />
                <div className="p-5 sm:p-6 flex flex-col flex-1">
                  <div className="flex items-center justify-between mb-4">
                    <div className={`w-12 h-12 rounded-xl border flex items-center justify-center ${w.tint} group-hover:scale-110 transition-transform`}>
                      <Icon className="w-6 h-6" strokeWidth={1.8} />
                    </div>
                    <span className="font-serif-title text-4xl font-black text-[#8b1e0f]/10 leading-none">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <h3 className="font-serif-title text-lg font-bold text-[#2a1e17] group-hover:text-[#8b1e0f] transition-colors leading-snug">
                    {t(w.en, w.hi)}
                  </h3>
                  {lang === "en" && <p className="text-[#8b1e0f]/60 text-xs font-medium mt-0.5">{w.hi}</p>}

                  <p className="mt-3 text-sm text-[#2a1e17]/80 leading-relaxed flex-1">{t(w.descEn, w.descHi)}</p>

                  <span className={`mt-4 inline-block w-fit text-[11px] font-bold px-2.5 py-1 rounded-full border ${w.tint}`}>
                    {t(w.noteEn, w.noteHi)}
                  </span>

                  {w.link && (
                    <a
                      href={w.link}
                      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className="mt-4 pt-4 border-t border-amber-100 flex items-center gap-1.5 text-xs font-bold text-[#8b1e0f] group-hover:gap-2.5 transition-all"
                    >
                      {w.link === "/rituals" ? t("Sponsor a Bhoj", "भोज प्रायोजित करें") : t("Learn more", "और जानें")}
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
