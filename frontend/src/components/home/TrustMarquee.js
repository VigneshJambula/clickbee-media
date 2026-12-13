import { Play } from "lucide-react";
import { HOME } from "@/data/copy";
import { Placeholder } from "@/components/ui-cb/Bits";
import { Reveal } from "@/components/motion/Reveal";

export const TrustStrip = () => (
  <section data-testid="home-trust-strip" className="border-y border-white/[0.08] bg-[#0A0A0A]">
    <div className="mx-auto flex max-w-7xl flex-col gap-8 px-6 py-10 sm:px-10 lg:flex-row lg:items-center lg:justify-between">
      <p className="label-mono text-[#A3A3A3]">{HOME.trust.label}</p>
      <div className="grid gap-6 sm:grid-cols-3 sm:gap-10">
        {HOME.trust.counters.map((c, i) => (
          <Reveal key={c} delay={i * 0.1} className="flex items-center gap-3" data-testid={`trust-counter-${i}`}>
            <Placeholder text="[NUMBER]+" />
            <span className="text-sm text-white">{c}</span>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

export const Marquee = () => {
  const words = [...HOME.marquee, ...HOME.marquee];
  return (
    <section aria-label="What we handle" data-testid="home-marquee" className="overflow-hidden border-b border-white/[0.08] bg-[#050505] py-10 sm:py-14">
      <div className="marquee-track flex w-max items-center">
        {[0, 1].map((k) => (
          <div key={k} aria-hidden={k === 1} className="flex items-center">
            {words.map((w, i) => (
              <span key={`${k}-${i}`} className="flex items-center">
                <span className={`px-6 font-[Sora] text-6xl font-extrabold tracking-[-0.04em] sm:px-10 sm:text-8xl lg:text-[9rem] ${i % 2 ? "text-outline" : "text-white"}`}>{w}</span>
                <Play size={28} className="text-[#FFB800]" fill="currentColor" strokeWidth={0} />
              </span>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
};
