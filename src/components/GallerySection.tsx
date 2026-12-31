import { useCallback, useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { tripData } from '../data/trip';

export function GallerySection() {
  const photos = tripData.gallery;
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const openPhoto = useCallback((index: number) => {
    setActiveIndex(index);
  }, []);

  const closeLightbox = useCallback(() => {
    setActiveIndex(null);
  }, []);

  const showPrev = useCallback(() => {
    setActiveIndex((prev) => {
      if (prev === null) return null;
      return (prev - 1 + photos.length) % photos.length;
    });
  }, [photos.length]);

  const showNext = useCallback(() => {
    setActiveIndex((prev) => {
      if (prev === null) return null;
      return (prev + 1) % photos.length;
    });
  }, [photos.length]);

  useEffect(() => {
    if (activeIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      else if (e.key === 'ArrowLeft') showPrev();
      else if (e.key === 'ArrowRight') showNext();
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeIndex, closeLightbox, showNext, showPrev]);

  const activePhoto = activeIndex !== null ? photos[activeIndex] : null;

  return (
    <section
      id="galeria"
      className="scroll-mt-[84px] bg-white pt-20 pb-4 sm:scroll-mt-[96px] lg:scroll-mt-[106px] lg:pt-28"
    >
      {/* Editorial header matching Go Girl's "TAK BYŁO NA OSTATNIEJ EDYCJI" */}
      <div className="mx-auto max-w-[1280px] px-5 pb-10 sm:px-6 lg:px-10 lg:pb-12">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <h2 className="gg-display-title text-[3.3rem] text-ink sm:text-[4.7rem]">
            Galeria z trasy
          </h2>
          <p className="max-w-md font-editorial text-[16px] leading-relaxed font-normal text-ink-soft sm:text-[17px]">
            Kadry z beskidzkich etapów: Velo Soła, Ustroń, Zameczek w Wiśle Czarnem, Żywiec i górskie
            przełęcze. Kliknij zdjęcie, aby otworzyć pełny podgląd.
          </p>
        </div>
      </div>

      {/* Full-bleed stretched 4-col / 2-col / 1-col grid with exact Go Girl 10px gap & 3:2 ratio */}
      <div className="grid w-full grid-cols-1 gap-[10px] bg-white px-[10px] sm:grid-cols-2 lg:grid-cols-4">
        {photos.map((photo, index) => (
          <button
            key={photo.id}
            type="button"
            onClick={() => openPhoto(index)}
            aria-label={`Otwórz zdjęcie ${index + 1} z ${photos.length}: ${photo.caption}`}
            className="group relative aspect-[3/2] w-full overflow-hidden bg-ink text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-plum-dark"
          >
            <img
              src={photo.src}
              alt={photo.caption}
              loading="lazy"
              className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            />
            {/* Go Girl #c0be073 hover overlay: darkens to rgba(0,0,0,0.5) & fades in caption */}
            <div className="absolute inset-0 flex flex-col justify-end bg-black/0 p-5 text-white transition-colors duration-500 group-hover:bg-black/58 group-focus-visible:bg-black/58">
              <div className="translate-y-2 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
                <p className="font-ui text-[12px] font-semibold tracking-[0.14em] text-lilac-section uppercase">
                  {photo.location}
                </p>
                <p className="mt-1 font-editorial text-[15px] leading-snug font-normal text-white">
                  {photo.caption}
                </p>
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* Keyboard-accessible Fullscreen Lightbox */}
      {activePhoto && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Podgląd zdjęcia ${activeIndex + 1} z ${photos.length}`}
          onClick={closeLightbox}
          className="fixed inset-0 z-50 flex flex-col justify-between bg-black/92 p-4 text-white backdrop-blur-xs sm:p-6"
        >
          {/* Lightbox Top Bar */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4"
          >
            <p className="font-ui text-[14px] font-medium tracking-[0.14em] text-white/90 uppercase">
              {String(activeIndex + 1).padStart(2, '0')} / {String(photos.length).padStart(2, '0')}
              <span className="mx-2.5 text-white/45">•</span>
              <span className="text-lilac-section">{activePhoto.location}</span>
            </p>
            <button
              type="button"
              onClick={closeLightbox}
              aria-label="Zamknij galerię"
              className="flex h-10 w-10 items-center justify-center border border-white/25 text-white transition-colors hover:bg-white hover:text-ink"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Lightbox Center Image + Prev/Next Controls */}
          <div className="relative mx-auto my-4 flex w-full max-w-6xl flex-1 items-center justify-center">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                showPrev();
              }}
              aria-label="Poprzednie zdjęcie"
              className="absolute left-0 z-10 flex h-12 w-12 items-center justify-center border border-white/25 bg-black/50 text-white transition-colors hover:bg-white hover:text-ink sm:left-2"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>

            <figure
              onClick={(e) => e.stopPropagation()}
              className="flex max-h-[76vh] max-w-[85vw] flex-col items-center sm:max-w-[78vw]"
            >
              <img
                src={activePhoto.src}
                alt={activePhoto.caption}
                className="max-h-[70vh] w-auto max-w-full object-contain"
              />
            </figure>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                showNext();
              }}
              aria-label="Następne zdjęcie"
              className="absolute right-0 z-10 flex h-12 w-12 items-center justify-center border border-white/25 bg-black/50 text-white transition-colors hover:bg-white hover:text-ink sm:right-2"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </div>

          {/* Lightbox Bottom Caption */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="mx-auto w-full max-w-3xl text-center"
          >
            <p className="font-editorial text-[15px] font-normal text-white/95 sm:text-[17px]">
              {activePhoto.caption}
            </p>
            <p className="mt-1.5 hidden font-ui text-[12px] tracking-[0.1em] text-white/70 uppercase sm:block">
              Nawigacja klawiaturą: ← / → oraz ESC
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
