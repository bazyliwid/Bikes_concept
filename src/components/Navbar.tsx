import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { tripData } from '../data/trip';

const navLinks = [
  { id: 'o-wyprawie', href: '#o-wyprawie', label: 'O wyprawie' },
  { id: 'co-cie-czeka', href: '#co-cie-czeka', label: 'Co Cię czeka' },
  { id: 'program', href: '#program', label: 'Program' },
  { id: 'mapa', href: '#mapa', label: 'Mapa' },
  { id: 'przewodnik', href: '#przewodnik', label: 'Przewodnik' },
  { id: 'galeria', href: '#galeria', label: 'Galeria' },
  { id: 'faq', href: '#faq', label: 'FAQ' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Scroll-spy active section tracking (Sport Adventure + Go Girl active underline behavior)
  useEffect(() => {
    const sectionIds = navLinks.map((l) => l.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.25, 0.5] },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-hairline bg-white/96 text-ink shadow-[0_2px_16px_rgba(24,24,29,0.06)] backdrop-blur-sm'
          : 'bg-lilac-section/96 text-ink backdrop-blur-xs'
      }`}
    >
      <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-2 px-4 py-3 sm:gap-4 sm:px-6 sm:py-3.5 lg:px-7 lg:py-4 2xl:px-10">
        <a
          href="#top"
          aria-label={`${tripData.brandName} — ${tripData.title}`}
          className="group flex shrink-0 items-center gap-2.5 transition-opacity hover:opacity-85 sm:gap-3.5"
        >
          <img
            src={tripData.brandLogo}
            alt={tripData.brandName}
            width={640}
            height={426}
            className="h-[58px] w-auto object-contain sm:h-[68px] lg:h-[74px]"
          />
          <span
            aria-hidden="true"
            className="h-8 w-px bg-plum-dark/25 sm:h-10 lg:hidden xl:block"
          />
          <span className="font-display text-[20px] tracking-[0.06em] text-ink uppercase sm:text-[26px] lg:hidden xl:inline xl:text-[24px] 2xl:text-[28px] 2xl:tracking-[0.08em]">
            Beskidy <span className="text-plum-dark">&amp;</span> Velo Soła
          </span>
        </a>

        <nav aria-label="Nawigacja główna" className="hidden items-center gap-4 lg:flex xl:gap-5 2xl:gap-6">
          {navLinks.map((link) => {
            const isActive = activeId === link.id;
            return (
              <a
                key={link.href}
                href={link.href}
                className={`relative whitespace-nowrap py-1 font-editorial text-[14px] tracking-[0.06em] uppercase transition-colors 2xl:text-[15px] 2xl:tracking-[0.08em] ${
                  isActive
                    ? 'font-semibold text-ink after:absolute after:inset-x-0 after:-bottom-0.5 after:h-[2px] after:bg-plum-dark'
                    : 'font-medium text-ink-soft hover:text-ink'
                }`}
              >
                {link.label}
              </a>
            );
          })}
          <a
            href="#rezerwacja"
            className="ml-1.5 whitespace-nowrap bg-ink px-4 py-3 font-hero text-[14px] font-extrabold tracking-[0.08em] text-white uppercase transition-colors hover:bg-plum-dark xl:px-5 2xl:text-[15px]"
          >
            Zarezerwuj
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Zamknij menu' : 'Otwórz menu'}
          aria-expanded={mobileOpen}
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center text-ink lg:hidden"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div className="border-t border-hairline bg-white px-6 pb-8 pt-4 text-ink lg:hidden">
          <nav aria-label="Menu mobilne" className="flex flex-col space-y-3">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`border-b border-hairline/70 pb-3.5 font-editorial text-[16px] tracking-[0.1em] uppercase transition-colors ${
                  activeId === link.id ? 'font-semibold text-plum-dark' : 'font-medium text-ink'
                }`}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#rezerwacja"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-block bg-ink px-6 py-4 text-center font-hero text-[16px] font-extrabold tracking-[0.1em] text-white uppercase"
            >
              Zarezerwuj miejsce
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
