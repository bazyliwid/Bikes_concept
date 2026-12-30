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
      className="relative flex min-h-[min(100vh,920px)] w-full flex-col justify-between overflow-hidden bg-ink pt-20 text-white lg:pt-[88px]"
    >
      {/* Full-bleed panoramic photograph — natural scrim preserves sky, hills and lake */}
      <img
        src={tripData.heroImage}
        alt="Panorama Jeziora Czerniańskiego i beskidzkich wzgórz"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-black/28 to-black/48" />

      {/* Centered Hero Stack — matches Go Girl 1-to-1 (meta icons directly above date -> massive title -> sharp CTA) */}
      <div className="relative z-10 mx-auto my-auto flex w-full max-w-[1160px] flex-col items-center px-5 py-16 text-center sm:px-6">
        <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 font-sans text-[13px] font-normal tracking-[-0.01em] text-white drop-shadow-[0_1px_6px_rgba(0,0,0,0.4)] sm:gap-x-9 sm:text-[17px]">
          {metaItems.map((item) => {
            const Icon = item.icon;
            return (
              <li key={item.text} className="inline-flex items-center gap-2">
                <Icon className="h-4 w-4 shrink-0 stroke-[1.75] text-white sm:h-[18px] sm:w-[18px]" />
                <span>{item.text}</span>
              </li>
            );
          })}
        </ul>

        <p className="mt-5 font-editorial text-xl font-bold tracking-[0.04em] text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.4)] sm:text-4xl lg:text-[45px]">
          {tripData.dateRange}
        </p>

        <h1 className="gg-hero-title mt-3 max-w-full text-[clamp(2.5rem,10.5vw,6.8rem)] text-[#FBFBFB] drop-shadow-[0_2px_14px_rgba(0,0,0,0.42)]">
          Beskidy
          <span className="block">&amp; Velo Soła</span>
        </h1>

        <a
          href="#rezerwacja"
          className="mt-9 inline-block max-w-full bg-lilac-section px-7 py-4 font-hero text-[14px] font-extrabold tracking-[0.06em] text-ink uppercase transition-colors duration-200 hover:bg-ink hover:text-lilac-section sm:mt-11 sm:px-14 sm:py-5 sm:text-[18px]"
        >
          Zarezerwuj miejsce – jedź z nami
        </a>
      </div>

      {/* Minimal scroll indicator */}
      <div className="relative z-10 flex justify-center pb-7">
        <a
          href="#o-wyprawie"
          aria-label="Przewiń do opisu wyprawy"
          className="inline-flex flex-col items-center text-white/80 transition-colors hover:text-white"
        >
          <ChevronDown className="h-7 w-7 animate-bounce stroke-[1.5]" />
        </a>
      </div>
    </section>
  );
}
