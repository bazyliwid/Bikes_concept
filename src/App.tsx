import { useCallback, useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { IntroSection } from './components/IntroSection';
import { HighlightsSection } from './components/HighlightsSection';
import { ExperienceStripSection } from './components/ExperienceStripSection';
import { ProgramTimelineSection } from './components/ProgramTimelineSection';
import { RouteMapSection } from './components/RouteMapSection';
import { AttractionsConceptSection } from './components/AttractionsConceptSection';
import { TourGuideSection } from './components/TourGuideSection';
import { GallerySection } from './components/GallerySection';
import { BookingSection } from './components/BookingSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { tripData } from './data/trip';

export default function App() {
  // Start with Day 2 (first riding stage with elevation SVG) open so users immediately see the timeline detail
  const [expandedDays, setExpandedDays] = useState<number[]>([2]);
  const [highlightedDay, setHighlightedDay] = useState<number | null>(null);

  // Support direct deep-linking to section anchors (e.g. #program, #mapa, #dzien-4, #faq) after React mount
  useEffect(() => {
    const scrollToHash = () => {
      const hash = window.location.hash.replace(/^#/, '');
      if (!hash) return;

      const dayMatch = /^dzien-(\d+)$/.exec(hash);
      if (dayMatch) {
        const dayNum = Number(dayMatch[1]);
        setExpandedDays((prev) => (prev.includes(dayNum) ? prev : [...prev, dayNum]));
        setHighlightedDay(dayNum);
      }

      window.requestAnimationFrame(() => {
        const target = document.getElementById(hash);
        if (target) {
          target.scrollIntoView({ behavior: 'auto', block: 'start' });
        }
      });
    };

    scrollToHash();
    window.addEventListener('hashchange', scrollToHash);
    return () => window.removeEventListener('hashchange', scrollToHash);
  }, []);

  const handleToggleDay = useCallback((dayNumber: number) => {
    setExpandedDays((prev) =>
      prev.includes(dayNumber) ? prev.filter((n) => n !== dayNumber) : [...prev, dayNumber],
    );
  }, []);

  const handleExpandAll = useCallback(() => {
    setExpandedDays(tripData.days.map((d) => d.dayNumber));
  }, []);

  const handleCollapseAll = useCallback(() => {
    setExpandedDays([]);
  }, []);

  const handleSelectDayFromMap = useCallback((dayNumber: number) => {
    setExpandedDays((prev) => (prev.includes(dayNumber) ? prev : [...prev, dayNumber]));
    setHighlightedDay(dayNumber);
    const el = document.getElementById(`dzien-${dayNumber}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    window.setTimeout(() => {
      setHighlightedDay((cur) => (cur === dayNumber ? null : cur));
    }, 2400);
  }, []);

  return (
    <div className="min-h-screen overflow-x-clip bg-white text-ink">
      <Navbar />
      <main>
        <HeroSection />
        <IntroSection />
        <HighlightsSection />
        <ExperienceStripSection />
        <ProgramTimelineSection
          expandedDays={expandedDays}
          onToggleDay={handleToggleDay}
          onExpandAll={handleExpandAll}
          onCollapseAll={handleCollapseAll}
          highlightedDay={highlightedDay}
        />
        <RouteMapSection onSelectDayFromMap={handleSelectDayFromMap} />
        <AttractionsConceptSection />
        <TourGuideSection />
        <GallerySection />
        <BookingSection />
        <FaqSection />
      </main>
      <Footer />
    </div>
  );
}
