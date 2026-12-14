"use client";

import { useLang } from "@/lib/i18n";

import Link from "next/link";
import { MapPin, ShieldCheck, ExternalLink } from "lucide-react";

/* ─── DATA ─────────────────────────────────────────────────────────────────── */

const usefulLinks1 = [
  { label: "Mahavir Mandir Publications", labelHi: "महावीर मन्दिर प्रकाशन", href: "https://mahavirmandirpatna.org/mahavir-mandir-prakashan.html", external: true },
  { label: "Dharmayana Monthly Magazine", labelHi: "धर्मायण मासिक पत्रिका", href: "https://mahavirmandirpatna.org/dharmayan",                     external: true },
  { label: "Vedic Rituals", labelHi: "वैदिक अनुष्ठान", href: "https://mahavirmandirpatna.org/service-details.php",            external: true },
  { label: "Divine Vision", labelHi: "दिव्य दर्शन", href: "https://www.mahavirmandirpatna.org/Live-Darshan.php",           external: true },
  { label: "Worship", labelHi: "पूजा-अर्चना", href: "https://mahavirmandirpatna.org/service-details.php",            external: true },
  { label: "Ramavat Sangat", labelHi: "रामावत संगत", href: "https://mahavirmandirpatna.org/Ramavat-sangat.php",             external: true },
  { label: "Ram Kitchen", labelHi: "राम रसोई", href: "https://ramrasoi.org/",                                         external: true },
];

const usefulLinks2 = [
  { label: "Poor Narayan Bhoj", labelHi: "दरिद्रनारायण भोज", href: "https://www.facebook.com/groups/366854525245957",               external: true },
  { label: "Shravan Kumar Award", labelHi: "श्रवण कुमार पुरस्कार", href: "https://mahavirmandirpatna.org/shravan-kumar-award.html",        external: true },
  { label: "Secretary's Message", labelHi: "सचिव का सन्देश", href: "/secretary-message", external: false },
  { label: "Current Recruitment", labelHi: "वर्तमान भर्तियाँ", href: "https://mahavirmandirpatna.org/recruitments.php",                external: true },
  { label: "Tender", labelHi: "निविदा", href: "https://mahavirmandirpatna.org/tenders.php",                     external: true },
  { label: "Devotee Feedback", labelHi: "भक्तों की प्रतिक्रिया", href: "https://mahavirmandirpatna.org/#",                               external: true },
];

const healthLinks = [
  { label: "Mahavir Cancer Institute", labelHi: "महावीर कैंसर संस्थान", href: "https://mahavirmandirpatna.org/mahavir-cancer-sansthan/", external: true },
  { label: "Mahavir Health Institute", labelHi: "महावीर आरोग्य संस्थान", href: "https://mahavirarogyasansthan.com/",                      external: true },
  { label: "Mahavir Vatsalya Hospital", labelHi: "महावीर वात्सल्य अस्पताल", href: "http://www.mahavirvaatsalya.com/",                        external: true },
  { label: "Mahavir Netralaya", labelHi: "महावीर नेत्रालय", href: "https://mahavirarogyasansthan.com/eye/",                   external: true },
  { label: "Mahavir Heart Hospital", labelHi: "महावीर हृदय अस्पताल", href: "https://mahavirarogyasansthan.com/",                      external: true },
  { label: "Mahavir Senior Citizen Hospital", labelHi: "महावीर वरिष्ठ नागरिक अस्पताल", href: "https://mahavirseniorcitizens.com/",                      external: true },
];

// Links to pages within THIS website
const internalLinks = [
  { label: "About Us", labelHi: "हमारे बारे में", href: "/#about",            external: false },
  { label: "Rituals & Offerings", labelHi: "पूजा एवं चढ़ावा", href: "/rituals",           external: false },
  { label: "Online Services", labelHi: "ऑनलाइन सेवाएँ", href: "/#online-services",  external: false },
  { label: "Philanthropy Work", labelHi: "जनकल्याणकारी कार्य", href: "/#philanthropy", external: false },
  { label: "Health Institutes", labelHi: "स्वास्थ्य संस्थान", href: "/#health-institutes",external: false },
  { label: "Trust Committee", labelHi: "न्यास समिति", href: "/#trust-committee",  external: false },
  { label: "Notice Board", labelHi: "सूचना पट्ट", href: "/#notice-board",     external: false },
  { label: "Contact Us", labelHi: "संपर्क करें", href: "/contact",           external: false },
];

/* ─── LINK COLUMN ───────────────────────────────────────────────────────────── */

function LinkColumn({
  title,
  links,
}: {
  title: string;
  links: { label: string; labelHi: string; href: string; external: boolean }[];
}) {
  const { t } = useLang();
  return (
    <div className="space-y-3">
      <h3 className="font-serif-title text-sm font-bold text-white border-b border-amber-900/40 pb-2 uppercase tracking-wider">
        {title}
      </h3>
      <ul className="space-y-2">
        {links.map((l) => (
          <li key={l.label}>
            {l.external ? (
              <a
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1 text-[12px] text-amber-100/70 hover:text-amber-300 transition-colors leading-snug"
              >
                {t(l.label, l.labelHi)}
                <ExternalLink className="w-2.5 h-2.5 opacity-0 group-hover:opacity-60 transition-opacity shrink-0" />
              </a>
            ) : (
              <Link
                href={l.href}
                className="text-[12px] text-amber-100/70 hover:text-amber-300 transition-colors leading-snug block"
              >
                {t(l.label, l.labelHi)}
              </Link>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ─── FOOTER ────────────────────────────────────────────────────────────────── */

export default function Footer() {
  const { t } = useLang();
  return (
    <footer id="contact" className="bg-[#2a1e17] text-amber-100/90 pt-14 pb-10 border-t-4 border-[#8b1e0f]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">

        {/* Top: Brand + tagline */}
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-6 pb-8 border-b border-amber-900/30">
          <div className="space-y-2">
            <h2 className="font-serif-title text-xl font-extrabold text-amber-300">
              {t("Mahavir Mandir, Patna", "महावीर मन्दिर, पटना")}
            </h2>
            <p className="text-xs text-amber-100/60 font-semibold tracking-wide">
              {t("Shri Mahavir Sthan Nyas Samiti", "श्री महावीर स्थान न्यास समिति")}
            </p>
            <p className="text-xs text-amber-100/70 leading-relaxed max-w-xs">
              {t(
                "One of the oldest and holiest Hanuman temples in North India. Dedicated to spiritual service, medical relief, and public welfare.",
                "उत्तर भारत के सबसे प्राचीन और पवित्र हनुमान मन्दिरों में से एक। आध्यात्मिक सेवा, चिकित्सा सहायता और लोक कल्याण को समर्पित।"
              )}
            </p>
          </div>
          <ul className="space-y-2 text-xs text-amber-100/70 shrink-0">
            <li className="flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span>{t("Near Railway Station, Patna, Bihar, India", "रेलवे स्टेशन के पास, पटना, बिहार, भारत")}</span>
            </li>
            <li className="flex items-center gap-2">
              <ShieldCheck className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span>{t("Registered Trust under Bihar Religious Trust Board", "बिहार राज्य धार्मिक न्यास पर्षद के अन्तर्गत पंजीकृत न्यास")}</span>
            </li>
          </ul>
        </div>

        {/* 4-Column Link Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10">
          <LinkColumn title={t("Useful Links", "उपयोगी लिंक")} links={usefulLinks1} />
          <LinkColumn title={t("Useful Links", "उपयोगी लिंक")} links={usefulLinks2} />
          <LinkColumn title={t("Health Institute", "स्वास्थ्य संस्थान")} links={healthLinks} />
          <LinkColumn title={t("Our Website", "हमारी वेबसाइट")} links={internalLinks} />
        </div>

        {/* Bottom copyright + policies */}
        <div className="pt-8 border-t border-amber-900/30 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-amber-200/60 font-medium text-center sm:text-left">
            {t("© Shri Mahavir Sthan Nyas Samiti, Mahavir Mandir, Patna, Bihar.", "© श्री महावीर स्थान न्यास समिति, महावीर मन्दिर, पटना, बिहार।")}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 text-[11px] text-amber-200/50">
            <Link href="/terms" className="hover:text-amber-300 hover:underline transition-colors">{t("Terms & Conditions", "नियम एवं शर्तें")}</Link>
            <span>•</span>
            <a href="#" className="hover:text-amber-300 hover:underline transition-colors">{t("Privacy Policy", "गोपनीयता नीति")}</a>
            <span>•</span>
            <a href="#" className="hover:text-amber-300 hover:underline transition-colors">{t("Shipping & Refunds", "शिपिंग एवं धनवापसी")}</a>
            <span>•</span>
            <Link href="/contact" className="hover:text-amber-300 hover:underline transition-colors">{t("Contact Us", "संपर्क करें")}</Link>
          </div>
        </div>

      </div>
    </footer>
  );
}
