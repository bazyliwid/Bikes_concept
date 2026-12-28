import { useEffect, useState } from 'react';
import { ArrowUpRight, MapPin, Maximize2, Mountain, Route, X } from 'lucide-react';
import { tripData } from '../data/trip';

interface RouteMapSectionProps {
  onSelectDayFromMap: (dayNumber: number) => void;
}

export function RouteMapSection({ onSelectDayFromMap }: RouteMapSectionProps) {
  const ridingStages = tripData.days.filter((d) => Boolean(d.stageNumber));
  const [selectedDayNum, setSelectedDayNum] = useState<number>(ridingStages[0]?.dayNumber ?? 2);
  const [modalMode, setModalMode] = useState<'map' | 'elevation' | null>(null);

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
    <section id="mapa" className="gg-section scroll-mt-16 bg-lilac-section">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="min-w-0">
            <h2 className="gg-display-title text-[3rem] text-ink sm:text-[4.6rem]">
              Mapa trasy i etapy
            </h2>
            <p className="mt-2 max-w-xl font-editorial text-[15px] leading-relaxed font-light text-ink-soft sm:text-[16px]">
              Pętla przez Podbeskidzie, Beskid Śląski, Żywiecki i Mały ({tripData.totalDistanceKm} km
              / {tripData.totalElevationM} m przewyższeń). Wybierz etap poniżej, aby podejrzeć jego
              profil wysokościowy lub przejść prosto do opisu dnia.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setModalMode('map')}
            className="inline-flex shrink-0 items-center gap-2 self-start bg-ink px-6 py-3.5 font-hero text-[14px] font-extrabold tracking-[0.08em] text-white uppercase transition-colors hover:bg-plum-dark md:self-auto"
          >
            <Maximize2 className="h-4 w-4" />
            Powiększ mapę
          </button>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Map Viewport Container — clean swap slot for Stage 5 interactive Komoot / Leaflet+GPX map */}
          <div className="min-w-0 lg:col-span-6">
            <div className="relative overflow-hidden border border-ink/15 bg-white">
              <button
                type="button"
                onClick={() => setModalMode('map')}
                aria-label="Powiększ mapę trasy Beskidy & Velo Soła"
                className="group relative block w-full cursor-zoom-in text-left"
              >
                <img
                  src={tripData.routeMapImage}
                  alt="Mapa pętli Beskidy & Velo Soła (Komoot)"
                  loading="lazy"
                  className="h-auto w-full object-cover transition-transform duration-700 group-hover:scale-[1.015]"
                />
                <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 bg-ink/85 px-3.5 py-2 font-ui text-xs font-medium text-white sm:right-4 sm:bottom-4">
                  <Maximize2 className="h-3.5 w-3.5" />
                  Kliknij, aby powiększyć
                </span>
              </button>
            </div>

            {/* Numbered map pins legend — synced with active stage */}
            <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 font-ui text-[13px] text-ink">
              {tripData.routePins.map((pin) => {
                const pinActive =
                  activeStage.dayNumber === pin.dayNumber ||
                  (pin.number === '4–5' && (activeStage.dayNumber === 5 || activeStage.dayNumber === 6));
                return (
                  <button
                    key={pin.number}
                    type="button"
                    onClick={() => setSelectedDayNum(pin.dayNumber)}
                    className={`inline-flex items-center gap-2 border-b pb-0.5 transition-colors ${
                      pinActive
                        ? 'border-ink font-semibold text-ink'
                        : 'border-transparent text-ink-soft hover:text-ink'
                    }`}
                  >
                    <span
                      className="inline-flex h-5 min-w-5 items-center justify-center rounded-full px-1 text-[10px] font-bold text-white"
                      style={{ backgroundColor: pin.colorHex }}
                    >
                      {pin.number}
                    </span>
                    <span>{pin.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Interactive Stage Switcher + Active Stage Profile Companion */}
          <div className="min-w-0 space-y-6 lg:col-span-6">
            <div className="divide-y divide-ink/12 border-y border-ink/20 bg-white">
              {ridingStages.map((stage) => {
                const isSelected = stage.dayNumber === activeStage.dayNumber;
                return (
                  <button
                    key={stage.dayNumber}
                    type="button"
                    onClick={() => setSelectedDayNum(stage.dayNumber)}
                    className={`flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left transition-colors sm:px-5 sm:py-4 ${
                      isSelected ? 'bg-ink text-white' : 'bg-white text-ink hover:bg-lilac-tint'
                    }`}
                  >
                    <div className="flex min-w-0 flex-1 items-center gap-3">
                      <span
                        className="h-3 w-3 shrink-0 rounded-full"
                        style={{ backgroundColor: stage.routeColor ?? '#6C5199' }}
                      />
                      <div className="min-w-0 flex-1">
                        <p
                          className={`font-ui text-[11px] font-semibold tracking-[0.1em] uppercase ${
                            isSelected ? 'text-lilac-section' : 'text-plum-dark'
                          }`}
                        >
                          Etap {stage.stageNumber} • Dzień {stage.dayNumber}
                        </p>
                        <p className="font-hero text-[16px] leading-snug font-extrabold uppercase sm:text-[18px]">
                          {stage.shortRoute}
                        </p>
                      </div>
                    </div>

                    <div
                      className={`shrink-0 text-right font-ui text-[12px] sm:text-[13px] ${
                        isSelected ? 'text-white/90' : 'text-ink-soft'
                      }`}
                    >
                      <span className="font-semibold">{stage.distanceKm} km</span>
                      <span className="mx-1 opacity-50">/</span>
                      <span>{stage.elevationGainM} hm</span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Active stage detail + zoomable elevation profile preview */}
            {activeStage && (
              <div className="border border-ink/15 bg-white p-5 sm:p-6">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="inline-flex items-center gap-1.5 font-ui text-xs font-semibold tracking-[0.1em] text-plum-dark uppercase">
                      <MapPin className="h-3.5 w-3.5" />
                      Podgląd etapu {activeStage.stageNumber}
                    </p>
                    <h3 className="mt-1 font-hero text-xl font-extrabold text-ink uppercase sm:text-2xl">
                      {activeStage.shortRoute}
                    </h3>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectDayFromMap(activeStage.dayNumber)}
                    className="inline-flex shrink-0 items-center gap-1.5 border-b-2 border-ink pb-0.5 font-ui text-[13px] font-semibold text-ink transition-colors hover:border-plum-accent hover:text-plum-dark"
                  >
                    Pełny opis dnia
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </div>

                <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 font-ui text-[13px] text-ink-soft">
                  <span className="inline-flex items-center gap-1.5">
                    <Route className="h-3.5 w-3.5 text-plum-accent" />
                    {activeStage.distanceKm} km
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Mountain className="h-3.5 w-3.5 text-plum-accent" />
                    {activeStage.elevationGainM} m przewyższenia ({activeStage.elevationRange})
                  </span>
                </div>

                {activeStage.elevationSvg && (
                  <div className="mt-4 border-t border-hairline pt-4">
                    <button
                      type="button"
                      onClick={() => setModalMode('elevation')}
                      aria-label={`Powiększ profil wysokościowy: ${activeStage.title}`}
                      className="group relative block w-full cursor-zoom-in"
                    >
                      <img
                        src={activeStage.elevationSvg}
                        alt={`Profil wysokościowy — ${activeStage.title}`}
                        className="h-auto w-full"
                      />
                      <span className="mt-1 inline-flex items-center gap-1 font-ui text-[11px] font-medium text-ink-muted transition-colors group-hover:text-plum-dark">
                        <Maximize2 className="h-3 w-3" />
                        Kliknij profil, aby powiększyć
                      </span>
                    </button>
                  </div>
                )}

                <p className="mt-3 font-editorial text-[14px] leading-relaxed font-light text-ink-soft">
                  {activeStage.highlight}
                </p>
              </div>
            )}
          </div>
        </div>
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
                <h3 className="font-hero text-xl font-extrabold text-ink uppercase sm:text-2xl">
                  {modalMode === 'map' ? `Mapa trasy: ${tripData.title}` : activeStage.title}
                </h3>
                <p className="font-editorial text-xs font-light text-ink-muted">
                  {modalMode === 'map'
                    ? `6 etapów • ${tripData.totalDistanceKm} km • ${tripData.totalElevationM} m przewyższeń (Komoot)`
                    : `Etap ${activeStage.stageNumber} • ${activeStage.distanceKm} km • ${activeStage.elevationGainM} hm (${activeStage.elevationRange})`}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setModalMode(null)}
                aria-label="Zamknij podgląd"
                className="flex h-10 w-10 shrink-0 items-center justify-center border border-hairline text-ink transition-colors hover:bg-ink hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {modalMode === 'map' ? (
              <img
                src={tripData.routeMapImage}
                alt="Powiększona mapa trasy Beskidy & Velo Soła"
                className="mx-auto h-auto max-h-[76vh] w-auto object-contain"
              />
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
