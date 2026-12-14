"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { useLang } from "@/lib/i18n";
import LanguageToggle from "@/components/LanguageToggle";
import { motion, AnimatePresence } from "framer-motion";

// Removed FacebookIcon

interface HeaderProps {
  onOpenDonate: () => void;
  onOpenLive: () => void;
  onOpenDisclaimer: () => void;
}

export default function Header({
  onOpenDonate,
  onOpenLive,
  onOpenDisclaimer,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { t, lang } = useLang();

  const navLinks = [
    { href: "/#about", label: t("About Us", "हमारे बारे में") },
    { href: "/rituals", label: t("Rituals & Offerings", "पूजा एवं चढ़ावा") },
    { href: "/#publications", label: t("Research & Publications", "शोध एवं प्रकाशन") },
    { href: "/#online-services", label: t("Online Services", "ऑनलाइन सेवाएँ") },
    { href: "/#health-institutes", label: t("Health Institutes", "स्वास्थ्य संस्थान") },
    { href: "/contact", label: t("Contact Us", "संपर्क करें") },
  ];

  const [stage, setStage] = useState<"centered" | "moving" | "settled">("centered");

  useEffect(() => {
    const timer1 = setTimeout(() => {
      setStage("moving");
    }, 900);

    const timer2 = setTimeout(() => {
      setStage("settled");
    }, 2200);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, []);

  // Framer Motion Stagger Variants for Nav Items
  const navContainerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.2,
      },
    },
  };

  const navItemVariants = {
    hidden: { opacity: 0, y: 8 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.45, ease: "easeOut" },
    },
  };

  return (
    <>
      {/* Centered Entrance Splash Overlay (Plays on every page load) */}
      <AnimatePresence>
        {stage !== "settled" && (
          <motion.div
            key="splash-overlay"
            initial={{ opacity: 1 }}
            animate={{ opacity: stage === "centered" ? 1 : 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className={`fixed inset-0 z-50 bg-[#faf7f2] flex items-center justify-center ${
              stage === "moving" ? "pointer-events-none" : ""
            }`}
          >
            {stage === "centered" && (
              <motion.div
                layoutId="header-logo-brand"
                transition={{
                  duration: 1.2,
                  ease: [0.16, 1, 0.3, 1], // smooth ease-out, deliberate & premium
                }}
                style={{ willChange: "transform" }}
                className="flex items-center gap-3 sm:gap-5 cursor-default select-none p-4 max-w-[95vw] mx-auto overflow-hidden sm:overflow-visible"
              >
                <div className="w-14 h-14 sm:w-20 sm:h-20 rounded-xl sm:rounded-2xl bg-white p-1.5 sm:p-2 flex items-center justify-center shadow-lg border border-amber-400/40 shrink-0">
                  <img
                    src="/images/logo.png"
                    alt={t("Mahavir Mandir Logo", "महावीर मन्दिर प्रतीक चिह्न")}
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="flex flex-col min-w-0">
                  <h1 className="font-serif-title text-[20px] sm:text-[34px] font-bold tracking-tight text-[#2a1e17] leading-snug whitespace-nowrap truncate sm:overflow-visible">
                    {t("Mahavir Mandir", "महावीर मन्दिर")}
                  </h1>
                  <p className="text-[11px] sm:text-[15px] text-[#8b1e0f] font-bold tracking-wide whitespace-nowrap truncate sm:overflow-visible">
                    {t("Shri Mahavir Sthan Nyas Samiti", "श्री महावीर स्थान न्यास समिति")}
                  </p>
                </div>
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <header
        suppressHydrationWarning
        className="sticky top-0 z-40 bg-[#faf7f2]/95 backdrop-blur-md border-b border-amber-900/10 shadow-sm"
      >
        {/* Top Disclaimer Notice Bar */}
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={stage === "centered" ? { opacity: 0, y: -8 } : { opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="bg-[#8b1e0f] text-amber-100 py-1.5 px-4 sm:px-6 w-full min-h-fit overflow-hidden"
        >
          <div className="max-w-7xl mx-auto flex items-center justify-between gap-2 text-[12px] leading-snug">
            <div className="flex items-center gap-1.5 overflow-hidden truncate">
              <span className="text-amber-300 font-bold shrink-0">{t("Notice:", "सूचना:")}</span>
              <span className="truncate font-medium text-amber-100/95">
                {t(
                  "Beware of fake sites/pages collecting donations in our name. Official sites:",
                  "हमारे नाम पर दान इकट्ठा करने वाली नकली साइटों/पेजों से सावधान रहें। आधिकारिक साइटें:"
                )}{" "}
                mahavirmandirpatna.org · mahavirmandir.org · viraatramayanmandir.net/.org
              </span>
            </div>
            <button
              onClick={onOpenDisclaimer}
              className="shrink-0 font-bold text-amber-300 hover:text-white underline ml-2 transition-colors cursor-pointer text-[12px]"
            >
              {t("Read More", "और पढ़ें")}
            </button>
          </div>
        </motion.div>

        {/* Main Nav Bar */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3.5 flex items-center justify-between gap-4">
          {/* Emblem & Name */}
          <div className="min-h-[44px] flex items-center min-w-0 flex-1 xl:flex-none">
            {stage !== "centered" ? (
              <motion.a
                href="/"
                layoutId="header-logo-brand"
                transition={{
                  duration: 1.2,
                  ease: [0.16, 1, 0.3, 1],
                }}
                style={{ willChange: "transform" }}
                className="flex items-center gap-2 sm:gap-3 group min-w-0"
              >
                <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-white p-1 flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform border border-amber-400/40 shrink-0">
                  <img
                    src="/images/logo.png"
                    alt={t("Mahavir Mandir Logo", "महावीर मन्दिर प्रतीक चिह्न")}
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="flex flex-col min-w-0">
                  <h1 className="font-serif-title text-[15px] sm:text-xl font-bold tracking-tight text-[#2a1e17] group-hover:text-[#8b1e0f] transition-colors leading-snug whitespace-nowrap truncate">
                    {t("Mahavir Mandir, Patna", "महावीर मन्दिर, पटना")}
                  </h1>
                  <p className="text-[11px] sm:text-xs text-[#8b1e0f] font-semibold tracking-wide whitespace-nowrap truncate">
                    {t("Shri Mahavir Sthan Nyas Samiti", "श्री महावीर स्थान न्यास समिति")}
                  </p>
                </div>
              </motion.a>
            ) : (
              <div className="w-48 h-11" />
            )}
          </div>

          {/* Navigation Links with Equal & Consistent Spacing */}
          <motion.nav
            variants={navContainerVariants}
            initial="hidden"
            animate={stage === "centered" ? "hidden" : "visible"}
            className={`hidden xl:flex items-center gap-5 2xl:gap-7 font-bold text-[#2a1e17] ${
              lang === "hi" ? "text-sm" : "text-[11px] 2xl:text-xs uppercase tracking-wide"
            }`}
          >
            {navLinks.map((l) => (
              <motion.a key={l.href} variants={navItemVariants} href={l.href} className="whitespace-nowrap hover:text-[#8b1e0f] transition-colors py-1">
                {l.label}
              </motion.a>
            ))}
          </motion.nav>

          {/* Right side: language switch + mobile menu */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={stage === "centered" ? { opacity: 0 } : { opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex items-center gap-1 sm:gap-2 shrink-0"
          >
            <LanguageToggle />
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={t("Menu", "मेन्यू")}
              className="xl:hidden p-2 rounded-lg text-[#2a1e17] hover:bg-amber-100/60"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6 text-[#2a1e17]" />}
            </button>
          </motion.div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="xl:hidden bg-[#faf7f2] border-b border-amber-900/10 px-6 py-4 space-y-3 font-semibold text-sm text-[#2a1e17] shadow-lg">
            {navLinks.map((l) => (
              <a key={l.href} href={l.href} onClick={() => setMobileMenuOpen(false)} className="block py-1.5 hover:text-[#8b1e0f]">
                {l.label}
              </a>
            ))}

            <div className="pt-2 border-t border-amber-900/10 space-y-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenLive();
                }}
                className="w-full py-2.5 rounded-lg bg-[#8b1e0f] text-white font-bold text-xs"
              >
                {t("Watch Live Darshan Stream", "लाइव दर्शन देखें")}
              </button>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenDonate();
                }}
                className="w-full py-2.5 rounded-lg bg-amber-500 text-gray-950 font-bold text-xs"
              >
                {t("Online Donation / Offering", "ऑनलाइन दान / चढ़ावा")}
              </button>
            </div>
          </div>
        )}
      </header>
    </>
  );
}




