import { motion } from "framer-motion";
import { MaskLines } from "@/components/motion/Reveal";
import { Corners, Eyebrow, Rec } from "@/components/ui-cb/Bits";

export const PageHeader = ({ eyebrow, lines, sub, image, testId }) => (
  <section data-testid={testId} className="relative overflow-hidden bg-[#050505] px-6 pb-20 pt-36 sm:px-10 sm:pb-28 sm:pt-44">
    {image && (
      <div className="absolute inset-0">
        <img src={image} alt="" className="treat h-full w-full object-cover opacity-40" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#050505]/70 via-[#050505]/80 to-[#050505]" />
      </div>
    )}
    <div className="pointer-events-none absolute -left-40 top-10 h-[30rem] w-[30rem] rounded-full bg-[#FFB800]/[0.09] blur-[120px]" />
    <motion.div initial={{ opacity: 0, scale: 1.06 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }} className="pointer-events-none absolute inset-4 sm:inset-8">
      <Corners inset="0" />
      <div className="absolute right-5 top-5 hidden sm:block"><Rec /></div>
    </motion.div>
    <div className="relative mx-auto max-w-7xl">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h1 className="mt-6 text-[11vw] font-extrabold leading-[0.95] sm:text-6xl lg:text-[5.5rem]">
        <MaskLines lines={lines} onMount delay={0.2} renderLine={(l, i) => (i === lines.length - 1 ? <span className="text-[#FFB800]">{l}</span> : l)} />
      </h1>
      <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8, duration: 0.8 }} className="mt-8 max-w-xl text-base text-[#A3A3A3] sm:text-lg">
        {sub}
      </motion.p>
    </div>
  </section>
);
