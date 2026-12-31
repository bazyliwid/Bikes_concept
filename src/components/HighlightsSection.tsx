import { BedDouble, Bus, Car, Mountain, Route, Utensils } from 'lucide-react';
import { tripData } from '../data/trip';
import type { HighlightIconKey } from '../types/trip';

const iconMap: Record<HighlightIconKey, typeof Route> = {
  route: Route,
  mountain: Mountain,
  bus: Bus,
  bed: BedDouble,
  utensils: Utensils,
  car: Car,
};

export function HighlightsSection() {
  return (
    <section
      id="co-cie-czeka"
      className="flex min-h-[min(64vh,640px)] w-full scroll-mt-[84px] flex-col justify-center bg-lilac-section py-20 sm:scroll-mt-[96px] lg:scroll-mt-[106px] lg:py-28"
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 lg:px-8">
        {/* Centered Bebas Neue heading — balanced Go Girl proportion */}
        <h2 className="gg-display-title text-center text-[3.5rem] text-ink sm:text-[4.7rem]">
          Co Cię czeka?
        </h2>

        {/* Unboxed 6-column horizontal stretch — direct match to Go Girl #65976ea9 */}
        <div className="mt-14 grid grid-cols-1 gap-x-5 gap-y-12 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3 xl:grid-cols-6 2xl:gap-x-7">
          {tripData.highlights.map((item) => {
            const Icon = iconMap[item.icon];
            return (
              <div
                key={item.id}
                className="flex flex-col items-center text-center"
              >
                <div className="mb-5 flex h-24 w-24 items-center justify-center text-plum-dark">
                  <Icon className="h-16 w-16 stroke-[1.35]" />
                </div>

                <h3 className="whitespace-nowrap font-ui text-[20px] leading-none font-semibold tracking-[-0.03em] text-ink uppercase 2xl:text-[22px]">
                  {item.title}
                </h3>

                <p className="mt-3.5 whitespace-nowrap font-ui text-[16.5px] leading-snug font-semibold text-ink 2xl:text-[18px]">
                  {item.primaryValue}
                </p>

                <div className="mt-2 space-y-1.5 text-balance font-ui text-[14.5px] leading-[1.45] font-normal text-ink-soft 2xl:text-[15.5px]">
                  {item.details.map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
