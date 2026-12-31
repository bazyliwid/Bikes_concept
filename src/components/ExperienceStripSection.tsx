import { tripData } from '../data/trip';

export function ExperienceStripSection() {
  return (
    <section aria-label="Klimat wyprawy" className="w-full bg-ink">
      {/* Edge-to-edge full-bleed photographic grid — direct 1-to-1 match to Go Girl #1f39b163 */}
      <div className="grid w-full grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {tripData.pillars.map((pillar) => (
          <div
            key={pillar.id}
            className="group relative h-[320px] w-full overflow-hidden sm:h-[360px] lg:h-[430px]"
          >
            <img
              src={pillar.image}
              alt={`${pillar.title} — ${pillar.subtitle}`}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-[1500ms] ease-out group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/10 to-black/65 transition-all duration-700 group-hover:from-black/55 group-hover:via-black/25 group-hover:to-black/75" />

            <div className="relative z-10 flex h-full flex-col justify-between p-8 text-white sm:p-11">
              <h3 className="max-w-[16ch] font-ui text-[28px] leading-[1.16] font-semibold tracking-tight drop-shadow-[0_2px_10px_rgba(0,0,0,0.35)] sm:text-[34px]">
                {pillar.title}
              </h3>

              <p className="max-w-sm translate-y-2 font-editorial text-[16px] leading-snug font-normal text-white/95 opacity-95 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 sm:text-[17px]">
                {pillar.subtitle}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
