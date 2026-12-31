import { tripData } from '../data/trip';

export function IntroSection() {
  return (
    <section
      id="o-wyprawie"
      className="gg-section scroll-mt-[84px] bg-white sm:scroll-mt-[96px] lg:scroll-mt-[106px]"
    >
      <div className="mx-auto max-w-[1140px] px-6 lg:px-10">
        {/* Centered editorial statement — balanced accessible scale preserving Go Girl rhythm */}
        <div className="mx-auto max-w-[940px] space-y-2.5 text-center font-editorial text-[20px] leading-[1.52] font-normal text-ink sm:text-[24px] lg:text-[26px] lg:leading-[1.46]">
          {tripData.introLines.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>

        {/* Quiet editorial story columns from Via Verde */}
        <div className="mt-16 border-t border-hairline pt-14 lg:mt-20 lg:pt-16">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <h2 className="gg-display-title text-[3.2rem] text-ink sm:text-[4rem]">
                O wyprawie
              </h2>
              <p className="mt-4 text-pretty font-ui text-[15.5px] leading-relaxed font-normal text-ink-soft">
                {tripData.surfaceSplit}. Zalecany rower: {tripData.recommendedBikes.join(', ').toLowerCase()}.
              </p>
              <p className="mt-5 font-editorial text-[14px] font-semibold tracking-[0.04em] text-plum-dark uppercase">
                {tripData.durationSummary}
              </p>
            </div>

            <div className="space-y-5 font-editorial text-[17px] leading-[1.78] font-normal text-ink-soft lg:col-span-8 lg:text-[18px]">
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
