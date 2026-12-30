import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { tripData } from '../data/trip';

export function FaqSection() {
  const [openIds, setOpenIds] = useState<string[]>([tripData.faqs[0]?.id ?? 'included']);

  const toggleItem = (id: string) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  return (
    <section id="faq" className="gg-section scroll-mt-20 bg-lilac-section lg:scroll-mt-[88px]">
      {/* Mirrors Go Girl #b59fab5: asymmetric 32% / 68% horizontal split on colored band */}
      <div className="mx-auto grid max-w-[1280px] gap-10 px-5 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-10">
        <div className="min-w-0 lg:sticky lg:top-28 lg:col-span-4 lg:self-start">
          <p className="font-editorial text-[19px] font-normal text-plum-dark sm:text-[22px]">
            FAQ
          </p>
          <h2 className="mt-2 font-hero text-[3rem] leading-[0.96] font-extrabold tracking-tight text-ink uppercase sm:text-[4rem]">
            Masz pytania?
          </h2>
          <p className="mt-5 max-w-sm font-editorial text-[15px] leading-relaxed font-light text-ink-soft">
            Najważniejsze informacje praktyczne przed wyjazdem w Beskidy — od logistyki i transportu
            rowerów po tempo jazdy i listę ekwipunku.
          </p>
        </div>

        {/* Right ~68% column: Go Girl bold uppercase rule-separated toggle items */}
        <div className="min-w-0 border-t-2 border-ink lg:col-span-8">
          {tripData.faqs.map((faq) => {
            const isOpen = openIds.includes(faq.id);
            const panelId = `faq-panel-${faq.id}`;
            const triggerId = `faq-trigger-${faq.id}`;

            return (
              <div key={faq.id} className="border-b-2 border-ink">
                <h3>
                  <button
                    id={triggerId}
                    type="button"
                    onClick={() => toggleItem(faq.id)}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    className="group flex w-full items-center justify-between gap-6 py-6 text-left sm:py-8"
                  >
                    <span className="font-hero text-[21px] leading-[1.18] font-extrabold tracking-[-0.01em] text-ink uppercase transition-colors group-hover:text-plum-dark sm:text-[28px]">
                      {faq.question}
                    </span>
                    <span
                      aria-hidden="true"
                      className="flex h-9 w-9 shrink-0 items-center justify-center border border-ink/40 text-ink transition-colors group-hover:border-ink group-hover:bg-ink group-hover:text-white"
                    >
                      {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                    </span>
                  </button>
                </h3>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={triggerId}
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                    isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="space-y-3 pb-7 pr-4 font-editorial text-[16px] leading-[1.7] font-normal text-ink-soft sm:pb-8 sm:text-[17px]">
                      {faq.answer.map((paragraph) => (
                        <p key={paragraph}>{paragraph}</p>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
