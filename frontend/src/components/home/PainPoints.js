import { motion } from "framer-motion";
import { HOME } from "@/data/copy";
import { Eyebrow } from "@/components/ui-cb/Bits";
import { MaskLines, Reveal, EASE } from "@/components/motion/Reveal";

export const PainPoints = () => {
  const { heading, points, closingA, closingB } = HOME.pain;
  const [pre, post] = closingA.split("\"no proper plan\"");
  return (
    <section data-testid="home-pain-points-section" className="relative overflow-x-clip bg-[#050505] px-6 py-28 sm:px-10 sm:py-40">
      <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <Eyebrow>Let's be honest</Eyebrow>
            <h2 className="mt-6 text-5xl font-bold leading-[0.95] sm:text-7xl lg:text-8xl">
              <MaskLines lines={heading.split(" ")} />
            </h2>
          </div>
        </div>
        <ol className="lg:col-span-7">
          {points.map((p, i) => (
            <motion.li key={p} data-testid={`pain-point-${i}`} initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.9, delay: i * 0.08, ease: EASE }}
              className="group grid grid-cols-[auto_1fr] gap-6 border-t border-white/[0.08] py-8 last:border-b sm:gap-10 sm:py-10">
              <span className="label-mono pt-2 text-[#FFB800]">0{i + 1}</span>
              <p className="font-[Sora] text-xl font-medium leading-snug tracking-tight text-white transition-colors duration-500 group-hover:text-[#FFB800] sm:text-3xl">{p}</p>
            </motion.li>
          ))}
        </ol>
      </div>
      <Reveal className="mx-auto mt-24 max-w-7xl sm:mt-32" data-testid="pain-closing">
        <p className="max-w-5xl font-[Sora] text-3xl font-bold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
          {pre}
          <span className="relative inline-block">
            <motion.span aria-hidden className="absolute inset-x-[-0.15em] bottom-[0.08em] top-[0.12em] -z-0 origin-left bg-[#FFB800]" initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ delay: 0.5, duration: 0.9, ease: EASE }} />
            <span className="relative text-[#050505]">"no proper plan"</span>
          </span>
          {post} <span className="text-[#FFB800]">{closingB}</span>
        </p>
      </Reveal>
    </section>
  );
};
