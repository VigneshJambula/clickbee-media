import { Quote } from "lucide-react";
import { HOME } from "@/data/copy";
import { useUI } from "@/context/UIContext";
import { Corners, Eyebrow, Placeholder, PlayDisc, Rec } from "@/components/ui-cb/Bits";
import { MaskLines, Reveal } from "@/components/motion/Reveal";

const FRAMES = [
  { ratio: "16:9", span: "lg:col-span-6", aspect: "aspect-video" },
  { ratio: "9:16", span: "lg:col-span-3", aspect: "aspect-[9/14]" },
  { ratio: "9:16", span: "lg:col-span-3", aspect: "aspect-[9/14]" },
];

export const Work = () => {
  const { setProject } = useUI();
  const { heading, copy, placeholder } = HOME.work;
  return (
    <section data-testid="home-work-showcase" className="bg-[#0A0A0A] px-6 py-28 sm:px-10 sm:py-36">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-9">
            <Eyebrow>The work</Eyebrow>
            <h2 className="mt-6 text-5xl font-bold leading-[0.98] sm:text-6xl lg:text-[4.2rem]">
              <MaskLines lines={["Don't take our word for it.", "Watch."]} renderLine={(l, i) => (i ? <span className="text-[#FFB800]">{l}</span> : l)} />
            </h2>
          </div>
          <Reveal className="lg:col-span-3"><p className="text-base text-[#A3A3A3] sm:text-lg">{copy}</p></Reveal>
        </div>
        <div className="mt-16 grid gap-4 lg:grid-cols-12">
          {FRAMES.map((f, i) => (
            <Reveal key={i} delay={i * 0.1} className={f.span}>
              <button data-testid={`work-card-${i}`} onClick={() => setProject({ label: `Project 0${i + 1} · ${f.ratio}`, placeholder })}
                className={`panel panel-hover spot group relative grid w-full place-items-center overflow-hidden rounded-3xl ${f.aspect} lg:aspect-auto lg:h-[460px]`}>
                <div className="absolute inset-0 scale-100 bg-[radial-gradient(80%_60%_at_50%_30%,rgba(255,184,0,0.08),transparent)] transition-transform duration-[1.2s] group-hover:scale-125" />
                <span aria-hidden className="absolute [inset:16px] transition-[inset] duration-700 group-hover:[inset:28px]"><Corners inset="0" /></span>
                <span className="absolute left-5 top-5"><Rec label={`Take 0${i + 1}`} /></span>
                <span className="label-mono absolute right-5 top-5 text-[#8C8C8C]">{f.ratio}</span>
                <span className="relative flex flex-col items-center gap-5 px-6">
                  <PlayDisc size={72} />
                  <Placeholder text={placeholder} />
                </span>
              </button>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export const Testimonials = () => {
  const { heading, placeholder } = HOME.testimonials;
  return (
    <section data-testid="home-testimonials-section" className="bg-[#050505] px-6 py-28 sm:px-10 sm:py-36">
      <div className="mx-auto max-w-7xl">
        <Eyebrow>Client words</Eyebrow>
        <h2 className="mt-6 max-w-3xl text-4xl font-bold leading-[1] sm:text-6xl"><MaskLines lines={[heading]} /></h2>
        <div className="mt-16 grid gap-4 md:grid-cols-3">
          {[0, 1, 2].map((i) => (
            <Reveal key={i} delay={i * 0.1} className={i === 1 ? "md:translate-y-10" : ""}>
              <figure data-testid={`testimonial-card-${i}`} className="panel panel-hover spot relative flex h-full min-h-[320px] flex-col justify-between rounded-3xl p-8">
                <Quote size={36} className="text-[#FFB800]" strokeWidth={1.25} />
                <div className="mt-8 space-y-3" aria-hidden>
                  <div className="h-2 w-full rounded bg-white/[0.06]" /><div className="h-2 w-5/6 rounded bg-white/[0.06]" /><div className="h-2 w-2/3 rounded bg-white/[0.06]" />
                </div>
                <figcaption className="mt-8"><Placeholder text={placeholder} /></figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
