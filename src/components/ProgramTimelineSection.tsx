import { useEffect, useState } from 'react';
import { ChevronDown, Clock, Maximize2, Minus, Mountain, Plus, Route, X } from 'lucide-react';
import { tripData } from '../data/trip';
import type { TripDay } from '../types/trip';

interface ProgramTimelineSectionProps {
  expandedDays: number[];
  onToggleDay: (dayNumber: number) => void;
  onExpandAll: () => void;
  onCollapseAll: () => void;
  highlightedDay: number | null;
}

export function ProgramTimelineSection({
  expandedDays,
  onToggleDay,
  onExpandAll,
  onCollapseAll,
  highlightedDay,
}: ProgramTimelineSectionProps) {
  const [zoomedElevation, setZoomedElevation] = useState<TripDay | null>(null);
  const allExpanded = expandedDays.length === tripData.days.length;

  useEffect(() => {
    if (!zoomedElevation) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setZoomedElevation(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [zoomedElevation]);

  return (
    <section
      id="program"
      className="gg-section scroll-mt-[84px] bg-white sm:scroll-mt-[96px] lg:scroll-mt-[106px]"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-6 lg:px-10">
        {/* Go Girl–aligned program header + expand/collapse controls */}
        <div className="flex flex-col justify-between gap-6 border-b border-ink pb-8 md:flex-row md:items-end">
          <div className="min-w-0">
            <p className="font-editorial text-[19px] font-normal text-ink-muted sm:text-[22px]">
              {tripData.durationSummary}
            </p>
            <h2 className="mt-2 font-hero text-[2.5rem] leading-[0.96] font-extrabold tracking-tight text-ink uppercase sm:text-[4.1rem]">
              Program wyjazdu
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 font-editorial text-[14px] font-semibold tracking-[0.08em] uppercase">
            <a
              href="#rytm-dnia"
              className="inline-flex items-center gap-2 text-ink-soft transition-colors hover:text-plum-dark"
            >
              <Clock className="h-4 w-4" />
              Rytm dnia (08:00–21:00)
            </a>
            <button
              type="button"
              onClick={allExpanded ? onCollapseAll : onExpandAll}
              className="border-b-2 border-ink pb-0.5 text-ink transition-colors hover:border-plum-accent hover:text-plum-dark"
            >
              {allExpanded ? 'Zwiń wszystkie dni' : 'Rozwiń wszystkie dni'}
            </button>
          </div>
        </div>

        {/* Sport Adventure–inspired alternating vertical timeline + Go Girl expandable toggles */}
        <ol className="relative mt-12 space-y-0 sm:mt-14">
          {tripData.days.map((day, idx) => {
            const isOpen = expandedDays.includes(day.dayNumber);
            const isLast = idx === tripData.days.length - 1;
            const isEven = idx % 2 === 1;
            const isHighlighted = highlightedDay === day.dayNumber;
            const panelId = `day-panel-${day.dayNumber}`;
            const buttonId = `day-trigger-${day.dayNumber}`;

            return (
              <li
                key={day.dayNumber}
                id={`dzien-${day.dayNumber}`}
                className={`relative grid scroll-mt-28 grid-cols-[40px_minmax(0,1fr)] gap-x-4 pb-10 sm:gap-x-5 sm:pb-12 lg:scroll-mt-32 lg:grid-cols-[minmax(0,1fr)_76px_minmax(0,1fr)] lg:gap-x-10 lg:pb-16 ${
                  isLast ? 'pb-0 sm:pb-0 lg:pb-0' : ''
                }`}
              >
                {/* CENTER VERTICAL SPINE (Mobile: col 1, Desktop: col 2) */}
                <div className="relative col-start-1 row-span-2 flex justify-center lg:col-start-2 lg:row-span-1">
                  {!isLast && (
                    <span
                      aria-hidden="true"
                      className={`absolute top-10 bottom-[-2.5rem] left-1/2 w-[2px] -translate-x-1/2 transition-colors duration-300 sm:bottom-[-3rem] lg:bottom-[-4rem] ${
                        isOpen ? 'bg-plum-accent/60' : 'bg-hairline'
                      }`}
                    />
                  )}

                  {/* Interactive milestone node */}
                  <button
                    type="button"
                    onClick={() => onToggleDay(day.dayNumber)}
                    aria-label={`${isOpen ? 'Zwiń' : 'Rozwiń'} ${day.title}`}
                    className={`relative z-10 mt-1 flex h-10 w-10 items-center justify-center rounded-full border-2 font-hero text-[15px] font-extrabold transition-colors duration-200 lg:h-12 lg:w-12 lg:text-[18px] ${
                      isOpen || isHighlighted
                        ? 'border-plum-dark bg-plum-dark text-white'
                        : 'border-ink bg-white text-ink hover:border-plum-accent hover:text-plum-dark'
                    }`}
                  >
                    {day.dayNumber}
                  </button>
                </div>

                {/* CONTENT SIDE (Alternates left/right on desktop) */}
                <div
                  className={`col-start-2 min-w-0 lg:row-start-1 ${
                    isEven ? 'lg:col-start-1 lg:text-right' : 'lg:col-start-3 lg:text-left'
                  }`}
                >
                  <div
                    className={`border-t-2 pt-4 transition-colors duration-300 ${
                      isHighlighted
                        ? 'border-plum-accent'
                        : isOpen
                          ? 'border-ink'
                          : 'border-hairline'
                    }`}
                  >
                    {/* Clickable Go Girl–style toggle header */}
                    <button
                      id={buttonId}
                      type="button"
                      onClick={() => onToggleDay(day.dayNumber)}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      className={`group flex w-full items-start justify-between gap-3 text-left sm:gap-4 ${
                        isEven ? 'lg:flex-row-reverse lg:text-right' : ''
                      }`}
                    >
                      <div className="min-w-0 flex-1">
                        <div
                          className={`flex flex-wrap items-center gap-x-3 gap-y-1 font-ui text-[13px] font-semibold tracking-[0.05em] text-plum-dark uppercase sm:text-[14px] ${
                            isEven ? 'lg:justify-end' : ''
                          }`}
                        >
                          <span>
                            {day.stageNumber ? `Etap ${day.stageNumber}` : 'Logistyka'}
                          </span>
                          <span className="text-ink-muted">•</span>
                          <span className="font-normal normal-case tracking-normal text-ink-muted">
                            {day.timeWindow}
                          </span>
                        </div>

                        <h3 className="mt-1.5 break-words font-hero text-[21px] leading-[1.12] font-extrabold tracking-[-0.01em] text-ink uppercase transition-colors group-hover:text-plum-dark sm:text-[26px]">
                          {day.title}
                        </h3>

                        <p className="mt-1.5 font-editorial text-[15px] leading-snug font-normal text-ink-soft sm:text-[16px]">
                          {day.subtitle}
                        </p>

                        {/* Distance & elevation metrics row */}
                        {day.distanceKm && day.elevationGainM && (
                          <div
                            className={`mt-3 flex flex-wrap items-center gap-x-5 gap-y-1.5 font-ui text-[14px] font-semibold text-ink sm:text-[15px] ${
                              isEven ? 'lg:justify-end' : ''
                            }`}
                          >
                            <span className="inline-flex items-center gap-1.5">
                              <Route className="h-4 w-4 text-plum-accent" />
                              Dystans: {day.distanceKm}&nbsp;km
                            </span>
                            <span className="inline-flex items-center gap-1.5">
                              <Mountain className="h-4 w-4 text-plum-accent" />
                              Przewyższenie: {day.elevationGainM}&nbsp;m
                            </span>
                          </div>
                        )}

                        {/* Sport Adventure–inspired "Czytaj dalej" affordance when collapsed */}
                        {!isOpen && (
                          <span
                            className={`mt-2.5 inline-flex items-center gap-1 font-ui text-[13px] font-semibold text-plum-dark group-hover:underline ${
                              isEven ? 'lg:justify-end' : ''
                            }`}
                          >
                            Czytaj dalej
                            <ChevronDown className="h-3.5 w-3.5" />
                          </span>
                        )}
                      </div>

                      <span
                        aria-hidden="true"
                        className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center border border-ink/25 text-ink transition-colors group-hover:border-ink group-hover:bg-ink group-hover:text-white"
                      >
                        {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                      </span>
                    </button>

                    {/* Smoothly expandable day content */}
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                        isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="pt-5 text-left">
                          <p className="font-editorial text-[16px] leading-[1.75] font-normal text-ink-soft sm:text-[17px]">
                            {day.description}
                          </p>

                          {/* Go Girl–style Highlight dnia */}
                          <p className="mt-4 border-l-2 border-plum-accent bg-lilac-tint px-4 py-3 font-editorial text-[15px] leading-relaxed text-ink">
                            <strong className="font-semibold tracking-wide text-plum-dark uppercase">
                              Highlight dnia:{' '}
                            </strong>
                            {day.highlight}
                          </p>

                          {/* Sport Adventure–style structured logistics metadata */}
                          <dl className="mt-5 grid grid-cols-1 gap-x-6 gap-y-2 border-t border-hairline pt-4 font-ui text-[14px] sm:grid-cols-2">
                            <div>
                              <dt className="inline font-semibold text-ink">Zakwaterowanie: </dt>
                              <dd className="inline font-normal text-ink-soft">{day.accommodation}</dd>
                            </div>
                            <div>
                              <dt className="inline font-semibold text-ink">Wyżywienie: </dt>
                              <dd className="inline font-normal text-ink-soft">{day.meals}</dd>
                            </div>
                          </dl>

                          {/* Vector SVG Elevation Profile for riding stages (Days 2–7) */}
                          {day.elevationSvg && (
                            <div className="mt-6 border border-hairline bg-white p-3.5 sm:p-4">
                              <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                                <div className="font-ui text-[13px] tracking-[0.04em] text-ink-muted uppercase">
                                  Profil wysokościowy •{' '}
                                  <span className="font-semibold text-ink">
                                    {day.elevationRange}
                                  </span>
                                </div>
                                <button
                                  type="button"
                                  onClick={() => setZoomedElevation(day)}
                                  className="inline-flex items-center gap-1.5 font-ui text-[13px] font-semibold text-plum-dark transition-colors hover:text-ink"
                                >
                                  <Maximize2 className="h-3.5 w-3.5" />
                                  Powiększ
                                </button>
                              </div>
                              <button
                                type="button"
                                onClick={() => setZoomedElevation(day)}
                                aria-label={`Powiększ profil wysokościowy: ${day.title}`}
                                className="block w-full cursor-zoom-in"
                              >
                                <img
                                  src={day.elevationSvg}
                                  alt={`Profil wysokościowy — ${day.title}`}
                                  loading="lazy"
                                  className="h-auto w-full"
                                />
                              </button>
                            </div>
                          )}

                          <button
                            type="button"
                            onClick={() => onToggleDay(day.dayNumber)}
                            className="mt-4 inline-flex items-center gap-1 font-ui text-[13px] font-semibold text-ink-muted transition-colors hover:text-ink"
                          >
                            Zwiń opis dnia
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* OPPOSING MEDIA SIDE */}
                <div
                  className={`col-start-2 min-w-0 lg:row-start-1 ${
                    isEven ? 'lg:col-start-3' : 'lg:col-start-1'
                  } ${isOpen ? 'mt-5 lg:mt-0' : 'hidden lg:block'}`}
                >
                  {isOpen ? (
                    <figure className="overflow-hidden">
                      <div className="aspect-[4/3] w-full overflow-hidden bg-lilac-tint">
                        <img
                          src={day.image}
                          alt={day.imageCaption}
                          loading="lazy"
                          className="h-full w-full object-cover object-center transition-transform duration-1000 ease-out hover:scale-[1.03]"
                        />
                      </div>
                      <figcaption className="mt-2.5 font-editorial text-[14px] font-normal text-ink-muted">
                        {day.imageCaption}
                      </figcaption>
                    </figure>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onToggleDay(day.dayNumber)}
                      className={`group flex w-full items-center gap-4 border-t-2 border-hairline pt-4 text-left transition-colors hover:border-plum-accent ${
                        isEven ? '' : 'flex-row-reverse text-right'
                      }`}
                    >
                      <div className="h-20 w-28 shrink-0 overflow-hidden bg-lilac-tint">
                        <img
                          src={day.image}
                          alt={day.imageCaption}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="font-ui text-[14px] font-semibold text-ink">
                          {day.shortRoute}
                        </p>
                        {day.elevationRange ? (
                          <p className="mt-0.5 font-editorial text-[13px] font-normal text-ink-muted">
                            Profil: {day.elevationRange}
                          </p>
                        ) : (
                          <p className="mt-0.5 font-editorial text-[13px] font-normal text-ink-muted">
                            {day.meals}
                          </p>
                        )}
                        <p className="mt-1.5 font-ui text-[13px] font-semibold text-plum-dark group-hover:underline">
                          Rozwiń szczegóły etapu
                        </p>
                      </div>
                    </button>
                  )}
                </div>
              </li>
            );
          })}
        </ol>

        {/* Daily Hourly Rhythm Timeline (=> dni / czas) — crisp pure white block with hairline frame */}
        <div
          id="rytm-dnia"
          className="mt-16 scroll-mt-28 border-t-2 border-ink pt-12 lg:mt-24 lg:scroll-mt-32 lg:pt-14"
        >
          <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
            <div>
              <h3 className="gg-display-title text-[2.5rem] text-ink sm:text-[3.2rem]">
                Przykładowy rytm dnia
              </h3>
              <p className="mt-2 font-editorial text-[16px] font-normal text-ink-soft">
                Spokojne poranki, 3–6 godzin jazdy z przerwami na zwiedzanie i wspólne wieczory.
              </p>
            </div>
            <span className="font-ui text-[14px] font-semibold tracking-[0.12em] text-plum-dark uppercase">
              08:00 – 21:00
            </span>
          </div>

          {/* Strictly chronological: 1-col vertical rail on <lg, 6-col dot-to-dot horizontal rail on >=lg */}
          <ol className="relative mt-10 grid grid-cols-1 gap-7 lg:grid-cols-6 lg:gap-5">
            {tripData.hourlySchedule.map((slot, idx) => {
              const isLastSlot = idx === tripData.hourlySchedule.length - 1;
              return (
                <li key={slot.time} className="relative min-w-0 pl-8 lg:pl-0">
                  {/* Vertical connecting line on mobile/tablet — omitted on final item */}
                  {!isLastSlot && (
                    <span
                      aria-hidden="true"
                      className="absolute top-4 bottom-[-1.75rem] left-[7px] w-[2px] bg-hairline lg:hidden"
                    />
                  )}
                  {/* Horizontal connecting line on desktop — connects dot-to-dot and stops cleanly at 21:00 */}
                  {!isLastSlot && (
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute top-[11px] right-[-1.25rem] left-6 hidden h-[2px] bg-hairline lg:block"
                    />
                  )}
                  {/* Milestone dot */}
                  <span
                    aria-hidden="true"
                    className="absolute top-1.5 left-0 h-4 w-4 rounded-full border-2 border-plum-dark bg-white lg:relative lg:top-0 lg:mb-4 lg:block lg:h-6 lg:w-6"
                  />
                  <p className="font-hero text-[20px] font-extrabold tracking-tight text-plum-dark">
                    {slot.time}
                  </p>
                  <p className="mt-1 font-ui text-[16px] leading-snug font-semibold text-ink">
                    {slot.label}
                  </p>
                  <p className="mt-1.5 font-editorial text-[14.5px] leading-[1.6] font-normal text-ink-soft">
                    {slot.description}
                  </p>
                </li>
              );
            })}
          </ol>
        </div>
      </div>

      {/* Elevation Profile Lightbox Modal */}
      {zoomedElevation && zoomedElevation.elevationSvg && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Powiększony profil wysokościowy — ${zoomedElevation.title}`}
          onClick={() => setZoomedElevation(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-xs sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-5xl overflow-auto bg-white p-5 sm:p-8"
          >
            <div className="mb-5 flex items-start justify-between gap-4 border-b border-hairline pb-4">
              <div className="min-w-0">
                <p className="font-ui text-[14px] font-semibold tracking-[0.08em] text-plum-dark uppercase">
                  Etap {zoomedElevation.stageNumber} • {zoomedElevation.distanceKm} km •{' '}
                  {zoomedElevation.elevationGainM} hm
                </p>
                <h3 className="mt-1 font-hero text-2xl font-extrabold text-ink uppercase sm:text-[28px]">
                  {zoomedElevation.title}
                </h3>
                <p className="mt-0.5 font-editorial text-[16px] font-normal text-ink-muted">
                  Zakres wysokości: {zoomedElevation.elevationRange}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setZoomedElevation(null)}
                aria-label="Zamknij podgląd profilu"
                className="flex h-10 w-10 shrink-0 items-center justify-center border border-hairline text-ink transition-colors hover:bg-ink hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <img
              src={zoomedElevation.elevationSvg}
              alt={`Profil wysokościowy — ${zoomedElevation.title}`}
              className="h-auto w-full"
            />
          </div>
        </div>
      )}
    </section>
  );
}
