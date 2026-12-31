import { ArrowUp } from 'lucide-react';
import { tripData } from '../data/trip';

const footerLinks = [
  { href: '#o-wyprawie', label: 'O wyprawie' },
  { href: '#program', label: 'Program' },
  { href: '#mapa', label: 'Mapa trasy' },
  { href: '#atrakcje', label: 'Atrakcje' },
  { href: '#przewodnik', label: 'Przewodnik' },
  { href: '#galeria', label: 'Galeria' },
  { href: '#rezerwacja', label: 'Rezerwacja' },
  { href: '#faq', label: 'FAQ' },
];

export function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className="mx-auto max-w-[1400px] px-5 py-14 sm:px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-6 border-b border-white/15 pb-10 lg:flex-row lg:items-end">
          <div>
            <p className="font-display text-[32px] tracking-[0.08em] uppercase">
              Beskidy <span className="text-lilac-section">&amp;</span> Velo Soła
            </p>
            <p className="mt-2 font-editorial text-[14.5px] font-normal text-white/85">
              <span className="whitespace-nowrap">{tripData.dateRange}</span>
              <span className="mx-2 text-white/45">•</span>
              <span className="whitespace-nowrap">{tripData.durationSummary}</span>
              <span className="mx-2 text-white/45">•</span>
              <span className="whitespace-nowrap">
                {tripData.totalDistanceKm}&nbsp;km / {tripData.totalElevationM}&nbsp;m przewyższeń
              </span>
            </p>
          </div>

          <nav aria-label="Nawigacja w stopce" className="flex flex-wrap gap-x-5 gap-y-2.5">
            {footerLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="whitespace-nowrap font-editorial text-[13px] font-normal tracking-[0.1em] text-white/85 uppercase transition-colors hover:text-lilac-section"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
          <p className="font-editorial text-[13.5px] font-normal text-white/75">
            Wyprawa rowerowa po Podbeskidziu, Beskidzie Śląskim, Żywieckim i Małym • Prowadzący:{' '}
            {tripData.guide.name}
          </p>

          <a
            href="#top"
            className="inline-flex items-center gap-2 font-ui text-[13px] font-medium tracking-[0.1em] text-white/90 uppercase transition-colors hover:text-lilac-section"
          >
            Na górę
            <ArrowUp className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
