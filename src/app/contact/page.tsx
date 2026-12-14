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

import {
  MapPin,
  Clock,
  Globe,
  Mail,
  Phone,
  Train,
  Plane,
  Bus,
  Car,
  ExternalLink,
  Facebook,
  Instagram,
  Youtube,
  Twitter,
} from "lucide-react";

export default function ContactPage() {
  const [isDonateOpen, setIsDonateOpen] = useState(false);
  const [isLiveOpen, setIsLiveOpen] = useState(false);
  const [isDisclaimerOpen, setIsDisclaimerOpen] = useState(false);
  const { t } = useLang();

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

      {/* Page Hero Header */}
      <section className="bg-gradient-to-br from-[#5c1208] via-[#75190b] to-[#3d0903] text-white py-12 sm:py-16 px-4 border-b-4 border-[#d4af37]">
        <div className="max-w-5xl mx-auto text-center space-y-3">
          <span className="text-xs font-bold text-amber-300 uppercase tracking-widest block">
            {t("Shri Mahavir Sthan Nyas Samiti, Patna", "श्री महावीर स्थान न्यास समिति, पटना")}
          </span>
          <h1 className="font-serif-title text-3xl sm:text-5xl font-extrabold text-white">
            {t("Connect With Us", "हमसे जुड़ें")}
          </h1>
          <p className="text-sm sm:text-base text-amber-100/90 max-w-2xl mx-auto font-normal">
            {t(
              "Official Contact Information, Office Timings, Transportation Routes, and Parking Guidance for Mahavir Mandir Patna.",
              "महावीर मन्दिर पटना की आधिकारिक सम्पर्क जानकारी, कार्यालय समय, पहुँचने के मार्ग और पार्किंग की जानकारी।"
            )}
          </p>
        </div>
      </section>

      {/* Main Content Grid */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-12">
        {/* Top 3 Info Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1: Office Address */}
          <div className="bg-white rounded-2xl p-6 border border-amber-900/15 shadow-sm space-y-3">
            <div className="w-10 h-10 rounded-xl bg-amber-100 text-[#8b1e0f] flex items-center justify-center border border-amber-300">
              <MapPin className="w-5 h-5 text-[#8b1e0f]" />
            </div>
            <div>
              <h3 className="font-serif-title font-bold text-lg text-[#2a1e17]">
                {t("Office Address", "कार्यालय का पता")}
              </h3>
              <p className="text-xs text-[#8b1e0f] font-semibold">
                {t("Shri Mahavir Sthan Nyas Samiti", "श्री महावीर स्थान न्यास समिति")}
              </p>
            </div>
            <p className="text-xs text-[#2a1e17]/80 leading-relaxed font-medium">
              {t("Near Patna Junction Railway Station, Patna", "पटना जंक्शन रेलवे स्टेशन के पास, पटना")}<br />
              {t("Bihar - 800001", "बिहार - 800001")}
            </p>
          </div>

          {/* Card 2: Operating Hours */}
          <div className="bg-white rounded-2xl p-6 border border-amber-900/15 shadow-sm space-y-3">
            <div className="w-10 h-10 rounded-xl bg-amber-100 text-[#8b1e0f] flex items-center justify-center border border-amber-300">
              <Clock className="w-5 h-5 text-[#8b1e0f]" />
            </div>
            <div>
              <h3 className="font-serif-title font-bold text-lg text-[#2a1e17]">
                {t("Operating Hours", "खुलने का समय")}
              </h3>
              <p className="text-xs text-[#8b1e0f] font-semibold">
                {t("Temple & Office Schedule", "मन्दिर एवं कार्यालय समय")}
              </p>
            </div>
            <div className="text-xs text-[#2a1e17]/80 leading-relaxed space-y-1 font-medium">
              <p>
                <strong className="text-[#2a1e17]">{t("Office Timing:", "कार्यालय समय:")}</strong> {t("10 AM to 8 PM (All Days)", "प्रातः 10 बजे से रात्रि 8 बजे तक (सभी दिन)")}
              </p>
              <p>
                <strong className="text-[#2a1e17]">{t("Temple Timings:", "मन्दिर समय:")}</strong> {t("5 AM to 10:30 PM", "प्रातः 5 बजे से रात्रि 10:30 बजे तक")}
              </p>
              <p className="text-[11px] text-[#8b1e0f] font-semibold">
                {t("(Monday & Tuesday: 5 AM to 11:30 PM)", "(सोमवार एवं मंगलवार: प्रातः 5 बजे से रात्रि 11:30 बजे तक)")}
              </p>
            </div>
          </div>

          {/* Card 3: Direct Contact Details */}
          <div className="bg-white rounded-2xl p-6 border border-amber-900/15 shadow-sm space-y-3">
            <div className="w-10 h-10 rounded-xl bg-amber-100 text-[#8b1e0f] flex items-center justify-center border border-amber-300">
              <Phone className="w-5 h-5 text-[#8b1e0f]" />
            </div>
            <div>
              <h3 className="font-serif-title font-bold text-lg text-[#2a1e17]">
                {t("Direct Contact", "सीधा सम्पर्क")}
              </h3>
              <p className="text-xs text-[#8b1e0f] font-semibold">
                {t("Helpline & Mail", "हेल्पलाइन एवं ईमेल")}
              </p>
            </div>
            <ul className="text-xs text-[#2a1e17]/90 space-y-2 font-medium">
              <li className="flex items-center gap-2">
                <Globe className="w-4 h-4 text-amber-600 shrink-0" />
                <span>{t("Official Website:", "आधिकारिक वेबसाइट:")} </span>
                <a
                  href="https://mahavirmandirpatna.org"
                  target="_blank"
                  rel="noreferrer"
                  className="text-[#8b1e0f] font-bold hover:underline"
                >
                  mahavirmandirpatna.org
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-amber-600 shrink-0" />
                <span>{t("Email:", "ईमेल:")} </span>
                <a
                  href="mailto:mahavirmandir@gmail.com"
                  className="text-[#8b1e0f] font-bold hover:underline"
                >
                  mahavirmandir@gmail.com
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-amber-600 shrink-0" />
                <span>{t("Helpline:", "हेल्पलाइन:")} </span>
                <a
                  href="tel:06122223789"
                  className="text-[#8b1e0f] font-bold hover:underline font-mono"
                >
                  0612-2223789
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Section: How to Reach the Temple */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-amber-900/15 shadow-sm space-y-6">
          <div className="border-b border-amber-900/10 pb-4">
            <h2 className="font-serif-title text-2xl sm:text-3xl font-bold text-[#2a1e17]">
              {t("How to Reach the Temple", "मन्दिर कैसे पहुँचें")}
            </h2>
            <p className="text-xs sm:text-sm text-[#2a1e17]/80 mt-1 font-medium">
              {t(
                "Mahavir Mandir is located directly near Patna Junction Railway Station in the heart of Patna city, making it easily accessible via all modes of transport.",
                "महावीर मन्दिर पटना शहर के बीचों-बीच पटना जंक्शन रेलवे स्टेशन के ठीक पास स्थित है, इसलिए यहाँ सभी साधनों से आसानी से पहुँचा जा सकता है।"
              )}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* By Train */}
            <div className="p-5 rounded-2xl bg-[#faf7f2] border border-amber-900/10 space-y-2">
              <div className="flex items-center gap-2.5">
                <Train className="w-5 h-5 text-[#8b1e0f]" />
                <h3 className="font-serif-title font-bold text-base text-[#2a1e17]">
                  {t("By Train", "रेल द्वारा")}
                </h3>
              </div>
              <p className="text-xs text-[#2a1e17]/85 leading-relaxed font-medium">
                {t(
                  "Patna Junction (PNBE), situated right outside the main North exit — approximately 200m or under a 2-minute walk directly to the temple complex.",
                  "पटना जंक्शन (PNBE) के मुख्य उत्तरी निकास के ठीक बाहर — मन्दिर परिसर लगभग 200 मीटर, यानी 2 मिनट से कम की पैदल दूरी पर है।"
                )}
              </p>
            </div>

            {/* By Air */}
            <div className="p-5 rounded-2xl bg-[#faf7f2] border border-amber-900/10 space-y-2">
              <div className="flex items-center gap-2.5">
                <Plane className="w-5 h-5 text-[#8b1e0f]" />
                <h3 className="font-serif-title font-bold text-base text-[#2a1e17]">
                  {t("By Air", "हवाई मार्ग द्वारा")}
                </h3>
              </div>
              <p className="text-xs text-[#2a1e17]/85 leading-relaxed font-medium">
                {t(
                  "Jay Prakash Narayan International Airport (PAT) is approximately 6km away, reachable in 15–20 minutes by taxi, auto-rickshaw, or rideshare app.",
                  "जयप्रकाश नारायण अन्तरराष्ट्रीय हवाई अड्डा (PAT) लगभग 6 किमी दूर है; टैक्सी, ऑटो-रिक्शा या कैब से 15–20 मिनट में पहुँचा जा सकता है।"
                )}
              </p>
            </div>

            {/* By Bus */}
            <div className="p-5 rounded-2xl bg-[#faf7f2] border border-amber-900/10 space-y-2">
              <div className="flex items-center gap-2.5">
                <Bus className="w-5 h-5 text-[#8b1e0f]" />
                <h3 className="font-serif-title font-bold text-base text-[#2a1e17]">
                  {t("By Bus", "बस द्वारा")}
                </h3>
              </div>
              <p className="text-xs text-[#2a1e17]/85 leading-relaxed font-medium">
                {t(
                  "Gandhi Maidan Bus Stand / Mithapur Terminal, located ~2-3km away, taking 10-15 minutes by city bus, auto, or e-rickshaw.",
                  "गांधी मैदान बस स्टैंड / मीठापुर टर्मिनल लगभग 2-3 किमी दूर है; सिटी बस, ऑटो या ई-रिक्शा से 10-15 मिनट लगते हैं।"
                )}
              </p>
            </div>

            {/* By Road */}
            <div className="p-5 rounded-2xl bg-[#faf7f2] border border-amber-900/10 space-y-2">
              <div className="flex items-center gap-2.5">
                <Car className="w-5 h-5 text-[#8b1e0f]" />
                <h3 className="font-serif-title font-bold text-base text-[#2a1e17]">
                  {t("By Road", "सड़क मार्ग द्वारा")}
                </h3>
              </div>
              <p className="text-xs text-[#2a1e17]/85 leading-relaxed font-medium">
                {t(
                  "Accessible via Fraser Road Area at the Patna Junction intersection. Rideshares or nearby designated parking structures are recommended due to heavy junction traffic.",
                  "पटना जंक्शन चौराहे पर फ़्रेज़र रोड क्षेत्र से पहुँचा जा सकता है। जंक्शन पर भारी यातायात के कारण कैब या पास की निर्धारित पार्किंग का उपयोग करें।"
                )}
              </p>
            </div>
          </div>

          {/* Google Maps Button */}
          <div className="pt-2 text-center">
            <a
              href="https://www.google.com/maps/place/Mahavir+Mandir+Patna/@25.604262,85.136586,12z/data=!4m6!3m5!1s0x39ed585fff5af727:0xe553ec95b9179b2f!8m2!3d25.6042623!4d85.1365863!16s%2Fm%2F04lft23"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#8b1e0f] hover:bg-[#73180c] text-white font-bold text-xs uppercase tracking-wider shadow-md transition-colors"
            >
              <span>{t("View Temple Location on Google Maps", "गूगल मैप्स पर मन्दिर का स्थान देखें")}</span>
              <ExternalLink className="w-4 h-4 text-amber-300" />
            </a>
          </div>
        </div>

        {/* Section: Parking Facilities */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-amber-900/15 shadow-sm space-y-4">
          <div className="flex items-center gap-3 border-b border-amber-900/10 pb-3">
            <Car className="w-6 h-6 text-[#8b1e0f]" />
            <h2 className="font-serif-title text-2xl font-bold text-[#2a1e17]">
              {t("Parking Facilities", "पार्किंग सुविधाएँ")}
            </h2>
          </div>
          <ul className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs font-semibold text-[#2a1e17]">
            <li className="p-4 bg-[#faf7f2] rounded-xl border border-amber-900/10 flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-[#8b1e0f] shrink-0 mt-0.5" />
              <span>{t("Patna Junction Station Parking (directly across from the temple)", "पटना जंक्शन स्टेशन पार्किंग (मन्दिर के ठीक सामने)")}</span>
            </li>
            <li className="p-4 bg-[#faf7f2] rounded-xl border border-amber-900/10 flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-[#8b1e0f] shrink-0 mt-0.5" />
              <span>{t("PMC Multilevel Parking (near Budh Smriti Park/Fraser Road)", "नगर निगम बहुमंज़िला पार्किंग (बुद्ध स्मृति पार्क/फ़्रेज़र रोड के पास)")}</span>
            </li>
            <li className="p-4 bg-[#faf7f2] rounded-xl border border-amber-900/10 flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-[#8b1e0f] shrink-0 mt-0.5" />
              <span>{t("Maharaja Kameshwar Complex Parking (opposite Budh Smriti Park)", "महाराजा कामेश्वर कॉम्प्लेक्स पार्किंग (बुद्ध स्मृति पार्क के सामने)")}</span>
            </li>
          </ul>
        </div>

        {/* Section: Follow Our Official Handles */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-amber-900/15 shadow-sm space-y-6">
          <div className="border-b border-amber-900/10 pb-3">
            <h2 className="font-serif-title text-2xl font-bold text-[#2a1e17]">
              {t("Follow Our Official Handles", "हमारे आधिकारिक सोशल मीडिया से जुड़ें")}
            </h2>
            <p className="text-xs text-[#2a1e17]/80 mt-1 font-medium">
              {t(
                "Stay connected with verified daily darshan feeds, festival schedules, and official releases.",
                "दैनिक दर्शन, त्योहारों के कार्यक्रम और आधिकारिक सूचनाओं के लिए जुड़े रहें।"
              )}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs font-bold">
            <a
              href="https://facebook.com/PatnaMahavirMandir"
              target="_blank"
              rel="noreferrer"
              className="p-4 rounded-xl bg-[#faf7f2] hover:bg-amber-100/60 border border-amber-900/15 text-[#2a1e17] flex items-center gap-3 transition-colors group"
            >
              <Facebook className="w-5 h-5 text-[#8b1e0f] group-hover:scale-110 transition-transform shrink-0" />
              <div>
                <span className="block text-[11px] text-[#8b1e0f]">{t("Facebook", "फ़ेसबुक")}</span>
                <span className="font-mono text-[11px] text-[#2a1e17]">facebook.com/PatnaMahavirMandir</span>
              </div>
            </a>

            <a
              href="https://instagram.com/mahavirmandirpatna"
              target="_blank"
              rel="noreferrer"
              className="p-4 rounded-xl bg-[#faf7f2] hover:bg-amber-100/60 border border-amber-900/15 text-[#2a1e17] flex items-center gap-3 transition-colors group"
            >
              <Instagram className="w-5 h-5 text-[#8b1e0f] group-hover:scale-110 transition-transform shrink-0" />
              <div>
                <span className="block text-[11px] text-[#8b1e0f]">{t("Instagram", "इंस्टाग्राम")}</span>
                <span className="font-mono text-[11px] text-[#2a1e17]">instagram.com/mahavirmandirpatna</span>
              </div>
            </a>

            <a
              href="https://youtube.com/@mahavirmandirpatna"
              target="_blank"
              rel="noreferrer"
              className="p-4 rounded-xl bg-[#faf7f2] hover:bg-amber-900/15 text-[#2a1e17] flex items-center gap-3 transition-colors group"
            >
              <Youtube className="w-5 h-5 text-[#8b1e0f] group-hover:scale-110 transition-transform shrink-0" />
              <div>
                <span className="block text-[11px] text-[#8b1e0f]">{t("YouTube", "यूट्यूब")}</span>
                <span className="font-mono text-[11px] text-[#2a1e17]">youtube.com/@mahavirmandirpatna</span>
              </div>
            </a>

            <a
              href="https://x.com/mahavirsthan"
              target="_blank"
              rel="noreferrer"
              className="p-4 rounded-xl bg-[#faf7f2] hover:bg-amber-100/60 border border-amber-900/15 text-[#2a1e17] flex items-center gap-3 transition-colors group"
            >
              <Twitter className="w-5 h-5 text-[#8b1e0f] group-hover:scale-110 transition-transform shrink-0" />
              <div>
                <span className="block text-[11px] text-[#8b1e0f]">{t("Twitter / X", "ट्विटर / X")}</span>
                <span className="font-mono text-[11px] text-[#2a1e17]">x.com/mahavirsthan</span>
              </div>
            </a>
          </div>
        </div>
      </div>

      {/* Clean 3-Column Footer */}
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
