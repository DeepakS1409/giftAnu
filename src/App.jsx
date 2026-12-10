import React, { useEffect, useState } from 'react';
import { AmbientBackground } from './components/AmbientBackground';
import { CursorGlow } from './components/CursorGlow';
import { FinalSection } from './components/FinalSection';
import { FloatingControls } from './components/FloatingControls';
import { JourneySection } from './components/JourneySection';
import { LetterSection } from './components/LetterSection';
import { LoadingScreen } from './components/LoadingScreen';
import { MemorySection } from './components/MemorySection';
import { PromisesSection } from './components/PromisesSection';
import { SoruSection } from './components/SoruSection';
import { SpecialSection } from './components/SpecialSection';
import { WelcomeSection } from './components/WelcomeSection';
import { ambientAudio } from './utils/ambientAudio';

const SECTION_IDS = [
  'welcome',
  'memory',
  'special',
  'journey',
  'letter',
  'soru',
  'promises',
  'final',
];

export default function App() {
  const [loaded, setLoaded] = useState(false);
  const [hasEntered, setHasEntered] = useState(false);
  const [audioOn, setAudioOn] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [activeSection, setActiveSection] = useState('welcome');

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 700);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 420);

      const scrollMid = window.scrollY + window.innerHeight * 0.42;
      for (let i = SECTION_IDS.length - 1; i >= 0; i -= 1) {
        const el = document.getElementById(SECTION_IDS[i]);
        if (el && el.offsetTop <= scrollMid) {
          setActiveSection(SECTION_IDS[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [hasEntered]);

  const handleOpenSurprise = () => {
    setHasEntered(true);
    setTimeout(() => {
      const memoryEl = document.getElementById('memory');
      if (memoryEl) {
        memoryEl.scrollIntoView({ behavior: 'smooth' });
      }
    }, 280);
  };

  const handleReplay = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setTimeout(() => {
      setHasEntered(false);
    }, 700);
  };

  const handleToggleAudio = () => {
    const nextState = ambientAudio.toggle();
    setAudioOn(nextState);
  };

  return (
    <div className="app-root">
      <LoadingScreen isDone={loaded} />
      <AmbientBackground lit={hasEntered} />
      <CursorGlow />

      <FloatingControls
        audioOn={audioOn}
        onToggleAudio={handleToggleAudio}
        showScrollTop={showScrollTop}
        activeSection={activeSection}
        hasEntered={hasEntered}
      />

      <main>
        <WelcomeSection
          onOpenSurprise={handleOpenSurprise}
          hasEntered={hasEntered}
        />

        {hasEntered && (
          <div className="main-story">
            <MemorySection />
            <SpecialSection />
            <JourneySection />
            <LetterSection />
            <SoruSection />
            <PromisesSection />
            <FinalSection onReplay={handleReplay} />
          </div>
        )}
      </main>
    </div>
  );
}
