import { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useAnimationFrame, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform, useVelocity } from "framer-motion";
import { ArrowUpRight, Play } from "lucide-react";
import { SERVICES } from "@/data/copy";
import { Eyebrow } from "@/components/ui-cb/Bits";

const wrap = (min, max, v) => { const r = max - min; return ((((v - min) % r) + r) % r) + min; };

const Row = ({ items, speed, offset }) => {
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const { scrollY } = useScroll();
  const velocity = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 });
  const factor = useTransform(velocity, [0, 1000], [0, 4], { clamp: false });
  const dir = useRef(1);
  const slow = useRef(false);
  useAnimationFrame((_, delta) => {
    if (reduce) return;
    const f = factor.get();
    if (f < 0) dir.current = -1; else if (f > 0) dir.current = 1;
    let move = dir.current * speed * (delta / 1000);
    move += move * Math.abs(f);
    if (slow.current) move *= 0.15;
    x.set(x.get() + move);
  });
  const tx = useTransform(x, (v) => `${wrap(-50, 0, v)}%`);
  const loop = [...items, ...items];
  return (
    <div className="overflow-hidden py-2" onMouseEnter={() => { slow.current = true; }} onMouseLeave={() => { slow.current = false; }}>
      <motion.div style={{ x: tx }} className="flex w-max gap-3 sm:gap-4">
        {loop.map((t, i) => (
          <Link key={`${t}-${i}`} to="/services" aria-hidden={i >= items.length} tabIndex={i >= items.length ? -1 : 0}
            data-testid={i < items.length ? `reel-item-${offset + i}` : undefined}
            className="group flex shrink-0 items-center gap-4 rounded-full border border-white/10 bg-[#0D0D0D] py-3 pl-3 pr-6 transition-[border-color,background-color] duration-500 hover:border-[#FFB800] hover:bg-[#FFB800] sm:py-4 sm:pl-4 sm:pr-8">
            <span className="grid h-10 w-10 place-items-center rounded-full border border-white/10 text-[#FFB800] transition-colors duration-500 group-hover:border-[#050505]/30 group-hover:bg-[#050505] sm:h-12 sm:w-12">
              <Play size={14} fill="currentColor" strokeWidth={0} className="translate-x-[1px] transition-transform duration-500 group-hover:scale-125" />
            </span>
            <span className="label-mono text-[#8C8C8C] transition-colors duration-500 group-hover:text-[#050505]/70">{String((offset + (i % items.length)) + 1).padStart(2, "0")}</span>
            <span className="whitespace-nowrap font-[Sora] text-xl font-semibold tracking-tight text-white transition-colors duration-500 group-hover:text-[#050505] sm:text-3xl">{t}</span>
          </Link>
        ))}
      </motion.div>
    </div>
  );
};

export const ServicesReel = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const skew = useTransform(scrollYProgress, [0, 0.5, 1], [-3, 0, 3]);
  const pillars = SERVICES.pillars.map((p) => p.title);
  const specialised = SERVICES.specialised.map((s) => s.title);
  return (
    <section ref={ref} data-testid="home-services-reel" className="overflow-hidden border-y border-white/[0.08] bg-[#050505] py-20 sm:py-28">
      <div className="mx-auto mb-12 flex max-w-7xl flex-col gap-6 px-6 sm:flex-row sm:items-end sm:justify-between sm:px-10">
        <Eyebrow>Services · {pillars.length + specialised.length} ways we help</Eyebrow>
        <Link to="/services" data-testid="reel-all-services-link" className="nav-link label-mono inline-flex items-center gap-2 text-white hover:text-[#FFB800]">
          Services <ArrowUpRight size={14} />
        </Link>
      </div>
      <motion.div style={{ skewY: skew }} className="space-y-3 sm:space-y-4">
        <Row items={pillars} speed={-2.2} offset={0} />
        <Row items={specialised} speed={1.6} offset={pillars.length} />
      </motion.div>
    </section>
  );
};
