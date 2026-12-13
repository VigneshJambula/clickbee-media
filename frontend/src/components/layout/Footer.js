import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { NAV } from "@/data/copy";
import { useUI } from "@/context/UIContext";
import { Logo } from "@/components/layout/Logo";
import { WhatsAppLink } from "@/components/layout/WhatsApp";

export const Footer = () => {
  const { openBooking } = useUI();
  const year = new Date().getFullYear();
  return (
    <footer data-testid="global-footer" className="relative overflow-hidden border-t border-white/[0.08] bg-[#050505] pt-20">
      <div className="mx-auto grid max-w-7xl gap-14 px-6 sm:px-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Logo className="w-56" testId="footer-logo" />
          <p className="mt-6 max-w-sm font-[Sora] text-2xl font-semibold leading-tight tracking-tight">
            We don't just post. <span className="text-[#FFB800]">We capture customers.</span>
          </p>
        </div>
        <nav className="lg:col-span-3" aria-label="Footer">
          <p className="label-mono mb-5 text-[#8C8C8C]">Navigate</p>
          <ul className="space-y-3">
            {NAV.map((n) => (
              <li key={n.to}>
                <Link to={n.to} data-testid={`footer-nav-${n.label.toLowerCase().replace(/\s+/g, "-")}`} className="nav-link text-[#A3A3A3] hover:text-white">{n.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="lg:col-span-4">
          <p className="label-mono mb-5 text-[#8C8C8C]">Talk to us</p>
          <div className="flex flex-col items-start gap-3">
            <button data-testid="footer-book-call-btn" onClick={() => openBooking("footer")} className="btn-gold">Book My Free Call <ArrowUpRight size={18} /></button>
            <WhatsAppLink testId="footer-whatsapp-btn" className="btn-ghost">Chat on WhatsApp</WhatsAppLink>
          </div>
        </div>
      </div>
      <div aria-hidden className="text-outline mt-20 select-none whitespace-nowrap text-center font-[Sora] text-[19vw] font-extrabold leading-[0.8] tracking-[-0.05em]">
        CLICK<span className="text-outline-gold">BEE</span>
      </div>
      <div className="mx-auto flex max-w-7xl flex-col gap-2 border-t border-white/[0.08] px-6 py-6 text-xs text-[#8C8C8C] sm:flex-row sm:justify-between sm:px-10">
        <span data-testid="footer-copyright">© {year} ClickBee Media</span>
        <span className="label-mono">Get found · Get clicked · Get chosen</span>
      </div>
    </footer>
  );
};
