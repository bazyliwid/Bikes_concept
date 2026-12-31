import { useEffect, useState } from 'react';
import { ArrowUpRight, ExternalLink, MapPin, Maximize2, Mountain, Route, X } from 'lucide-react';
import { tripData } from '../data/trip';

interface RouteMapSectionProps {
  onSelectDayFromMap: (dayNumber: number) => void;
}

export function RouteMapSection({ onSelectDayFromMap }: RouteMapSectionProps) {
  const ridingStages = tripData.days.filter((d) => Boolean(d.stageNumber));
  const [selectedDayNum, setSelectedDayNum] = useState<number>(ridingStages[0]?.dayNumber ?? 2);
  const [modalMode, setModalMode] = useState<'map' | 'elevation' | null>(null);
  const [mapLoaded, setMapLoaded] = useState(false);

  const activeStage =
    ridingStages.find((d) => d.dayNumber === selectedDayNum) ?? ridingStages[0];

  useEffect(() => {
    if (!modalMode) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setModalMode(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [modalMode]);

  return (
    <section
      id="mapa"
      className="gg-section scroll-mt-[84px] bg-lilac-section sm:scroll-mt-[96px] lg:scroll-mt-[106px]"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-6 lg:px-10">
        {/* Centered bilateral header matching Co Cię czeka?, Wyjazd poprowadzi & Zarezerwuj */}
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="gg-display-title text-[3.4rem] text-ink sm:text-[4.6rem]">
            Mapa trasy i etapy
          </h2>
          <p className="mt-3 font-editorial text-[16px] leading-relaxed font-normal text-ink-soft sm:text-[17px]">
            Pętla przez Podbeskidzie, Beskid Śląski, Żywiecki i Mały ({tripData.totalDistanceKm}&nbsp;km
            / {tripData.totalElevationM}&nbsp;m przewyższeń). Przybliżaj i przesuwaj interaktywną
            mapę Komoot lub kliknij dowolny etap, aby podejrzeć jego profil wysokościowy poniżej.
          </p>
        </div>

        {/* ROW 1: Strictly symmetrical 50 / 50 equal-height Map Card + 6-Stage Switcher Card */}
        <div className="mt-12 grid gap-6 lg:grid-cols-12 lg:items-stretch">
          {/* LEFT 6 COLS: Interactive Komoot Embed Map + synced pin legend & action strip */}
          <div className="flex min-w-0 flex-col border border-ink/15 bg-white lg:col-span-6">
            <div className="relative min-h-[440px] w-full flex-1 overflow-hidden bg-lilac-tint/30 sm:min-h-[520px] lg:min-h-[540px]">
              {!mapLoaded && (
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center p-6 text-center">
                  <span className="font-ui text-[13.5px] font-medium text-ink-muted">
                    Ładowanie interaktywnej mapy Komoot…
                  </span>
                </div>
              )}
              <iframe
                src={tripData.komootEmbedUrl}
                title={`Interaktywna mapa trasy ${tripData.title} (Komoot)`}
                loading="lazy"
                scrolling="no"
                allow="fullscreen"
                allowFullScreen
                onLoad={() => setMapLoaded(true)}
                className="absolute inset-0 h-full w-full border-0"
              />
            </div>

            {/* Synced pin legend integrated cleanly into the card footer */}
            <div className="flex flex-wrap items-center justify-center gap-x-3.5 gap-y-2 border-t border-hairline px-3.5 py-3 font-ui text-[13px] text-ink">
              {tripData.routePins.map((pin) => {
                const pinActive =
                  activeStage.dayNumber === pin.dayNumber ||
                  (pin.number === '4–5' &&
                    (activeStage.dayNumber === 5 || activeStage.dayNumber === 6));
                return (
                  <button
                    key={pin.number}
                    type="button"
                    onClick={() => setSelectedDayNum(pin.dayNumber)}
                    className={`inline-flex items-center gap-1.5 border-b pb-0.5 transition-colors ${
                      pinActive
                        ? 'border-ink font-semibold text-ink'
                        : 'border-transparent text-ink-soft hover:text-ink'
                    }`}
                  >
                    <span
                      className="inline-flex h-5.5 min-w-5.5 items-center justify-center rounded-full px-1 text-[11.5px] font-bold text-white"
                      style={{ backgroundColor: pin.colorHex }}
                    >
                      {pin.number}
                    </span>
                    <span>{pin.name}</span>
                  </button>
                );
              })}
            </div>

            {/* Map actions bar: fullscreen modal & direct Komoot collection link */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-hairline/70 bg-lilac-tint/35 px-4 py-2.5 font-ui text-[13px]">
              <button
                type="button"
                onClick={() => setModalMode('map')}
                className="inline-flex items-center gap-1.5 font-semibold text-ink transition-colors hover:text-plum-dark"
              >
                <Maximize2 className="h-3.5 w-3.5" />
                Powiększ mapę
              </button>
              <a
                href={tripData.komootCollectionUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-semibold text-plum-dark transition-colors hover:text-ink"
              >
                Otwórz w Komoot
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* RIGHT 6 COLS: Equal-height 6-Stage Switcher (each row stretches evenly via flex-1) */}
          <div className="flex min-w-0 flex-col divide-y divide-hairline border border-ink/15 bg-white lg:col-span-6">
            {ridingStages.map((stage) => {
              const isSelected = stage.dayNumber === activeStage.dayNumber;
              return (
                <button
                  key={stage.dayNumber}
                  type="button"
                  onClick={() => setSelectedDayNum(stage.dayNumber)}
                  className={`flex flex-1 items-center justify-between gap-3 px-5 py-4 text-left transition-colors sm:px-6 ${
                    isSelected ? 'bg-ink text-white' : 'bg-white text-ink hover:bg-lilac-tint'
                  }`}
                >
                  <div className="flex min-w-0 flex-1 items-center gap-3.5">
                    <span
                      className="h-3 w-3 shrink-0 rounded-full"
                      style={{ backgroundColor: stage.routeColor ?? '#6C5199' }}
                    />
                    <div className="min-w-0 flex-1">
                      <p
                        className={`font-ui text-[12px] font-semibold tracking-[0.1em] uppercase ${
                          isSelected ? 'text-lilac-section' : 'text-plum-dark'
                        }`}
                      >
                        Etap {stage.stageNumber} • Dzień {stage.dayNumber}
                      </p>
                      <p className="mt-0.5 font-hero text-[16.5px] leading-snug font-extrabold uppercase sm:text-[17.5px] 2xl:text-[18.5px]">
                        {stage.shortRoute}
                      </p>
                    </div>
                  </div>

                  <div
                    className={`shrink-0 whitespace-nowrap text-right font-ui text-[14px] ${
                      isSelected ? 'text-white/95' : 'text-ink-soft'
                    }`}
                  >
                    <span className="font-semibold">{stage.distanceKm}&nbsp;km</span>
                    <span className="mx-1.5 opacity-45">/</span>
                    <span>{stage.elevationGainM}&nbsp;hm</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* ROW 2: Full-width panoramic active-stage card spanning cleanly across all 12 columns */}
        {activeStage && (
          <div className="mt-6 border border-ink/15 bg-white p-6 sm:p-8">
            <div className="grid items-center gap-6 lg:grid-cols-12 lg:gap-10">
              {/* Stage metadata & direct jump to timeline */}
              <div className="min-w-0 lg:col-span-5">
                <p className="inline-flex items-center gap-1.5 font-ui text-[13px] font-semibold tracking-[0.1em] text-plum-dark uppercase">
                  <MapPin className="h-3.5 w-3.5" />
                  Profil wybranego etapu • Etap {activeStage.stageNumber}
                </p>

                <h3 className="mt-1.5 font-hero text-[24px] leading-tight font-extrabold text-ink uppercase sm:text-[28px]">
                  {activeStage.shortRoute}
                </h3>

                <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 font-ui text-[14px] font-semibold text-ink sm:text-[15px]">
                  <span className="inline-flex items-center gap-1.5">
                    <Route className="h-4 w-4 text-plum-accent" />
                    {activeStage.distanceKm}&nbsp;km
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Mountain className="h-4 w-4 text-plum-accent" />
                    {activeStage.elevationGainM}&nbsp;m przewyższenia
                  </span>
                </div>

                {activeStage.elevationRange && (
                  <p className="mt-1.5 font-editorial text-[14px] font-normal text-ink-muted">
                    Zakres wysokości: {activeStage.elevationRange}
                  </p>
                )}

                <p className="mt-4 font-editorial text-[15.5px] leading-relaxed font-normal text-ink-soft">
                  {activeStage.highlight}
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2">
                  <button
                    type="button"
                    onClick={() => onSelectDayFromMap(activeStage.dayNumber)}
                    className="inline-flex items-center gap-1.5 border-b-2 border-ink pb-0.5 font-ui text-[14px] font-semibold text-ink transition-colors hover:border-plum-accent hover:text-plum-dark"
                  >
                    Pełny opis w programie
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setModalMode('elevation')}
                    className="inline-flex items-center gap-1.5 font-ui text-[14px] font-semibold text-ink-muted transition-colors hover:text-plum-dark"
                  >
                    <Maximize2 className="h-3.5 w-3.5" />
                    Powiększ profil
                  </button>
                </div>
              </div>

              {/* Wide panoramic vector SVG elevation profile */}
              {activeStage.elevationSvg && (
                <div className="min-w-0 border-t border-hairline pt-5 lg:col-span-7 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
                  <button
                    type="button"
                    onClick={() => setModalMode('elevation')}
                    aria-label={`Powiększ profil wysokościowy: ${activeStage.title}`}
                    className="block w-full cursor-zoom-in"
                  >
                    <img
                      src={activeStage.elevationSvg}
                      alt={`Profil wysokościowy — ${activeStage.title}`}
                      className="h-auto w-full"
                    />
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Lightbox Modal for Map OR Active Stage Elevation Profile */}
      {modalMode && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={
            modalMode === 'map'
              ? 'Powiększona mapa trasy Beskidy & Velo Soła'
              : `Powiększony profil wysokościowy — ${activeStage.title}`
          }
          onClick={() => setModalMode(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-xs sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[92vh] w-full max-w-5xl overflow-auto bg-white p-4 sm:p-7"
          >
            <div className="mb-4 flex items-start justify-between gap-4 border-b border-hairline pb-3">
              <div className="min-w-0">
                <h3 className="font-hero text-2xl font-extrabold text-ink uppercase sm:text-[28px]">
                  {modalMode === 'map' ? `Mapa trasy: ${tripData.title}` : activeStage.title}
                </h3>
                <p className="mt-0.5 font-editorial text-[15px] font-normal text-ink-muted">
                  {modalMode === 'map'
                    ? `6 etapów • ${tripData.totalDistanceKm} km • ${tripData.totalElevationM} m przewyższeń (Komoot)`
                    : `Etap ${activeStage.stageNumber} • ${activeStage.distanceKm} km • ${activeStage.elevationGainM} hm (${activeStage.elevationRange})`}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-2.5">
                {modalMode === 'map' && (
                  <a
                    href={tripData.komootCollectionUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 items-center gap-1.5 border border-ink px-3.5 font-ui text-[13px] font-semibold text-ink transition-colors hover:bg-ink hover:text-white"
                  >
                    Otwórz w Komoot
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => setModalMode(null)}
                  aria-label="Zamknij podgląd"
                  className="flex h-10 w-10 shrink-0 items-center justify-center border border-hairline text-ink transition-colors hover:bg-ink hover:text-white"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            {modalMode === 'map' ? (
              <div className="relative h-[74vh] min-h-[420px] w-full overflow-hidden border border-hairline bg-lilac-tint/30">
                <iframe
                  src={tripData.komootEmbedUrl}
                  title={`Powiększona mapa trasy ${tripData.title} (Komoot)`}
                  scrolling="no"
                  allow="fullscreen"
                  allowFullScreen
                  className="h-full w-full border-0"
                />
              </div>
            ) : (
              activeStage.elevationSvg && (
                <img
                  src={activeStage.elevationSvg}
                  alt={`Profil wysokościowy — ${activeStage.title}`}
                  className="h-auto w-full"
                />
              )
            )}
          </div>
        </div>
      )}
    </section>
  );
}
