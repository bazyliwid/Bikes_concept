import { useState } from 'react';
import { tripData } from '../data/trip';

const visualStops = [
  {
    id: 'ustron',
    title: 'Ustroń i dolina Jaszowca',
    caption: 'Modernistyczne domy wypoczynkowe i bulwary WTR',
    backDetails:
      'Pierwszy nocleg na trasie po 65 km jazdy przez Pszczynę, Goczałkowice i koronę Śląskiego Morza. Zaciszna, leśna dolina u stóp Wielkiej Czantorii i Równicy.',
    image: '/images/gallery/photo-10.jpg',
  },
  {
    id: 'wisla',
    title: 'Wisła Czarne i Kubalonka',
    caption: 'Zameczek Prezydenta RP i górskie serpentyny',
    backDetails:
      'Podjazd serpentynami na Kubalonkę (761 m n.p.m.) obok Jeziora Czerniańskiego, a następnie zjazd w otwarte hale Beskidzkiej Trójwsi i panorama z Ochodzitej.',
    image: '/images/gallery/photo-05.jpg',
  },
  {
    id: 'trojwies',
    title: 'Trójwieś i Jeleśnia',
    caption: 'Regionalne drewniane karczmy i góralska kuchnia',
    backDetails:
      'Przystanki na regenerację w historycznych karczmach z tradycyjną architekturą zrębową — idealny moment na kwaśnicę, placki po góralsku i chwilę wytchnienia.',
    image: '/images/gallery/photo-07.jpg',
  },
  {
    id: 'zywiec',
    title: 'Żywiec i Kaskady Soły',
    caption: 'Dwie noce w stolicy regionu i Muzeum Browaru',
    backDetails:
      'Dwudniowa baza w Żywcu (bez pakowania walizek!): czas na Pałac Habsburgów, pętlę przez Koszarawę, degustację w Browarze z 1856 r. i wyjazd na Górę Żar.',
    image: '/images/gallery/photo-15.jpg',
  },
];

export function AttractionsConceptSection() {
  const [flippedIds, setFlippedIds] = useState<string[]>([]);

  const toggleFlip = (id: string) => {
    setFlippedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  return (
    <div className="bg-white">
      {/* Koncepcja i Noclegi — Pure white alternating after lilac RouteMap, mirrors Go Girl's interactive flip-boxes */}
      <section
        id="koncepcja"
        className="gg-section scroll-mt-[84px] bg-white sm:scroll-mt-[96px] lg:scroll-mt-[106px]"
      >
        <div className="mx-auto grid max-w-[1280px] items-center gap-12 px-5 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-10">
          <div className="min-w-0 lg:col-span-5">
            <h2 className="gg-display-title text-[3.2rem] text-ink sm:text-[4.6rem]">
              Koncepcja i noclegi
            </h2>

            <p className="mt-6 font-editorial text-[18px] leading-[1.65] font-normal text-ink sm:text-[19px]">
              Wyjazd w trybie wędrownym — zmieniamy miejsca noclegowe wzdłuż beskidzkiej pętli,
              a Twój bagaż każdego dnia podróżuje busem wsparcia.
            </p>

            <ul className="mt-8 space-y-4 border-t border-hairline pt-7 font-editorial text-[16px] leading-[1.65] font-normal text-ink-soft sm:text-[17px]">
              {tripData.conceptPoints.map((point) => (
                <li key={point} className="flex gap-3.5">
                  <span className="mt-2.5 h-1.5 w-1.5 shrink-0 bg-plum-accent" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid min-w-0 grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-7">
            {visualStops.map((stop) => {
              const isFlipped = flippedIds.includes(stop.id);
              return (
                <button
                  key={stop.id}
                  type="button"
                  onClick={() => toggleFlip(stop.id)}
                  aria-expanded={isFlipped}
                  className="group relative h-[310px] w-full overflow-hidden rounded-[28px] bg-ink text-left sm:h-[345px]"
                >
                  <img
                    src={stop.image}
                    alt={stop.title}
                    loading="lazy"
                    className={`h-full w-full object-cover object-center transition-transform duration-1000 ease-out ${
                      isFlipped ? 'scale-105' : 'group-hover:scale-105'
                    }`}
                  />
                  <div
                    className={`absolute inset-0 transition-colors duration-500 ${
                      isFlipped
                        ? 'bg-ink/86'
                        : 'bg-gradient-to-t from-black/80 via-black/25 to-transparent group-hover:bg-ink/82'
                    }`}
                  />

                  {/* Front face (default) */}
                  <div
                    className={`absolute inset-x-0 bottom-0 p-6 text-white transition-opacity duration-300 ${
                      isFlipped ? 'opacity-0' : 'opacity-100 group-hover:opacity-0'
                    }`}
                  >
                    <p className="font-ui text-[19px] leading-snug font-semibold">{stop.title}</p>
                    <p className="mt-1.5 font-editorial text-[14px] leading-snug font-normal text-white/90">
                      {stop.caption}
                    </p>
                  </div>

                  {/* Back reveal face (hover on desktop / tap on mobile, mirrors Go Girl flip-box) */}
                  <div
                    className={`absolute inset-0 flex flex-col justify-between p-6 text-white transition-opacity duration-300 ${
                      isFlipped ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                    }`}
                  >
                    <p className="font-ui text-[19px] leading-snug font-semibold text-lilac-section">
                      {stop.title}
                    </p>
                    <p className="font-editorial text-[15px] leading-[1.58] font-normal text-white/95">
                      {stop.backDetails}
                    </p>
                    <span className="font-ui text-[12px] tracking-[0.12em] text-white/80 uppercase">
                      {isFlipped ? 'Dotknij, aby wrócić' : 'Szczegóły przystanku'}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Attractions Showcase — Pure White with clean editorial divider */}
      <section
        id="atrakcje"
        className="scroll-mt-[84px] border-t border-hairline bg-white py-20 sm:scroll-mt-[96px] lg:scroll-mt-[106px] lg:py-28"
      >
        <div className="mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-6 border-b border-hairline pb-10 md:flex-row md:items-end">
            <h2 className="gg-display-title text-[3.2rem] text-ink sm:text-[4.5rem]">
              Atrakcje na trasie
            </h2>
            <p className="max-w-md font-editorial text-[16px] leading-relaxed font-normal text-ink-soft sm:text-[17px]">
              Od zabytkowej Pszczyny i Śląskiego Morza po przełęcze Kubalonka, Góra Żar i Salmopol.
            </p>
          </div>

          <ol className="mt-10 grid gap-x-12 gap-y-0 md:grid-cols-2">
            {tripData.attractions.map((attraction, idx) => (
              <li
                key={attraction}
                className="flex min-w-0 items-baseline gap-5 border-b border-hairline/80 py-5"
              >
                <span className="shrink-0 font-display text-[26px] tracking-wider text-plum-accent">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span className="font-editorial text-[16px] leading-[1.55] font-normal text-ink-soft sm:text-[17px]">
                  {attraction}
                </span>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </div>
  );
}
