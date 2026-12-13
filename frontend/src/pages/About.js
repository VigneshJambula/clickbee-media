import { motion } from "framer-motion";
import { MousePointerClick, Play } from "lucide-react";
import { ABOUT, META } from "@/data/copy";
import { usePageMeta } from "@/hooks/usePageMeta";
import { PageHeader } from "@/components/sections/PageHeader";
import { CTABand } from "@/components/sections/CTABand";
import { BeeMark, Corners, Eyebrow, Placeholder } from "@/components/ui-cb/Bits";
import { MaskLines, Reveal, EASE } from "@/components/motion/Reveal";

const Story = () => (
  <section data-testid="about-story" className="bg-[#050505] px-6 py-24 sm:px-10 sm:py-36">
    <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-12">
      <div className="lg:col-span-4"><Eyebrow>Our story</Eyebrow></div>
      <div className="lg:col-span-8">
        <Reveal as="blockquote" className="border-l-2 border-[#FFB800] pl-6 font-[Sora] text-3xl font-semibold leading-[1.15] tracking-tight sm:pl-10 sm:text-5xl">
          {ABOUT.story[0]}
        </Reveal>
        <div className="mt-14 grid gap-8 sm:grid-cols-2 sm:gap-12">
          {ABOUT.story.slice(1).map((p, i) => (
            <Reveal key={i} delay={i * 0.1}><p className="text-base text-[#A3A3A3] sm:text-lg">{p}</p></Reveal>
          ))}
        </div>
      </div>
    </div>
  </section>
);

const WHY_ICONS = [
  <MousePointerClick key="c" size={40} strokeWidth={1.25} className="text-[#FFB800]" />,
  <BeeMark key="b" className="h-10 w-14 text-white" />,
  <Play key="p" size={40} strokeWidth={0} fill="#FFB800" />,
];

const WhyName = () => (
  <section data-testid="about-why-clickbee" className="border-y border-white/[0.08] bg-[#0A0A0A] px-6 py-24 sm:px-10 sm:py-32">
    <div className="mx-auto max-w-7xl">
      <Eyebrow>Why "ClickBee"?</Eyebrow>
      <div className="mt-12 divide-y divide-white/[0.08]">
        {ABOUT.why.map((w, i) => (
          <Reveal key={w.word} delay={i * 0.08} className="group grid items-center gap-6 py-10 lg:grid-cols-12" data-testid={`why-name-${w.word.toLowerCase()}`}>
            <div className="flex items-center gap-6 lg:col-span-6">
              <span className="grid h-20 w-20 shrink-0 place-items-center rounded-2xl border border-white/10 transition-colors duration-500 group-hover:border-[#FFB800]">{WHY_ICONS[i]}</span>
              <span className={`font-[Sora] text-7xl font-extrabold tracking-[-0.05em] sm:text-8xl lg:text-9xl ${i === 1 ? "text-[#FFB800]" : "text-white"}`}>{w.word}</span>
            </div>
            <p className="font-[Sora] text-xl leading-snug text-[#A3A3A3] sm:text-2xl lg:col-span-6">{w.text}</p>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

const MissionVision = () => (
  <section data-testid="about-mission-vision" className="bg-[#050505] px-6 py-24 sm:px-10 sm:py-32">
    <div className="mx-auto grid max-w-7xl gap-4 lg:grid-cols-2">
      {[["Our Mission", ABOUT.mission, false], ["Our Vision", ABOUT.vision, true]].map(([t, c, gold], i) => (
        <Reveal key={t} delay={i * 0.12} className={`relative overflow-hidden rounded-3xl p-8 sm:p-12 ${gold ? "bg-[#FFB800] text-[#050505]" : "panel"}`}>
          <p className={`label-mono ${gold ? "text-[#050505]/70" : "text-[#FFB800]"}`}>{t}</p>
          <p className="mt-10 font-[Sora] text-2xl font-semibold leading-[1.2] tracking-tight sm:text-4xl" data-testid={`about-${t.split(" ")[1].toLowerCase()}`}>{c}</p>
        </Reveal>
      ))}
    </div>
  </section>
);

const Beliefs = () => (
  <section data-testid="about-core-beliefs" className="bg-[#050505] px-6 pb-24 sm:px-10 sm:pb-32">
    <div className="mx-auto max-w-7xl">
      <Eyebrow>What we believe</Eyebrow>
      <div className="mt-10">
        {ABOUT.beliefs.map((b, i) => (
          <Reveal key={b.title} delay={i * 0.06} className="group grid gap-4 border-t border-white/[0.08] py-10 last:border-b lg:grid-cols-12 lg:items-baseline" data-testid={`belief-row-${i}`}>
            <span className="label-mono text-[#8C8C8C] lg:col-span-1">0{i + 1}</span>
            <h3 className="text-3xl font-bold leading-tight transition-colors duration-500 group-hover:text-[#FFB800] sm:text-5xl lg:col-span-7">{b.title}</h3>
            <p className="text-base text-[#A3A3A3] sm:text-lg lg:col-span-4">{b.text}</p>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

const Timeline = () => (
  <section data-testid="about-timeline" className="bg-[#0A0A0A] px-6 py-24 sm:px-10 sm:py-32">
    <div className="mx-auto max-w-7xl">
      <Eyebrow>5 steps</Eyebrow>
      <h2 className="mt-6 text-4xl font-bold sm:text-6xl"><MaskLines lines={["How we work"]} /></h2>
      <div className="relative mt-16">
        <motion.div aria-hidden className="absolute left-0 right-0 top-[18px] hidden h-px origin-left bg-[#FFB800] lg:block" initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 1.6, ease: EASE }} />
        <div aria-hidden className="absolute bottom-0 left-[18px] top-0 w-px bg-[#FFB800]/40 lg:hidden" />
        <ol className="grid gap-10 lg:grid-cols-5 lg:gap-6">
          {ABOUT.steps.map((s, i) => (
            <Reveal as="li" key={s.title} delay={0.2 + i * 0.12} className="relative pl-14 lg:pl-0" data-testid={`timeline-step-${i}`}>
              <span className="absolute left-0 top-0 grid h-9 w-9 place-items-center rounded-full border border-[#FFB800] bg-[#0A0A0A] font-mono text-xs text-[#FFB800] lg:relative">{i + 1}</span>
              <h3 className="mt-0 text-2xl font-bold lg:mt-8">{s.title}</h3>
              <p className="mt-3 text-[15px] text-[#A3A3A3]">{s.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </div>
  </section>
);

const Team = () => (
  <section data-testid="about-team-roster" className="bg-[#050505] px-6 py-24 sm:px-10 sm:py-32">
    <div className="mx-auto max-w-7xl">
      <Eyebrow>Meet the team</Eyebrow>
      <div className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {[0, 1, 2, 3].map((i) => (
          <Reveal key={i} delay={i * 0.08} className={i % 2 ? "lg:translate-y-12" : ""}>
            <div data-testid={`team-card-${i}`} className="panel panel-hover relative grid aspect-[3/4] place-items-center overflow-hidden rounded-2xl p-4">
              <Corners inset="12px" />
              <span className="label-mono absolute left-4 top-4 !text-[10px] text-[#8C8C8C]">Portrait 0{i + 1}</span>
              <Placeholder text={ABOUT.team} className="!text-[10px] sm:!text-xs" />
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

export default function AboutPage() {
  usePageMeta(META.about);
  return (
    <>
      <PageHeader testId="about-hero-section" eyebrow="About us" lines={["THE STORY", "BEHIND THE BUZZ"]} sub={ABOUT.sub} image="/media/soundstage.jpg" />
      <Story />
      <WhyName />
      <MissionVision />
      <Beliefs />
      <Timeline />
      <Team />
      <CTABand testId="about-cta-section" heading={ABOUT.cta.heading} button={ABOUT.cta.button} />
    </>
  );
}
