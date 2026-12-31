import { tripData } from '../data/trip';

export function TourGuideSection() {
  const { guide } = tripData;

  return (
    <section
      id="przewodnik"
      className="gg-section scroll-mt-[84px] bg-lilac-section sm:scroll-mt-[96px] lg:scroll-mt-[106px]"
    >
      <div className="mx-auto max-w-[1140px] px-6 lg:px-10">
        {/* Centered Bebas Neue heading & intro — matches Go Girl #42fcf14d */}
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="gg-display-title text-[3.5rem] text-ink sm:text-[4.7rem]">
            Wyjazd poprowadzi
          </h2>
          <p className="mt-4 font-ui text-[18px] leading-[1.6] font-normal text-ink-soft">
            Kameralna grupa {tripData.groupSize}, pewna logistyka na każdym kilometrze i beskidzkie
            szlaki sprawdzone w praktyce.
          </p>
        </div>

        {/* Clean editorial portrait + narrative — matches Go Girl's open organic framing */}
        <div className="mt-14 grid items-center gap-10 lg:mt-16 lg:grid-cols-12 lg:gap-14">
          <div className="flex justify-center lg:col-span-5">
            <img
              src={guide.photo}
              alt={`${guide.name} — ${guide.role}`}
              loading="lazy"
              className="aspect-square w-full max-w-[380px] rounded-[40px] object-cover object-center"
            />
          </div>

          <div className="text-center lg:col-span-7 lg:text-left">
            <h3 className="font-hero text-[40px] font-black tracking-tight text-ink uppercase sm:text-[44px]">
              {guide.name}
            </h3>
            <p className="mt-2 font-ui text-[15px] font-medium tracking-[0.22em] text-plum-dark uppercase">
              {guide.role}
            </p>

            <div className="mt-7 space-y-4 font-editorial text-[17px] leading-[1.8] font-normal text-ink-soft sm:text-[18px]">
              {guide.bio.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap justify-center gap-x-8 gap-y-2.5 border-t border-ink/15 pt-6 font-ui text-[15px] font-medium text-ink lg:justify-start">
              {guide.specialties.map((spec) => (
                <span key={spec}>{spec}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
