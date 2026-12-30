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
      className="flex min-h-[min(64vh,640px)] w-full scroll-mt-20 flex-col justify-center bg-lilac-section py-20 lg:scroll-mt-[88px] lg:py-28"
    >
      <div className="mx-auto w-full max-w-[1440px] px-6 lg:px-10">
        {/* Centered Bebas Neue 75px heading — exact Go Girl #1a6d30db proportion */}
        <h2 className="gg-display-title text-center text-[3.5rem] text-ink sm:text-[4.6rem]">
          Co Cię czeka?
        </h2>

        {/* Unboxed 6-column horizontal stretch — direct match to Go Girl #65976ea9 */}
        <div className="mt-14 grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3 xl:grid-cols-6">
          {tripData.highlights.map((item) => {
            const Icon = iconMap[item.icon];
            return (
              <div
                key={item.id}
                className="flex flex-col items-center text-center"
              >
                <div className="mb-6 flex h-24 w-24 items-center justify-center text-plum-dark">
                  <Icon className="h-16 w-16 stroke-[1.35]" />
                </div>

                <h3 className="font-ui text-[22px] leading-none font-semibold tracking-[-0.03em] text-ink uppercase">
                  {item.title}
                </h3>

                <p className="mt-4 font-ui text-[17px] font-medium text-ink">
                  {item.primaryValue}
                </p>

                <div className="mt-1.5 space-y-1 font-ui text-[15px] leading-[1.5] font-light text-ink-soft">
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
