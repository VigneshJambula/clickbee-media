import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Cookie } from "lucide-react";
import { getConsent, loadAnalytics, setConsent } from "@/lib/analytics";

export const CookieConsent = () => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const c = getConsent();
    if (c === "granted") loadAnalytics();
    if (!c) {
      const t = setTimeout(() => setShow(true), 1800);
      return () => clearTimeout(t);
    }
    return undefined;
  }, []);

  const choose = (v) => { setConsent(v); setShow(false); };

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          data-testid="global-cookie-consent"
          role="dialog"
          aria-label="Cookie preferences"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          className="fixed bottom-20 left-3 right-3 z-40 flex flex-col gap-3 rounded-2xl border border-white/10 bg-[#0A0A0A]/90 p-4 backdrop-blur-2xl sm:bottom-5 sm:left-5 sm:right-auto sm:max-w-md sm:flex-row sm:items-center"
        >
          <p className="flex items-start gap-3 text-[13px] leading-snug text-[#A3A3A3]">
            <Cookie size={16} className="mt-0.5 shrink-0 text-[#FFB800]" />
            We use cookies to see what's working on this site. Only if you say yes.
          </p>
          <div className="flex shrink-0 gap-2">
            <button data-testid="cookie-decline-btn" onClick={() => choose("denied")} className="rounded-full border border-white/15 px-4 py-2 text-xs text-white hover:border-white/40">Decline</button>
            <button data-testid="cookie-accept-btn" onClick={() => choose("granted")} className="rounded-full bg-[#FFB800] px-4 py-2 text-xs font-semibold text-[#050505] hover:bg-[#E6A500]">Accept</button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
