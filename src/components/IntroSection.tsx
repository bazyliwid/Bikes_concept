import { tripData } from '../data/trip';

export function IntroSection() {
  return (
    <section id="o-wyprawie" className="gg-section scroll-mt-20 bg-white lg:scroll-mt-[88px]">
      <div className="mx-auto max-w-[1140px] px-6 lg:px-10">
        {/* Centered editorial statement — matches Go Girl #19a6d46 (Montserrat 25px centered) */}
        <div className="mx-auto max-w-[920px] space-y-2.5 text-center font-editorial text-[19px] leading-[1.52] font-normal text-ink sm:text-[23px] lg:text-[25px] lg:leading-[1.45]">
          {tripData.introLines.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>

        {/* Quiet editorial story columns from Via Verde */}
        <div className="mt-16 border-t border-hairline pt-14 lg:mt-20 lg:pt-16">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <h2 className="gg-display-title text-5xl text-ink sm:text-6xl">
                O wyprawie
              </h2>
              <p className="mt-4 font-ui text-[15px] leading-relaxed font-light text-ink-muted">
                {tripData.surfaceSplit}. Zalecany rower: {tripData.recommendedBikes.join(', ').toLowerCase()}.
              </p>
              <p className="mt-5 font-editorial text-sm font-medium tracking-[0.06em] text-plum-dark uppercase">
                {tripData.durationSummary}
              </p>
            </div>

            <div className="space-y-5 font-editorial text-[16px] leading-[1.8] font-light text-ink-soft lg:col-span-8 lg:text-[17px]">
              {tripData.aboutParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
