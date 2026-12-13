import { toast } from "sonner";
import { MessageCircle } from "lucide-react";
import { WHATSAPP_LINK } from "@/data/copy";
import { trackEvent } from "@/lib/analytics";

const isPlaceholder = WHATSAPP_LINK.startsWith("[");

export const WhatsAppLink = ({ children, className = "", testId }) => (
  <a
    href={isPlaceholder ? "#" : WHATSAPP_LINK}
    target={isPlaceholder ? undefined : "_blank"}
    rel="noopener noreferrer"
    data-testid={testId}
    className={className}
    onClick={(e) => {
      trackEvent("whatsapp_click", { source: testId });
      if (isPlaceholder) {
        e.preventDefault();
        toast("WhatsApp link not set yet", { description: "Replace [WHATSAPP_LINK] in src/data/copy.js before launch." });
      }
    }}
  >
    {children}
  </a>
);

export const WhatsAppPill = () => (
  <WhatsAppLink
    testId="global-whatsapp-pill"
    className="group fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 rounded-full border border-[#FFB800]/35 bg-[#0A0A0A]/85 py-2.5 pl-2.5 pr-4 text-sm text-white shadow-[0_10px_40px_-10px_rgba(0,0,0,0.8)] backdrop-blur-xl transition-[border-color] duration-300 hover:border-[#FFB800]"
  >
    <span className="relative grid h-8 w-8 place-items-center rounded-full bg-[#FFB800] text-[#050505]">
      <span className="absolute inset-0 animate-ping rounded-full bg-[#FFB800]/40 motion-reduce:hidden" />
      <MessageCircle size={16} className="relative" />
    </span>
    <span className="hidden font-medium sm:inline">Chat on WhatsApp</span>
  </WhatsAppLink>
);
