import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Radar, MousePointerClick, Repeat, Gauge } from "lucide-react";
import { HOME } from "@/data/copy";
import { Eyebrow } from "@/components/ui-cb/Bits";
import { Reveal } from "@/components/motion/Reveal";

gsap.registerPlugin(ScrollTrigger);
const ICONS = [Radar, MousePointerClick, Repeat, Gauge];
const { heading, copy, stages } = HOME.funnel;

const Frame = ({ s, i, lit, className = "" }) => {
  const Icon = ICONS[i];
  return (
    <div data-testid={`funnel-stage-${i}`} data-lit={lit}
      className={`relative flex flex-col justify-between overflow-hidden rounded-2xl border bg-[#0D0D0D] p-6 transition-[border-color,box-shadow] duration-700 sm:p-8 ${lit ? "border-[#FFB800]/70 shadow-[0_0_80px_-20px_rgba(255,184,0,0.45)]" : "border-white/[0.08]"} ${className}`}>
      <div className="sprockets" />
      <div className={`pointer-events-none absolute inset-0 bg-[radial-gradient(70%_60%_at_50%_100%,rgba(255,184,0,0.18),transparent)] transition-opacity duration-700 ${lit ? "opacity-100" : "opacity-0"}`} />
      <div className="relative flex items-center justify-between py-6">
        <span className={`label-mono transition-colors duration-700 ${lit ? "text-[#FFB800]" : "text-[#8C8C8C]"}`}>Stage 0{i + 1} / 04</span>
        <Icon size={22} strokeWidth={1.5} className={`transition-colors duration-700 ${lit ? "text-[#FFB800]" : "text-[#8C8C8C]"}`} />
      </div>
      <div className="relative">
        <p className={`font-[Sora] text-5xl font-extrabold tracking-[-0.04em] transition-colors duration-700 sm:text-6xl xl:text-7xl ${lit ? "text-[#FFB800]" : "text-white/25"}`}>{s.word}</p>
        <p className="mt-4 text-lg text-[#A3A3A3]">{s.line}</p>
      </div>
      <div className="sprockets mt-6" />
    </div>
  );
};

const Link = ({ lit }) => (
  <div aria-hidden className="relative flex w-[5vw] shrink-0 items-center">
    <div className="h-px w-full bg-white/10" />
    <div className={`absolute left-0 h-[2px] w-full origin-left bg-[#FFB800] transition-transform duration-700 ${lit ? "scale-x-100" : "scale-x-0"}`} />
    <div className={`absolute left-1/2 h-4 w-7 -translate-x-1/2 rounded-full border-2 transition-colors duration-700 ${lit ? "border-[#FFB800]" : "border-white/20"}`} />
  </div>
);

const Intro = ({ className = "" }) => (
  <div className={className}>
    <Eyebrow>The funnel story</Eyebrow>
    <h2 className="mt-6 text-5xl font-bold leading-[0.95] sm:text-6xl xl:text-7xl">
      {heading.split(" ").map((w) => <span key={w} className="block">{w}</span>)}
    </h2>
    <p className="mt-8 max-w-md text-base text-[#A3A3A3] sm:text-lg">{copy}</p>
  </div>
);

const Pinned = () => {
  const wrap = useRef(null);
  const track = useRef(null);
  const [active, setActive] = useState(0);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const dist = () => track.current.scrollWidth - window.innerWidth;
      gsap.to(track.current, {
        x: () => -dist(),
        ease: "none",
        scrollTrigger: {
          trigger: wrap.current, pin: true, scrub: 0.8, end: () => `+=${dist()}`, invalidateOnRefresh: true,
          onUpdate: (self) => setActive(Math.min(3, Math.floor(self.progress * 4.4))),
        },
      });
    }, wrap);
    return () => ctx.revert();
  }, []);

  return (
    <div className="relative">
      <div ref={wrap} className="relative h-screen overflow-hidden">
      <div className="pointer-events-none absolute left-1/3 top-1/2 h-[30rem] w-[50rem] -translate-y-1/2 rounded-full bg-[#FFB800]/[0.06] blur-[120px]" />
      <div ref={track} className="relative flex h-full w-max items-center gap-0 pl-[6vw] pr-[8vw]">
        <Intro className="w-[36vw] shrink-0 pr-[4vw]" />
        {stages.map((s, i) => (
          <div key={s.word} className="flex items-center">
            {i > 0 && <Link lit={active >= i} />}
            <Frame s={s} i={i} lit={active >= i} className="h-[64vh] w-[30vw] shrink-0" />
          </div>
        ))}
      </div>
      <div className="absolute bottom-8 left-[6vw] right-[6vw] flex items-center gap-3">
        {stages.map((s, i) => (
          <div key={s.word} className="flex flex-1 items-center gap-3">
            <span className={`label-mono transition-colors ${active >= i ? "text-[#FFB800]" : "text-[#8C8C8C]"}`}>0{i + 1}</span>
            <span className="h-px flex-1 bg-white/10"><span className={`block h-full origin-left bg-[#FFB800] transition-transform duration-700 ${active >= i ? "scale-x-100" : "scale-x-0"}`} /></span>
          </div>
        ))}
      </div>
      </div>
    </div>
  );
};

const Stacked = () => {
  const [lit, setLit] = useState(-1);
  return (
    <div className="px-6 py-28 sm:px-10">
      <Reveal><Intro /></Reveal>
      <div className="mt-14 flex flex-col">
        {stages.map((s, i) => (
          <motion.div key={s.word} onViewportEnter={() => setLit((v) => Math.max(v, i))} viewport={{ once: true, amount: 0.6 }}>
            {i > 0 && <div aria-hidden className="ml-10 h-10 w-px overflow-hidden bg-white/10"><div className={`h-full w-full origin-top bg-[#FFB800] transition-transform duration-700 ${lit >= i ? "scale-y-100" : "scale-y-0"}`} /></div>}
            <Frame s={s} i={i} lit={lit >= i} className="min-h-[280px]" />
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export const FunnelStory = () => {
  const reduce = useReducedMotion();
  const [wide, setWide] = useState(() => window.matchMedia("(min-width: 1024px)").matches);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const on = () => setWide(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  const pinned = wide && !reduce;
  return (
    <section data-testid="home-funnel-filmstrip" className="relative bg-[#050505]">
      {pinned ? <Pinned /> : <Stacked />}
    </section>
  );
};
