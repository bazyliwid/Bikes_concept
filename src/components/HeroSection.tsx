import { Bike, Bus, ChevronDown, Globe, Mountain } from 'lucide-react';
import { tripData } from '../data/trip';

const metaItems = [
  { icon: Globe, text: 'BESKIDY' },
  { icon: Mountain, text: '360 km / 4200 m⬆' },
  { icon: Bike, text: 'GRAVEL • MTB • E-BIKE' },
  { icon: Bus, text: 'BUS Z WARSZAWY / WŁASNY' },
];

export function HeroSection() {
  return (
    <section
      id="top"
      className="relative flex min-h-[min(100vh,920px)] w-full flex-col justify-between overflow-hidden bg-ink pt-[84px] text-white sm:pt-[96px] lg:pt-[106px]"
    >
      {/* Full-bleed panoramic photograph — natural scrim preserves sky, hills and lake */}
      <img
        src={tripData.heroImage}
        alt="Panorama Jeziora Czerniańskiego i beskidzkich wzgórz"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-black/28 to-black/48" />

      {/* Centered Hero Stack — clean panoramic composition (meta icons -> date -> massive title) */}
      <div className="relative z-10 mx-auto my-auto flex w-full max-w-[1160px] flex-col items-center px-5 py-16 text-center sm:px-6">
        <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2.5 font-sans text-[14px] font-medium tracking-[-0.01em] text-white drop-shadow-[0_1px_6px_rgba(0,0,0,0.45)] sm:gap-x-9 sm:text-[18px]">
          {metaItems.map((item) => {
            const Icon = item.icon;
            return (
              <li key={item.text} className="inline-flex items-center gap-2">
                <Icon className="h-[17px] w-[17px] shrink-0 stroke-[1.8] text-white sm:h-[19px] sm:w-[19px]" />
                <span>{item.text}</span>
              </li>
            );
          })}
        </ul>

        <p className="mt-5 font-editorial text-2xl font-bold tracking-[0.04em] text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)] sm:text-4xl lg:text-[46px]">
          {tripData.dateRange}
        </p>

        <h1 className="gg-hero-title mt-3 max-w-full text-[clamp(2.35rem,10.2vw,6.9rem)] text-[#FBFBFB] drop-shadow-[0_2px_14px_rgba(0,0,0,0.45)]">
          Beskidy
          <span className="block">&amp; Velo Soła</span>
        </h1>
      </div>

      {/* Minimal scroll indicator */}
      <div className="relative z-10 flex justify-center pb-7">
        <a
          href="#o-wyprawie"
          aria-label="Przewiń do opisu wyprawy"
          className="inline-flex flex-col items-center text-white/90 transition-colors hover:text-white"
        >
          <ChevronDown className="h-8 w-8 animate-bounce stroke-[1.6]" />
        </a>
      </div>
    </section>
  );
}
