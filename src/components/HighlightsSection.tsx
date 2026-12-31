import type { ComponentType } from 'react';
import { Bus, Car, Mountain, Route, Utensils } from 'lucide-react';
import { tripData } from '../data/trip';
import type { HighlightIconKey } from '../types/trip';

function SleepingBedIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {/* Bed frame (headboard, mattress rail, footboard) */}
      <path d="M2.5 10.5v10.5" />
      <path d="M2.5 18.5h19" />
      <path d="M21.5 15v6" />
      {/* Sleeping person (head and curved blanket) */}
      <circle cx="6.3" cy="15.4" r="1.6" />
      <path d="M10 18.5v-4.5h6.8a2.7 2.7 0 0 1 2.7 2.7v1.8" />
      {/* Ascending Zzz sleep marks */}
      <path d="M7.5 9.3h2.1l-2.1 2.1h2.1" />
      <path d="M11.3 6.5l2.8-0.5-2.3 3.4 2.8-0.5" />
      <path d="M16.5 3.1l4.1 0.5-4.5 3.7 4.1 0.5" />
    </svg>
  );
}

const iconMap: Record<HighlightIconKey, ComponentType<{ className?: string }>> = {
  route: Route,
  mountain: Mountain,
  bus: Bus,
  bed: SleepingBedIcon,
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
