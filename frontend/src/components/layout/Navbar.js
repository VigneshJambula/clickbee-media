import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { NAV } from "@/data/copy";
import { useUI } from "@/context/UIContext";
import { Logo } from "@/components/layout/Logo";
import { Magnetic } from "@/components/ui-cb/Magnetic";
import { EASE } from "@/components/motion/Reveal";

const slug = (s) => s.toLowerCase().replace(/\s+/g, "-");

const MobileMenu = ({ onClose, onBook }) => (
  <motion.div
    data-testid="mobile-menu"
    className="fixed inset-0 z-[70] flex flex-col bg-[#050505] px-6 pb-10 pt-6"
    initial={{ clipPath: "inset(0 0 100% 0)" }}
    animate={{ clipPath: "inset(0 0 0% 0)" }}
    exit={{ clipPath: "inset(0 0 100% 0)" }}
    transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
  >
    <div className="flex items-center justify-between">
      <Logo className="w-36" testId="mobile-menu-logo" />
      <button data-testid="mobile-menu-close" aria-label="Close menu" onClick={onClose} className="grid h-12 w-12 place-items-center rounded-full border border-white/15">
        <X size={20} />
      </button>
    </div>
    <div className="pointer-events-none absolute left-1/2 top-1/3 h-72 w-72 -translate-x-1/2 rounded-full bg-[#FFB800]/10 blur-3xl" />
    <nav className="relative mt-16 flex flex-col gap-2">
      {NAV.map((n, i) => (
        <motion.div key={n.to} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 + i * 0.07, duration: 0.6, ease: EASE }}>
          <NavLink to={n.to} end onClick={onClose} data-testid={`mobile-nav-${slug(n.label)}`}
            className={({ isActive }) => `flex items-baseline gap-4 py-2 font-[Sora] text-5xl font-bold tracking-tight ${isActive ? "text-[#FFB800]" : "text-white"}`}>
            <span className="label-mono text-[#8C8C8C]">0{i + 1}</span>{n.label}
          </NavLink>
        </motion.div>
      ))}
    </nav>
    <button data-testid="mobile-menu-book-btn" onClick={() => { onClose(); onBook(); }} className="btn-gold relative mt-auto justify-center">
      Book My Free Call <ArrowUpRight size={18} />
    </button>
  </motion.div>
);

export const Navbar = () => {
  const { openBooking } = useUI();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header data-testid="global-navbar" className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
        <div className={`mx-auto flex max-w-7xl items-center justify-between rounded-full border px-4 transition-[padding,background-color,border-color] duration-500 sm:px-6 ${scrolled ? "border-white/10 bg-[#0A0A0A]/75 py-2 backdrop-blur-2xl" : "border-transparent bg-transparent py-3"}`}>
          <Link to="/" data-testid="nav-logo-link" aria-label="ClickBee Media home">
            <Logo className={`transition-[width] duration-500 ${scrolled ? "w-28 sm:w-32" : "w-32 sm:w-40"}`} testId="nav-logo" />
          </Link>
          <nav className="hidden items-center gap-9 md:flex" aria-label="Primary">
            {NAV.map((n) => (
              <NavLink key={n.to} to={n.to} end data-testid={`nav-${slug(n.label)}`}
                className={({ isActive }) => `nav-link text-sm font-medium ${isActive ? "active text-white" : "text-[#A3A3A3] hover:text-white"}`}>
                {n.label}
              </NavLink>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <Magnetic className="hidden sm:inline-block">
              <button data-testid="nav-book-call-btn" onClick={() => openBooking("navbar")} className="btn-gold !px-5 !py-2.5 text-sm">
                Book My Free Call
              </button>
            </Magnetic>
            <button data-testid="mobile-menu-open" aria-label="Open menu" onClick={() => setOpen(true)} className="grid h-11 w-11 place-items-center rounded-full border border-white/15 md:hidden">
              <Menu size={18} />
            </button>
          </div>
        </div>
      </header>
      <AnimatePresence>{open && <MobileMenu onClose={() => setOpen(false)} onBook={() => openBooking("mobile-menu")} />}</AnimatePresence>
    </>
  );
};
