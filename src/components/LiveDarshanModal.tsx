"use client";

import { useLang } from "@/lib/i18n";

import { useState } from "react";
import { X, MessageSquare } from "lucide-react";

interface LiveDarshanModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function LiveDarshanModal({ isOpen, onClose }: LiveDarshanModalProps) {
  const [selectedCam, setSelectedCam] = useState("garbhagriha");
  const [isMuted, setIsMuted] = useState(false);
  const { t } = useLang();
  const [messages, setMessages] = useState([
    { name: "Ramesh Sharma (Patna)", nameHi: "रमेश शर्मा (पटना)", text: "Jai Bajrangbali! Blessed morning darshan.", textHi: "जय बजरंगबली! प्रातः दर्शन से धन्य हुए।" },
    { name: "Pooja Verma (Delhi)", nameHi: "पूजा वर्मा (दिल्ली)", text: "Jai Shree Ram! Pranam from Delhi.", textHi: "जय श्री राम! दिल्ली से प्रणाम।" },
    { name: "Amit Kumar (Mumbai)", nameHi: "अमित कुमार (मुम्बई)", text: "Sankat Mochan Haro Sabke Dukh.", textHi: "संकटमोचन हरो सबके दुःख।" },
  ]);
  const [newMessage, setNewMessage] = useState("");

  if (!isOpen) return null;

  const cameras = [
    { id: "garbhagriha", label: t("Twin Hanuman Sanctum (मुख्य गर्भगृह)", "युगल हनुमान — मुख्य गर्भगृह") },
    { id: "ramdarbar", label: t("Ram Darbar & Sita Temple (राम दरबार)", "राम दरबार एवं सीता मन्दिर") },
    { id: "aarti", label: t("Main Courtyard & Aarti Platform", "मुख्य प्रांगण एवं आरती मंच") },
  ];

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim()) return;
    setMessages([...messages, { name: "Devotee (You)", nameHi: "भक्त (आप)", text: newMessage, textHi: newMessage }]);
    setNewMessage("");
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-in fade-in duration-200">
      <div className="bg-slate-950 text-white rounded-3xl max-w-4xl w-full p-4 sm:p-6 shadow-2xl border border-amber-500/30 relative overflow-hidden max-h-[95vh] overflow-y-auto">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-4">
          <div className="flex items-center gap-3">
            <span className="inline-flex rounded-full h-2.5 w-2.5 bg-red-500 shrink-0"></span>
            <div>
              <h3 className="font-serif text-lg sm:text-xl font-bold text-amber-200">
                {t("24x7 HD Live Darshan • Mahavir Mandir Patna", "24x7 एचडी लाइव दर्शन • महावीर मन्दिर पटना")}
              </h3>
              <p className="text-xs text-white/70">
                {t("Live Garbhagriha Feed • Morning Aarti & Evening Sandhya Aarti Stream", "गर्भगृह का सीधा प्रसारण • मंगला आरती एवं सन्ध्या आरती")}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            aria-label={t("Close", "बन्द करें")}
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-red-600 text-white flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Camera Selector Tabs */}
        <div className="flex flex-wrap gap-2 mb-4">
          {cameras.map((cam) => (
            <button
              key={cam.id}
              onClick={() => setSelectedCam(cam.id)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all ${
                selectedCam === cam.id
                  ? "bg-saffron-600 text-white shadow-md"
                  : "bg-white/10 text-white/80 hover:bg-white/20"
              }`}
            >
              {cam.label}
            </button>
          ))}
        </div>

        {/* Video Player & Live Chat Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          
          {/* Player Container */}
          <div className="lg:col-span-8 bg-black rounded-2xl relative overflow-hidden aspect-video border border-white/10 flex items-center justify-center shadow-2xl">
            <iframe
              src="https://www.youtube.com/embed/WV6IVzFiWK8?autoplay=1&rel=0&modestbranding=1"
              title={t("Mahavir Mandir Patna Live Darshan Stream", "महावीर मन्दिर पटना लाइव दर्शन")}
              className="w-full h-full border-0 rounded-2xl"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            ></iframe>
          </div>

          {/* Devotee Live Prayer Chat Box */}
          <div className="lg:col-span-4 bg-slate-900 rounded-2xl p-3 border border-white/10 flex flex-col justify-between h-[280px] lg:h-auto">
            <div>
              <div className="flex items-center justify-between border-b border-white/10 pb-2 mb-2 text-xs font-bold text-amber-300">
                <span className="flex items-center gap-1">
                  <MessageSquare className="w-3.5 h-3.5" /> {t("Devotee Prayer Wall", "भक्तों की प्रार्थनाएँ")}
                </span>
                <span className="text-[10px] text-white/60">{t("Live Updates", "लाइव")}</span>
              </div>

              <div className="space-y-2 overflow-y-auto max-h-[180px] lg:max-h-[220px] pr-1">
                {messages.map((msg, i) => (
                  <div key={i} className="bg-white/5 p-2 rounded-xl text-xs">
                    <span className="font-bold text-saffron-400 block text-[11px]">{t(msg.name, msg.nameHi)}</span>
                    <span className="text-white/90">{t(msg.text, msg.textHi)}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Chat Input */}
            <form onSubmit={handleSendMessage} className="mt-2 flex gap-1.5">
              <input
                type="text"
                placeholder={t("Write Jai Bajrangbali...", "जय बजरंगबली लिखें...")}
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                className="w-full bg-white/10 border border-white/20 rounded-xl px-3 py-1.5 text-xs text-white placeholder-white/50 focus:outline-none focus:ring-1 focus:ring-saffron-500"
              />
              <button
                type="submit"
                className="px-3 py-1.5 rounded-xl bg-saffron-600 hover:bg-saffron-500 text-white font-bold text-xs shrink-0"
              >
                {t("Send", "भेजें")}
              </button>
            </form>
          </div>

        </div>

      </div>
    </div>
  );
}
