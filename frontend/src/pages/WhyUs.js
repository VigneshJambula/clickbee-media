import * as Accordion from "@radix-ui/react-accordion";
import { Plus, Check, Minus } from "lucide-react";
import { WHY, META } from "@/data/copy";
import { usePageMeta } from "@/hooks/usePageMeta";
import { PageHeader } from "@/components/sections/PageHeader";
import { CTABand } from "@/components/sections/CTABand";
import { Eyebrow, Placeholder, Corners } from "@/components/ui-cb/Bits";
import { MaskLines, Reveal } from "@/components/motion/Reveal";

const Reasons = () => (
  <section data-testid="why-us-differentiators" className="bg-[#050505] px-6 py-24 sm:px-10 sm:py-32">
    <div className="mx-auto grid max-w-7xl gap-x-10 md:grid-cols-2">
      {WHY.reasons.map((r, i) => (
        <Reveal key={r.title} delay={(i % 2) * 0.1} className={`group border-t border-white/[0.08] py-12 ${i % 2 ? "md:mt-24" : ""}`} data-testid={`reason-${i}`}>
          <span className="font-[Sora] text-7xl font-extrabold tracking-[-0.05em] text-outline-gold transition-colors duration-500 group-hover:text-[#FFB800] sm:text-8xl">0{i + 1}</span>
          <h3 className="mt-6 text-2xl font-bold sm:text-3xl">{r.title}</h3>
          <p className="mt-3 max-w-md text-base text-[#A3A3A3] sm:text-lg">{r.text}</p>
        </Reveal>
      ))}
    </div>
  </section>
);

const Cell = ({ row }) => (row.placeholder ? <Placeholder text={row.us} /> : <span className="inline-flex items-start gap-2 text-white"><Check size={18} className="mt-1 shrink-0 text-[#FFB800]" />{row.us}</span>);

const Compare = () => (
  <section data-testid="why-us-comparison-table" className="bg-[#0A0A0A] px-6 py-24 sm:px-10 sm:py-32">
    <div className="mx-auto max-w-6xl">
      <Eyebrow>Side by side</Eyebrow>
      <h2 className="mt-6 text-4xl font-bold sm:text-6xl"><MaskLines lines={["ClickBee vs.", "the usual agency"]} renderLine={(l, i) => (i ? <span className="text-[#A3A3A3]">{l}</span> : <span>ClickBee <span className="text-[#FFB800]">vs.</span></span>)} /></h2>
      <Reveal className="mt-14 hidden overflow-hidden rounded-3xl border border-white/[0.08] md:block">
        <table className="w-full text-left">
          <thead>
            <tr className="label-mono">
              <th scope="col" className="p-6 font-normal text-[#8C8C8C]">Category</th>
              <th scope="col" className="p-6 font-normal text-[#8C8C8C]">The usual agency</th>
              <th scope="col" className="bg-[#FFB800]/[0.07] p-6 font-normal text-[#FFB800]">ClickBee Media</th>
            </tr>
          </thead>
          <tbody>
            {WHY.table.map((r, i) => (
              <tr key={r.cat} className="border-t border-white/[0.08]" data-testid={`compare-row-${i}`}>
                <th scope="row" className="p-6 font-[Sora] text-lg font-semibold">{r.cat}</th>
                <td className="p-6 text-[#A3A3A3]"><span className="inline-flex items-start gap-2"><Minus size={16} className="mt-1.5 shrink-0 text-[#8C8C8C]" />{r.usual}</span></td>
                <td className="border-x border-[#FFB800]/20 bg-[#FFB800]/[0.07] p-6"><Cell row={r} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </Reveal>
      <div className="mt-12 space-y-3 md:hidden">
        {WHY.table.map((r, i) => (
          <Reveal key={r.cat} className="panel rounded-2xl p-5" data-testid={`compare-card-${i}`}>
            <p className="font-[Sora] text-lg font-semibold">{r.cat}</p>
            <p className="label-mono mt-4 text-[#8C8C8C]">The usual agency</p>
            <p className="mt-1 text-[#A3A3A3]">{r.usual}</p>
            <p className="label-mono mt-4 text-[#FFB800]">ClickBee Media</p>
            <div className="mt-1"><Cell row={r} /></div>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

const PromiseBand = () => (
  <section data-testid="why-us-promise-section" className="relative overflow-hidden bg-[#050505] px-6 py-28 sm:px-10 sm:py-40">
    <div className="pointer-events-none absolute left-1/2 top-1/2 h-[26rem] w-[50rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FFB800]/[0.08] blur-[120px]" />
    <div className="relative mx-auto max-w-5xl text-center">
      <Eyebrow className="justify-center">Our promise</Eyebrow>
      <Reveal as="p" className="mt-10 font-[Sora] text-2xl font-semibold leading-[1.3] tracking-tight sm:text-4xl lg:text-[2.75rem]">{WHY.promise}</Reveal>
    </div>
  </section>
);

const Results = () => (
  <section data-testid="why-us-results" className="border-y border-white/[0.08] bg-[#0A0A0A] px-6 py-16 sm:px-10">
    <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-12 lg:items-center">
      <p className="label-mono text-[#A3A3A3] lg:col-span-3">Results</p>
      <div className="relative rounded-2xl border border-dashed border-[#FFB800]/40 p-8 lg:col-span-9">
        <Corners inset="-1px" />
        <Placeholder text={WHY.results} />
      </div>
    </div>
  </section>
);

const Faq = () => (
  <section data-testid="why-us-faq-accordion" className="bg-[#050505] px-6 py-24 sm:px-10 sm:py-32">
    <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-12">
      <div className="lg:col-span-4">
        <Eyebrow>FAQs</Eyebrow>
        <h2 className="mt-6 text-4xl font-bold sm:text-6xl"><MaskLines lines={["FAQs"]} /></h2>
      </div>
      <Accordion.Root type="single" collapsible className="lg:col-span-8">
        {WHY.faqs.map((f, i) => (
          <Accordion.Item key={f.q} value={`q${i}`} className="border-t border-white/[0.08] last:border-b">
            <Accordion.Header>
              <Accordion.Trigger data-testid={`faq-trigger-${i}`} className="group flex w-full items-center justify-between gap-6 py-7 text-left">
                <span className="font-[Sora] text-lg font-semibold tracking-tight transition-colors group-hover:text-[#FFB800] sm:text-2xl">{f.q}</span>
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/15 transition-[transform,border-color,background-color] duration-500 group-data-[state=open]:rotate-45 group-data-[state=open]:border-[#FFB800] group-data-[state=open]:bg-[#FFB800] group-data-[state=open]:text-[#050505]">
                  <Plus size={16} />
                </span>
              </Accordion.Trigger>
            </Accordion.Header>
            <Accordion.Content data-testid={`faq-content-${i}`} className="overflow-hidden data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
              <p className="max-w-2xl pb-8 text-base text-[#A3A3A3] sm:text-lg">{f.a}</p>
            </Accordion.Content>
          </Accordion.Item>
        ))}
      </Accordion.Root>
    </div>
  </section>
);

export default function WhyUsPage() {
  usePageMeta(META.why);
  return (
    <>
      <PageHeader testId="why-us-hero-section" eyebrow="Why us" lines={["WHY BUSINESSES", "CHOOSE CLICKBEE"]} sub={WHY.sub} />
      <Reasons />
      <Compare />
      <PromiseBand />
      <Results />
      <Faq />
      <CTABand testId="why-us-cta-section" heading={WHY.cta.heading} copy={WHY.cta.copy} />
    </>
  );
}
