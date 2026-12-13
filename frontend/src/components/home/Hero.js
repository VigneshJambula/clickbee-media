import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowUpRight, ArrowDown } from "lucide-react";
import { HOME } from "@/data/copy";
import { useUI } from "@/context/UIContext";
import { MaskLines, EASE } from "@/components/motion/Reveal";
import { Magnetic } from "@/components/ui-cb/Magnetic";
import { Corners, Rec } from "@/components/ui-cb/Bits";
import { scrollToId } from "@/components/layout/SmoothScroll";

const pad = (n) => String(n).padStart(2, "0");
const Timecode = () => {
  const [t, setT] = useState(0);
  useEffect(() => {
    const start = performance.now();
    const id = setInterval(() => setT(performance.now() - start), 1000 / 12);
    return () => clearInterval(id);
  }, []);
  const s = Math.floor(t / 1000);
  return <span className="label-mono tabular-nums text-white/80">{`${pad(Math.floor(s / 3600))}:${pad(Math.floor(s / 60) % 60)}:${pad(s % 60)}:${pad(Math.floor((t % 1000) / 41.67))}`}</span>;
};

const Shutter = () => (
  <>
    <motion.div aria-hidden className="absolute inset-x-0 top-0 z-30 h-1/2 origin-top bg-[#050505]" initial={{ scaleY: 1 }} animate={{ scaleY: 0 }} transition={{ duration: 1.1, delay: 0.25, ease: [0.76, 0, 0.24, 1] }} />
    <motion.div aria-hidden className="absolute inset-x-0 bottom-0 z-30 h-1/2 origin-bottom bg-[#050505]" initial={{ scaleY: 1 }} animate={{ scaleY: 0 }} transition={{ duration: 1.1, delay: 0.25, ease: [0.76, 0, 0.24, 1] }} />
    <motion.div aria-hidden className="absolute inset-x-0 top-1/2 z-30 h-px bg-[#FFB800]" initial={{ scaleX: 0, opacity: 1 }} animate={{ scaleX: [0, 1, 1], opacity: [1, 1, 0] }} transition={{ duration: 1.1, times: [0, 0.4, 1], ease: EASE }} />
  </>
);

const FocusReticle = () => (
  <motion.div className="absolute left-[58%] top-[56%] h-20 w-20 -translate-x-1/2 -translate-y-1/2" aria-hidden>
    <motion.div className="relative h-full w-full" initial={{ scale: 2.4, opacity: 0 }} animate={{ scale: [2.4, 0.9, 1], opacity: 1 }} transition={{ delay: 1.2, duration: 0.9, ease: EASE }}>
      <Corners inset="0" color="!border-[#FFB800]" />
    </motion.div>
    <motion.span className="label-mono absolute -bottom-7 left-0 whitespace-nowrap !text-[10px]" initial={{ color: "#8C8C8C" }} animate={{ color: "#FFB800" }} transition={{ delay: 2 }}>AF · LOCK</motion.span>
  </motion.div>
);

const FunnelChip = () => (
  <div className="w-40 rounded-2xl border border-white/10 bg-[#0A0A0A]/85 p-4 backdrop-blur-xl sm:w-48">
    <p className="label-mono !text-[10px] text-[#8C8C8C]">The whole funnel</p>
    <svg viewBox="0 0 160 60" className="mt-3 w-full">
      <motion.path d="M2 52 C 30 50, 40 38, 62 34 S 100 22, 118 16 S 150 6, 158 4" fill="none" stroke="#FFB800" strokeWidth="2" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 1.6, duration: 1.6, ease: EASE }} />
    </svg>
    <div className="mt-2 flex justify-between gap-1 text-[9px] text-[#A3A3A3] sm:text-[10px]">
      {HOME.funnel.stages.map((s) => <span key={s.word}>{s.word.replace(".", "")}</span>)}
    </div>
  </div>
);

const Stage = ({ rx, ry, y, dolly }) => (
  <motion.div style={{ y }} className="relative h-[440px] w-full sm:h-[560px] lg:h-[620px]" >
    <motion.div style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }} className="relative h-full w-full [perspective:1400px]">
      <motion.div initial={{ opacity: 0, scale: 1.08 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.7, duration: 1.4, ease: EASE }}
        className="absolute right-0 top-16 h-[84%] w-[82%] overflow-hidden rounded-[1.75rem] border border-white/10 bg-[#0A0A0A]">
        <motion.img src="/media/hero-camera.jpg" alt="Cinema camera rig on a tripod" style={{ scale: dolly }}
          initial={{ filter: "grayscale(1) contrast(1.15) brightness(0.62) blur(14px)" }} animate={{ filter: "grayscale(1) contrast(1.15) brightness(0.62) blur(0px)" }} transition={{ delay: 1, duration: 1.2, ease: EASE }}
          className="h-full w-full object-cover object-[50%_62%]" />
        <motion.div aria-hidden className="pointer-events-none absolute left-[-30%] top-[56%] h-px w-[160%] bg-gradient-to-r from-transparent via-[#FFD666] to-transparent"
          animate={{ opacity: [0.25, 0.85, 0.25], scaleX: [0.85, 1.05, 0.85] }} transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }} />
        <motion.div aria-hidden className="pointer-events-none absolute left-[72%] top-[56%] h-24 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FFB800]/40 blur-2xl"
          animate={{ opacity: [0.3, 0.7, 0.3] }} transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }} />
        <div className="gold-wash absolute inset-0" />
        <div className="absolute inset-0 bg-[radial-gradient(70%_50%_at_60%_55%,transparent,rgba(5,5,5,0.75))]" />
        <Corners inset="16px" />
        <div className="absolute right-6 top-6 flex items-center gap-4"><Rec /><Timecode /></div>
        <div className="label-mono absolute bottom-6 left-6 right-6 flex justify-between !text-[10px] text-white/70"><span>ISO 800</span><span>1/48</span><span>24 FPS</span><span className="text-[#FFB800]">4K</span></div>
        <FocusReticle />
      </motion.div>
      <motion.div initial={{ opacity: 0, y: 60 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.1, duration: 1.1, ease: EASE }}
        className="absolute bottom-0 left-0 w-[34%]" style={{ z: 90 }}>
        <motion.div animate={{ y: [0, -12, 0] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="relative aspect-[9/16] overflow-hidden rounded-2xl border border-[#FFB800]/30 bg-[#0A0A0A] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.9)]">
          <img src="/media/editor.jpg" alt="Editor cutting a reel" className="treat h-full w-full object-cover object-[62%_50%]" />
          <div className="gold-wash absolute inset-0" />
          <span className="label-mono absolute left-3 top-3 !text-[10px] text-white/80">Reels · 9:16</span>
          <span className="absolute bottom-3 left-3 right-3 h-0.5 overflow-hidden rounded bg-white/15"><motion.span className="block h-full bg-[#FFB800]" initial={{ width: "0%" }} animate={{ width: "100%" }} transition={{ duration: 9, repeat: Infinity, ease: "linear" }} /></span>
        </motion.div>
      </motion.div>
      <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.4, duration: 1, ease: EASE }}
        className="absolute -left-2 -top-2 sm:left-0" style={{ z: 140 }}>
        <motion.div animate={{ y: [0, 10, 0] }} transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}><FunnelChip /></motion.div>
      </motion.div>
    </motion.div>
  </motion.div>
);

export const Hero = () => {
  const { openBooking } = useUI();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const yStage = useTransform(scrollYProgress, [0, 1], [0, 160]);
  const yText = useTransform(scrollYProgress, [0, 1], [0, -70]);
  const textScale = useTransform(scrollYProgress, [0, 1], [1, 0.9]);
  const textFade = useTransform(scrollYProgress, [0, 0.75], [1, 0.1]);
  const dolly = useTransform(scrollYProgress, [0, 1], [1.08, 1.35]);
  const bars = useTransform(scrollYProgress, [0, 0.7], [0, 1]);
  const px = useMotionValue(-9999);
  const py = useMotionValue(-9999);
  const spx = useSpring(px, { stiffness: 60, damping: 20 });
  const spy = useSpring(py, { stiffness: 60, damping: 20 });
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [7, -7]), { stiffness: 110, damping: 18 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-10, 10]), { stiffness: 110, damping: 18 });
  const onMove = (e) => {
    mx.set(e.clientX / window.innerWidth - 0.5); my.set(e.clientY / window.innerHeight - 0.5);
    const r = e.currentTarget.getBoundingClientRect();
    px.set(e.clientX - r.left - 300); py.set(e.clientY - r.top - 300);
  };
  const { lines, sub, primary, secondary, small } = HOME.hero;

  return (
    <section ref={ref} onMouseMove={onMove} data-testid="home-hero-section" className="relative overflow-hidden bg-[#050505] pb-16 pt-28 sm:pt-32 lg:min-h-[100svh]">
      <Shutter />
      <motion.div aria-hidden style={{ scaleY: bars }} className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[11vh] origin-top bg-[#050505]" />
      <motion.div aria-hidden style={{ scaleY: bars }} className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-[11vh] origin-bottom bg-[#050505]" />
      <motion.div aria-hidden style={{ x: spx, y: spy }} className="pointer-events-none absolute left-0 top-0 hidden h-[600px] w-[600px] rounded-full bg-[radial-gradient(circle,rgba(255,184,0,0.13),transparent_65%)] md:block" />
      <div className="pointer-events-none absolute -left-32 top-0 h-[40rem] w-[40rem] rounded-full bg-[#FFB800]/[0.10] blur-[140px]" />
      <motion.div aria-hidden className="pointer-events-none absolute left-0 top-[38%] h-[2px] w-[45vw] -rotate-[14deg] bg-gradient-to-r from-transparent via-[#FFB800] to-transparent opacity-60 blur-[1px]"
        initial={{ x: "-60vw" }} animate={{ x: "160vw" }} transition={{ duration: 9, repeat: Infinity, ease: "easeInOut", repeatDelay: 2 }} />
      <div aria-hidden className="pointer-events-none absolute inset-3 hidden sm:block lg:inset-6"><Corners inset="0" color="!border-white/25" /></div>
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 sm:px-10 lg:grid-cols-12 lg:gap-6">
        <motion.div style={{ y: yText, scale: textScale, opacity: textFade }} className="origin-left lg:col-span-7">
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.1 }} className="label-mono mb-6 flex items-center gap-3 text-[#A3A3A3]">
            <Rec label="Scene 01 · Take 01" />
          </motion.p>
          <h1 className="text-[12.5vw] font-extrabold leading-[0.9] sm:text-7xl lg:text-[5.2rem] xl:text-[6rem]">
            <MaskLines lines={lines} onMount delay={0.6}
              renderLine={(l, i) => (
                <span className={`inline-block transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] hover:translate-x-4 ${i === 1 ? "text-outline-strong" : i === 3 ? "text-[#FFB800]" : ""}`}>{l}</span>
              )} />
          </h1>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.5, duration: 0.9, ease: EASE }}>
            <p className="mt-8 max-w-xl text-base text-[#A3A3A3] sm:text-lg">{sub}</p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Magnetic>
                <button data-testid="hero-primary-cta" onClick={() => openBooking("hero")} className="btn-gold w-full justify-center text-base sm:w-auto">{primary} <ArrowUpRight size={18} /></button>
              </Magnetic>
              <button data-testid="hero-secondary-cta" onClick={() => scrollToId("what-we-do")} className="btn-ghost justify-center text-base">{secondary} <ArrowDown size={16} /></button>
            </div>
            <p data-testid="hero-small-line" className="mt-5 text-sm text-[#8C8C8C]">{small}</p>
          </motion.div>
        </motion.div>
        <div className="lg:col-span-5"><Stage rx={rx} ry={ry} y={yStage} dolly={dolly} /></div>
      </div>
      <div className="label-mono relative mx-auto mt-14 hidden max-w-7xl justify-between px-10 text-[#8C8C8C] lg:flex">
        <span>ISO 800 · 24FPS · Shutter 1/48 · 4K Raw</span>
        <span className="flex items-center gap-2">Scroll <ArrowDown size={12} /></span>
      </div>
    </section>
  );
};
