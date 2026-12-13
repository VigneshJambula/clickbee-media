import { Link } from "react-router-dom";
import { ArrowUpRight, Compass, Radar, Clapperboard, Magnet, Star, TrendingUp } from "lucide-react";
import { HOME } from "@/data/copy";
import { Eyebrow, Corners } from "@/components/ui-cb/Bits";
import { Tilt } from "@/components/ui-cb/Magnetic";
import { MaskLines, Reveal } from "@/components/motion/Reveal";

const ICONS = [Compass, Radar, Clapperboard, Magnet, Star, TrendingUp];
const SPANS = ["lg:col-span-7 lg:row-span-2", "lg:col-span-5", "lg:col-span-5", "lg:col-span-4", "lg:col-span-4", "lg:col-span-4"];

const Card = ({ item, i }) => {
  const Icon = ICONS[i];
  const hero = i === 0;
  return (
    <Reveal delay={(i % 3) * 0.08} className={`${SPANS[i]} h-full`}>
      <Tilt max={hero ? 3 : 5} className="h-full">
      <Link to="/services" data-testid={`pillar-card-${i}`}
        className={`panel panel-hover spot group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl p-7 sm:p-9 ${hero ? "min-h-[420px] lg:min-h-[560px]" : "min-h-[250px]"}`}>
        {hero && (
          <>
            <img src="/media/grading-suite.jpg" alt="Edit timeline on a monitor" className="treat absolute inset-0 h-full w-full object-cover opacity-70 transition-transform duration-[1.4s] group-hover:scale-105" />
            <div className="gold-wash absolute inset-0" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/60 to-transparent" />
            <Corners inset="18px" />
          </>
        )}
        <div className="relative flex items-start justify-between">
          <span className="label-mono text-[#8C8C8C]">0{i + 1}</span>
          <span className="grid h-11 w-11 place-items-center rounded-full border border-white/10 text-[#FFB800] transition-[border-color,background-color,color,transform] duration-500 group-hover:rotate-[-12deg] group-hover:border-[#FFB800] group-hover:bg-[#FFB800] group-hover:text-[#050505]"><Icon size={18} strokeWidth={1.5} /></span>
        </div>
        <div className="relative mt-10 transition-transform duration-700 group-hover:-translate-y-1">
          <h3 className={`font-bold tracking-tight ${hero ? "text-3xl sm:text-5xl" : "text-2xl"}`}>{item.title}</h3>
          <p className={`mt-3 text-[#A3A3A3] ${hero ? "max-w-md text-lg" : "text-[15px]"}`}>{item.text}</p>
          <span className="label-mono mt-6 inline-flex items-center gap-2 text-white transition-colors group-hover:text-[#FFB800]">Explore <ArrowUpRight size={14} className="transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-1" /></span>
        </div>
      </Link>
      </Tilt>
    </Reveal>
  );
};

export const Pillars = () => (
  <section id="what-we-do" data-testid="home-pillars-grid" className="bg-[#0A0A0A] px-6 py-28 sm:px-10 sm:py-36">
    <div className="mx-auto max-w-7xl">
      <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7">
          <Eyebrow>What we do</Eyebrow>
          <h2 className="mt-6 text-5xl font-bold leading-[0.98] sm:text-6xl lg:text-7xl">
            <MaskLines lines={["One team.", "The whole funnel."]} renderLine={(l, i) => (i ? <span className="text-[#FFB800]">{l}</span> : l)} />
          </h2>
        </div>
        <Reveal className="lg:col-span-5"><p className="text-base text-[#A3A3A3] sm:text-lg">{HOME.pillars.intro}</p></Reveal>
      </div>
      <div className="mt-16 grid gap-4 lg:grid-cols-12">
        {HOME.pillars.items.map((p, i) => <Card key={p.title} item={p} i={i} />)}
      </div>
    </div>
  </section>
);
