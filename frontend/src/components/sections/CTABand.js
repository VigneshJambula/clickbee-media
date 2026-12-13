import { ArrowUpRight } from "lucide-react";
import { useUI } from "@/context/UIContext";
import { MaskLines, Reveal } from "@/components/motion/Reveal";
import { Magnetic } from "@/components/ui-cb/Magnetic";
import { Corners, Eyebrow } from "@/components/ui-cb/Bits";
import { WhatsAppLink } from "@/components/layout/WhatsApp";

const splitHeading = (h) => {
  const parts = h.match(/[^.?!]+[.?!]?/g) ?? [h];
  return parts.map((p) => p.trim()).filter(Boolean);
};

export const CTABand = ({ id, heading, copy, button = "Book My Free Call", whatsapp = false, testId }) => {
  const { openBooking } = useUI();
  return (
    <section data-testid={testId} id={id} className="relative overflow-hidden bg-[#050505] px-4 py-24 sm:px-6 sm:py-36">
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] border border-[#FFB800]/25 bg-[#0A0A0A] px-6 py-20 sm:px-16 sm:py-28">
        <div className="pointer-events-none absolute -top-40 left-1/2 h-[28rem] w-[46rem] -translate-x-1/2 rounded-full bg-[#FFB800]/[0.14] blur-[100px]" />
        <div className="pointer-events-none absolute inset-x-10 top-0 hairline" />
        <Corners inset="20px" />
        <div className="relative">
          <Eyebrow>The first call is free</Eyebrow>
          <h2 className="mt-6 max-w-4xl text-4xl font-bold leading-[1.02] sm:text-6xl lg:text-7xl">
            <MaskLines lines={splitHeading(heading)} renderLine={(l, i) => (i === splitHeading(heading).length - 1 ? <span className="text-[#FFB800]">{l}</span> : l)} />
          </h2>
          {copy && <Reveal delay={0.2}><p className="mt-8 max-w-2xl text-base text-[#A3A3A3] sm:text-lg">{copy}</p></Reveal>}
          <Reveal delay={0.3} className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Magnetic>
              <button data-testid={`${testId}-book-btn`} onClick={() => openBooking(testId)} className="btn-gold w-full justify-center text-base sm:w-auto">
                {button} <ArrowUpRight size={18} />
              </button>
            </Magnetic>
            {whatsapp && <WhatsAppLink testId={`${testId}-whatsapp-btn`} className="btn-ghost justify-center">Chat on WhatsApp</WhatsAppLink>}
          </Reveal>
        </div>
      </div>
    </section>
  );
};
