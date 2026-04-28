import { FaArrowRight, FaChevronDown } from "react-icons/fa6";
import { Button } from "@/components/ui/button";
import { Typography } from "@/components/common/Typography";
import heroBg from "@/assets/images/home/hero-bg.png";

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      <img
        src={heroBg}
        alt=""
        className="absolute inset-0 w-full h-full object-cover"
        loading="eager"
      />

      {/* Dark overlay for readability */}
      <div className="absolute inset-0 bg-black/35" />

      {/* Content */}
      <div className="relative z-10 text-center px-6 pt-[112px]">
        {/* Eyebrow */}
        <div className="flex items-center justify-center gap-3 mb-6">
          <span className="h-px w-10 bg-primary/80" />
          <Typography
            variant="overline"
            color="white"
            className="opacity-70 tracking-[0.2em]"
          >
            Tourism Development Corporation of Punjab
          </Typography>
          <span className="h-px w-10 bg-primary/80" />
        </div>

        {/* Main headline */}
        <Typography
          variant="display"
          color="white"
          className="mb-3 leading-[2.5rem] md:leading-[4rem] lg:leading-[6rem]"
        >
          Discover Pakistan Every View
          <br /> Tells A Story
        </Typography>

        {/* CTAs */}
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Button
            size="lg"
            className="bg-primary hover:bg-primary/90 text-white rounded-full px-10 py-6 text-base font-medium gap-2 group"
          >
            Explore Resorts
            <FaArrowRight
              size={16}
              className="transition-transform group-hover:translate-x-1"
            />
          </Button>
          <Button
            variant="outline"
            size="lg"
            className="border-white/40 bg-transparent text-white hover:bg-white/10 hover:text-white hover:border-white/70 rounded-full px-10 py-6 text-base font-medium backdrop-blur-sm"
          >
            Plan A Trip
          </Button>
        </div>
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-white/45 animate-bounce">
        <Typography variant="caption" className="uppercase tracking-[0.15em]">
          Scroll
        </Typography>
        <FaChevronDown size={14} />
      </div>
    </section>
  );
}
