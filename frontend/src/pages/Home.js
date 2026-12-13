import { HOME, META } from "@/data/copy";
import { usePageMeta } from "@/hooks/usePageMeta";
import { Hero } from "@/components/home/Hero";
import { TrustStrip, Marquee } from "@/components/home/TrustMarquee";
import { PainPoints } from "@/components/home/PainPoints";
import { Pillars } from "@/components/home/Pillars";
import { FunnelStory } from "@/components/home/FunnelStory";
import { ServicesReel } from "@/components/home/ServicesReel";
import { Work, Testimonials } from "@/components/home/WorkTestimonials";
import { CTABand } from "@/components/sections/CTABand";

export default function HomePage() {
  usePageMeta(META.home);
  return (
    <>
      <Hero />
      <TrustStrip />
      <Marquee />
      <PainPoints />
      <Pillars />
      <ServicesReel />
      <FunnelStory />
      <Work />
      <Testimonials />
      <CTABand testId="home-final-cta-section" heading={HOME.cta.heading} copy={HOME.cta.copy} whatsapp />
    </>
  );
}
