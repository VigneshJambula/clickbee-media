import { useEffect, useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll, useTransform } from "framer-motion";
import { Play } from "lucide-react";
import { SERVICES, META } from "@/data/copy";
import { usePageMeta } from "@/hooks/usePageMeta";
import { PageHeader } from "@/components/sections/PageHeader";
import { CTABand } from "@/components/sections/CTABand";
import { Corners, Eyebrow, Rec } from "@/components/ui-cb/Bits";
import { MaskLines, EASE } from "@/components/motion/Reveal";
import { scrollToId } from "@/components/layout/SmoothScroll";

const N = SERVICES.pillars.length;

const useWide = () => {
  const [wide, setWide] = useState(() => window.matchMedia("(min-width: 1024px)").matches);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const on = () => setWide(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return wide;
};

const StackCard = ({ p, i, progress, wide }) => {
  const start = Math.min(1, (i + 1) / N);
  const scale = useTransform(progress, [start, 1], [1, 1 - (N - 1 - i) * 0.04]);
  const dim = useTransform(progress, [start, Math.min(1, (i + 2) / N)], [0, i === N - 1 ? 0 : 0.6]);
  return (
    <>
      <div id={`pillar-${i}`} className="scroll-mt-32" />
      <div className="lg:sticky" style={{ top: 120 + i * 16 }}>
        <motion.article data-testid={`pillar-chapter-${i}`} style={wide ? { scale } : undefined}
          initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.8, ease: EASE }}
          className="panel spot group relative origin-top overflow-hidden rounded-3xl p-7 shadow-[0_-30px_60px_-30px_rgba(0,0,0,0.9)] sm:p-12">
          {wide && <motion.div aria-hidden style={{ opacity: dim }} className="pointer-events-none absolute inset-0 z-[3] bg-[#050505]" />}
          <span aria-hidden className="pointer-events-none absolute -right-4 -top-10 font-[Sora] text-[10rem] font-extrabold leading-none tracking-[-0.06em] text-white/[0.03] transition-colors duration-700 group-hover:text-[#FFB800]/[0.08]">0{i + 1}</span>
          <p className="label-mono text-[#FFB800]">Pillar 0{i + 1}</p>
          <h2 className="mt-4 text-3xl font-bold sm:text-5xl">{p.title}</h2>
          <p className="mt-6 max-w-2xl text-base text-[#A3A3A3] sm:text-lg">{p.pitch}</p>
          <p className="label-mono mt-10 text-[#8C8C8C]">Includes</p>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {p.includes.map((x) => (
              <li key={x} className="flex items-start gap-3 rounded-xl border border-white/[0.06] bg-[#0A0A0A] p-4 text-[15px] text-white transition-[border-color,transform] duration-500 hover:-translate-y-0.5 hover:border-[#FFB800]/50">
                <Play size={10} fill="#FFB800" strokeWidth={0} className="mt-2 shrink-0" />{x}
              </li>
            ))}
          </ul>
        </motion.article>
      </div>
    </>
  );
};

const Chapters = () => {
  const [active, setActive] = useState(0);
  const wide = useWide();
  const listRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 40%", "end end"] });
  useMotionValueEvent(scrollYProgress, "change", (v) => setActive(Math.min(N - 1, Math.max(0, Math.floor(v * N)))));

  return (
    <section data-testid="services-pillars-chapters" className="bg-[#050505] px-6 py-24 sm:px-10 sm:py-32">
      <div className="mx-auto max-w-7xl">
        <Eyebrow>Core funnel pillars</Eyebrow>
        <div className="mt-12 grid gap-12 lg:grid-cols-12">
          <nav aria-label="Pillars" className="hidden lg:col-span-4 lg:block">
            <ul className="sticky top-32 space-y-1">
              {SERVICES.pillars.map((p, i) => (
                <li key={p.title}>
                  <button data-testid={`pillar-index-${i}`} onClick={() => scrollToId(`pillar-${i}`)}
                    className={`flex w-full items-center gap-4 rounded-xl px-4 py-3 text-left transition-colors duration-300 ${active === i ? "bg-white/[0.04] text-white" : "text-[#8C8C8C] hover:text-white"}`}>
                    <span className={`label-mono ${active === i ? "text-[#FFB800]" : ""}`}>0{i + 1}</span>
                    <span className="font-[Sora] text-lg font-medium">{p.title}</span>
                    {active === i && <motion.span layoutId="pillar-dot" className="ml-auto text-[#FFB800]"><Play size={10} fill="currentColor" strokeWidth={0} /></motion.span>}
                  </button>
                </li>
              ))}
            </ul>
          </nav>
          <div ref={listRef} className="space-y-4 lg:col-span-8 lg:space-y-10">
            {SERVICES.pillars.map((p, i) => <StackCard key={p.title} p={p} i={i} progress={scrollYProgress} wide={wide} />)}
          </div>
        </div>
      </div>
    </section>
  );
};

const Explorer = () => {
  const [tab, setTab] = useState(0);
  const s = SERVICES.specialised[tab];
  const onKey = (e) => {
    const n = SERVICES.specialised.length;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") { e.preventDefault(); setTab((t) => (t + 1) % n); }
    if (e.key === "ArrowUp" || e.key === "ArrowLeft") { e.preventDefault(); setTab((t) => (t - 1 + n) % n); }
  };
  return (
    <section data-testid="services-specialised-explorer" className="bg-[#0A0A0A] px-6 py-24 sm:px-10 sm:py-32">
      <div className="mx-auto max-w-7xl">
        <Eyebrow>08 disciplines</Eyebrow>
        <h2 className="mt-6 text-4xl font-bold sm:text-6xl"><MaskLines lines={["Specialised", "Services"]} renderLine={(l, i) => (i ? <span className="text-[#FFB800]">{l}</span> : l)} /></h2>
        <div className="mt-14 grid gap-6 lg:grid-cols-12">
          <div role="tablist" aria-label="Specialised services" aria-orientation="vertical" onKeyDown={onKey}
            className="-mx-6 flex gap-2 overflow-x-auto px-6 pb-2 lg:col-span-4 lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0">
            {SERVICES.specialised.map((x, i) => (
              <button key={x.title} role="tab" aria-selected={tab === i} tabIndex={tab === i ? 0 : -1} data-testid={`service-tab-${i}`} onClick={() => setTab(i)}
                className={`relative flex shrink-0 items-center gap-3 rounded-full border px-4 py-3 text-left text-sm transition-[color,border-color,transform] duration-300 lg:rounded-2xl lg:px-5 lg:py-4 lg:text-base ${tab === i ? "border-[#FFB800]/60 text-white" : "border-white/[0.08] text-[#A3A3A3] hover:translate-x-1 hover:border-white/25 hover:text-white"}`}>
                {tab === i && <motion.span layoutId="tab-bg" className="absolute inset-0 rounded-full bg-[#FFB800]/[0.08] lg:rounded-2xl" transition={{ duration: 0.5, ease: EASE }} />}
                <span className={`label-mono relative ${tab === i ? "text-[#FFB800]" : "text-[#8C8C8C]"}`}>0{i + 1}</span>
                <span className="relative whitespace-nowrap font-medium lg:whitespace-normal">{x.title}</span>
              </button>
            ))}
          </div>
          <div role="tabpanel" data-testid="service-panel" className="spot relative min-h-[520px] overflow-hidden rounded-3xl border border-white/[0.08] bg-[#111111] p-7 sm:p-12 lg:col-span-8">
            <div className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full bg-[#FFB800]/[0.08] blur-[90px]" />
            <Corners inset="16px" />
            <motion.div key={tab} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55, ease: EASE }} className="relative">
              <div className="flex items-center justify-between"><Rec label={`Service 0${tab + 1} / 08`} /></div>
              <h3 data-testid="service-panel-title" className="mt-8 text-3xl font-bold sm:text-5xl">{s.title}</h3>
              <p className="mt-6 max-w-2xl font-[Sora] text-lg leading-snug text-white/90 sm:text-2xl">{s.pitch}</p>
              <ul className="mt-10 grid gap-x-8 gap-y-3 sm:grid-cols-2">
                {s.bullets.map((b, i) => (
                  <motion.li key={b} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.15 + i * 0.035 }}
                    className="flex items-start gap-3 border-b border-white/[0.06] pb-3 text-[15px] text-[#A3A3A3]">
                    <Play size={9} fill="#FFB800" strokeWidth={0} className="mt-2 shrink-0" />{b}
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default function ServicesPage() {
  usePageMeta(META.services);
  return (
    <>
      <PageHeader testId="services-hero-section" eyebrow="Services" lines={["EVERYTHING YOUR", "BUSINESS NEEDS", "TO GROW"]} sub={SERVICES.sub} image="/media/grading-suite.jpg" />
      <Chapters />
      <Explorer />
      <CTABand testId="services-cta-section" heading={SERVICES.cta.heading} copy={SERVICES.cta.copy} whatsapp />
    </>
  );
}
