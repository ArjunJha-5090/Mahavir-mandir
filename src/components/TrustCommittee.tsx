"use client";

import { useLang } from "@/lib/i18n";

import { useRef, useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

const members = [
  {
    id: 1,
    name: "Mr. Justice B. N. Agarwal (Adm.)",
    role: "Chairman",
    nameHi: "न्यायमूर्ति बी. एन. अग्रवाल (से.नि.)",
    roleHi: "अध्यक्ष",
    image: "/images/M1.png",
    badge: "bg-[#8b1e0f]",
    badgeText: "Chairman",
    badgeTextHi: "अध्यक्ष",
  },
  {
    id: 2,
    name: "Shri Justice S. N. Jha (Retd.)",
    role: "Member",
    nameHi: "श्री न्यायमूर्ति एस. एन. झा (से.नि.)",
    roleHi: "सदस्य",
    image: "/images/M2.png",
    badge: "bg-[#5a3a1a]",
    badgeText: "Member",
    badgeTextHi: "सदस्य",
  },
  {
    id: 3,
    name: "Shri Vijay Shankar Dubey",
    role: "Former Chief Secretary · Member",
    nameHi: "श्री विजय शंकर दुबे",
    roleHi: "पूर्व मुख्य सचिव · सदस्य",
    image: "/images/M3.png",
    badge: "bg-[#5a3a1a]",
    badgeText: "Member",
    badgeTextHi: "सदस्य",
  },
  {
    id: 4,
    name: "Shri Justice Rajendra Prasad (Adm.)",
    role: "Treasurer",
    nameHi: "श्री न्यायमूर्ति राजेन्द्र प्रसाद (से.नि.)",
    roleHi: "कोषाध्यक्ष",
    image: "/images/M4.png",
    badge: "bg-amber-700",
    badgeText: "Treasurer",
    badgeTextHi: "कोषाध्यक्ष",
  },
  {
    id: 5,
    name: "Lt. General Shri A.K. Choudhary (Retd.)",
    role: "Member",
    nameHi: "लेफ़्टिनेंट जनरल श्री ए. के. चौधरी (से.नि.)",
    roleHi: "सदस्य",
    image: "/images/M5.png",
    badge: "bg-[#5a3a1a]",
    badgeText: "Member",
    badgeTextHi: "सदस्य",
  },
  {
    id: 6,
    name: "Smt. Mahasweta Maharathi",
    role: "Renowned Buddhist Scholar · Member",
    nameHi: "श्रीमती महाश्वेता महारथी",
    roleHi: "प्रसिद्ध बौद्ध विद्वान · सदस्य",
    image: "/images/M6.png",
    badge: "bg-[#5a3a1a]",
    badgeText: "Member",
    badgeTextHi: "सदस्य",
  },
  {
    id: 7,
    name: "Prof. Dr. Shivakant Jha",
    role: "Sanskrit University, Darbhanga · Member",
    nameHi: "प्रो. डॉ. शिवाकान्त झा",
    roleHi: "संस्कृत विश्वविद्यालय, दरभंगा · सदस्य",
    image: "/images/M7.png",
    badge: "bg-[#5a3a1a]",
    badgeText: "Member",
    badgeTextHi: "सदस्य",
  },
  {
    id: 8,
    name: "Shri Justice Sanjay Kumar (Adm.)",
    role: "Member",
    nameHi: "श्री न्यायमूर्ति संजय कुमार (से.नि.)",
    roleHi: "सदस्य",
    image: "/images/M8.png",
    badge: "bg-[#5a3a1a]",
    badgeText: "Member",
    badgeTextHi: "सदस्य",
  },
  {
    id: 9,
    name: "Shri N.K. Sinha",
    role: "Former IAS · Member",
    nameHi: "श्री एन. के. सिन्हा",
    roleHi: "पूर्व आईएएस · सदस्य",
    image: "/images/M9.png",
    badge: "bg-[#5a3a1a]",
    badgeText: "Member",
    badgeTextHi: "सदस्य",
  },
  {
    id: 10,
    name: "Shri Ram Nivas Prasad",
    role: "Principal Judge · Member",
    nameHi: "श्री राम निवास प्रसाद",
    roleHi: "प्रधान न्यायाधीश · सदस्य",
    image: "/images/M11.jpg",
    badge: "bg-[#5a3a1a]",
    badgeText: "Member",
    badgeTextHi: "सदस्य",
  },
  {
    id: 11,
    name: "Shri Saayan Kunal",
    role: "Secretary",
    nameHi: "श्री सायण कुणाल",
    roleHi: "सचिव",
    image: "/images/M10.png",
    badge: "bg-[#8b1e0f]",
    badgeText: "Secretary",
    badgeTextHi: "सचिव",
  },
];

export default function TrustCommittee() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const { t } = useLang();
  const trackRef = useRef<HTMLDivElement>(null);
  const autoplayRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const total = members.length;

  const goTo = useCallback((index: number) => {
    setActiveIndex(((index % total) + total) % total);
  }, [total]);

  const prev = useCallback(() => goTo(activeIndex - 1), [activeIndex, goTo]);
  const next = useCallback(() => goTo(activeIndex + 1), [activeIndex, goTo]);

  // Autoplay
  useEffect(() => {
    if (isHovered) return;
    autoplayRef.current = setInterval(next, 3500);
    return () => { if (autoplayRef.current) clearInterval(autoplayRef.current); };
  }, [isHovered, next]);

  // Touch / drag support
  const dragStart = useRef<number | null>(null);
  function onPointerDown(e: React.PointerEvent) { dragStart.current = e.clientX; }
  function onPointerUp(e: React.PointerEvent) {
    if (dragStart.current === null) return;
    const delta = e.clientX - dragStart.current;
    if (Math.abs(delta) > 40) delta < 0 ? next() : prev();
    dragStart.current = null;
  }

  // How many cards visible depends on viewport (CSS handles this, JS just keeps track for aria)
  // Measured after mount so the server HTML and first client render match.
  const [visibleCount, setVisibleCount] = useState(3);
  useEffect(() => {
    const measure = () =>
      setVisibleCount(window.innerWidth < 640 ? 1 : window.innerWidth < 1024 ? 2 : 3);
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  // Build the ordered list: show cards in a "window" centred on activeIndex
  const orderedIndices = Array.from({ length: total }, (_, i) => (activeIndex + i) % total);

  return (
    <section
      id="trust-committee"
      className="relative py-20 sm:py-28 bg-[#faf7f2] overflow-hidden"
    >
      {/* Decorative background elements */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-32 -right-32 w-[500px] h-[500px] rounded-full bg-amber-100/40 blur-3xl" />
        <div className="absolute -bottom-32 -left-32 w-[400px] h-[400px] rounded-full bg-[#8b1e0f]/5 blur-3xl" />
        {/* Mandala watermark */}
        <svg
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] opacity-[0.025]"
          viewBox="0 0 200 200"
          fill="none"
        >
          {Array.from({ length: 12 }, (_, i) => (
            <ellipse
              key={i}
              cx="100" cy="100" rx="80" ry="20"
              stroke="#8b1e0f" strokeWidth="0.5"
              transform={`rotate(${i * 15} 100 100)`}
            />
          ))}
          <circle cx="100" cy="100" r="90" stroke="#8b1e0f" strokeWidth="0.5" />
          <circle cx="100" cy="100" r="60" stroke="#8b1e0f" strokeWidth="0.5" />
          <circle cx="100" cy="100" r="30" stroke="#8b1e0f" strokeWidth="0.5" />
        </svg>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-8">
        {/* Section header */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 mb-4">
            <span className="block w-10 h-px bg-amber-400" />
            <span className="text-[#8b1e0f] text-xs font-bold uppercase tracking-[0.2em]">
              {t("Shri Mahavir Sthan Nyas", "श्री महावीर स्थान न्यास")}
            </span>
            <span className="block w-10 h-px bg-amber-400" />
          </div>
          <h2 className="font-serif-title text-3xl sm:text-4xl md:text-5xl font-bold text-[#2a1e17] leading-tight">
            {t("Trust Committee", "न्यास समिति")}
          </h2>
          <p className="mt-3 text-[#5a3a1a]/70 text-sm sm:text-base max-w-xl mx-auto">
            {t(
              "Distinguished members guiding the spiritual and administrative mission of Mahavir Mandir, Patna",
              "महावीर मन्दिर, पटना के आध्यात्मिक एवं प्रशासनिक कार्यों का मार्गदर्शन करने वाले प्रतिष्ठित सदस्य"
            )}
          </p>
          {/* Ornamental divider */}
          <div className="mt-6 flex items-center justify-center gap-3">
            <span className="block w-16 h-px bg-amber-300/60" />
            <span className="text-amber-500 text-lg">✦</span>
            <span className="block w-16 h-px bg-amber-300/60" />
          </div>
        </div>

        {/* Carousel */}
        <div
          className="relative"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onPointerDown={onPointerDown}
          onPointerUp={onPointerUp}
        >
          {/* Cards track */}
          <div
            ref={trackRef}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7"
          >
            <AnimatePresence mode="popLayout" initial={false}>
              {orderedIndices.slice(0, visibleCount).map((memberIdx, position) => {
                const m = members[memberIdx];
                const isFirst = position === 0;
                return (
                  <motion.div
                    key={m.id}
                    layout
                    initial={{ opacity: 0, x: 40, scale: 0.96 }}
                    animate={{ opacity: 1, x: 0, scale: 1 }}
                    exit={{ opacity: 0, x: -40, scale: 0.96 }}
                    transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                    className={`
                      group relative rounded-3xl overflow-hidden cursor-default select-none
                      bg-white border shadow-lg
                      ${isFirst
                        ? "border-amber-400/60 shadow-amber-200/50 shadow-xl ring-1 ring-amber-300/40"
                        : "border-amber-100 shadow-amber-100/30"
                      }
                      transition-shadow duration-300 hover:shadow-2xl hover:shadow-amber-200/40
                    `}
                  >
                    {/* Photo area */}
                    <div className="relative w-full aspect-[4/3] overflow-hidden bg-gradient-to-br from-amber-50 to-[#faf0e6]">
                      {/* Initials show through if the photo file is missing */}
                      <div className="absolute inset-0 flex items-center justify-center font-serif-title text-5xl font-bold text-[#8b1e0f]/30 select-none">
                        {m.name.replace(/^(Shri|Smt\.|Prof\.|Dr\.|Lt\.|General|Mr\.|Justice|\s)+/g, "").split(" ").filter(Boolean).slice(0, 2).map((w) => w[0]).join("")}
                      </div>
                      <img
                        src={m.image}
                        alt={t(m.name, m.nameHi)}
                        className="relative w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                        draggable={false}
                        onError={(e) => { (e.currentTarget as HTMLImageElement).style.visibility = "hidden"; }}
                      />
                      {/* Gradient overlay bottom */}
                      <div className="absolute inset-0 bg-gradient-to-t from-[#2a1e17]/60 via-transparent to-transparent" />

                      {/* Role badge */}
                      <span
                        className={`absolute top-3 right-3 px-3 py-1 rounded-full text-white text-[11px] font-bold uppercase tracking-wider shadow-lg ${m.badge}`}
                      >
                        {t(m.badgeText, m.badgeTextHi)}
                      </span>

                      {/* Member number */}
                      <span className="absolute top-3 left-3 w-7 h-7 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 flex items-center justify-center text-white text-[11px] font-bold">
                        {m.id}
                      </span>
                    </div>

                    {/* Info area */}
                    <div className="p-5">
                      {/* Amber accent line */}
                      <div className="w-8 h-0.5 bg-amber-400 rounded-full mb-3" />
                      <h3 className="font-serif-title text-base sm:text-[17px] font-bold text-[#2a1e17] leading-snug">
                        {t(m.name, m.nameHi)}
                      </h3>
                      <p className="mt-1.5 text-[#8b1e0f] text-xs font-semibold uppercase tracking-wide">
                        {t(m.role, m.roleHi)}
                      </p>
                    </div>

                    {/* Hover shimmer */}
                    <div className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-amber-100/10 via-transparent to-transparent" />
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>

          {/* Prev / Next arrows */}
          <button
            onClick={prev}
            aria-label={t("Previous member", "पिछले सदस्य")}
            className="absolute -left-4 sm:-left-6 top-1/2 -translate-y-1/2 z-10
              w-11 h-11 rounded-full bg-white border border-amber-300/60 shadow-lg
              flex items-center justify-center text-[#8b1e0f]
              hover:bg-amber-50 hover:border-amber-400 active:scale-90
              transition-all duration-200 cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={next}
            aria-label={t("Next member", "अगले सदस्य")}
            className="absolute -right-4 sm:-right-6 top-1/2 -translate-y-1/2 z-10
              w-11 h-11 rounded-full bg-white border border-amber-300/60 shadow-lg
              flex items-center justify-center text-[#8b1e0f]
              hover:bg-amber-50 hover:border-amber-400 active:scale-90
              transition-all duration-200 cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Dot indicators */}
        <div className="mt-10 flex items-center justify-center gap-2">
          {members.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              aria-label={t(`Go to member ${i + 1}`, `सदस्य ${i + 1} पर जाएँ`)}
              className={`transition-all duration-300 rounded-full cursor-pointer
                ${i === activeIndex
                  ? "w-7 h-2.5 bg-[#8b1e0f]"
                  : "w-2.5 h-2.5 bg-amber-300/50 hover:bg-amber-400/70"
                }
              `}
            />
          ))}
        </div>

        {/* Member count label */}
        <p className="mt-4 text-center text-[#5a3a1a]/40 text-xs font-medium tracking-wider uppercase">
          {activeIndex + 1} / {total} &nbsp;·&nbsp; {t("Swipe or click to explore", "देखने के लिए स्वाइप या क्लिक करें")}
        </p>
      </div>
    </section>
  );
}
