import { useState, useEffect, useCallback } from 'react';
import { SLIDES_DATA } from './data/slidesData';
import { Header } from './components/Header';
import { Controls } from './components/Controls';
import { SpeakerNotes } from './components/SpeakerNotes';
import { SlideViewer } from './components/SlideViewer';
import { GridViewModal } from './components/GridViewModal';
import { IdeaGeneratorModal } from './components/IdeaGeneratorModal';
import { QuizModal } from './components/QuizModal';
import { GuideModal } from './components/GuideModal';
import { sounds } from './utils/audio';

export function App() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isNotesOpen, setIsNotesOpen] = useState(false);
  const [isGridOpen, setIsGridOpen] = useState(false);
  const [isIdeasOpen, setIsIdeasOpen] = useState(false);
  const [isQuizOpen, setIsQuizOpen] = useState(false);
  const [isGuideOpen, setIsGuideOpen] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [fontSizeLevel, setFontSizeLevel] = useState(0); // -1, 0, 1, 2

  const totalSlides = SLIDES_DATA.length;

  // Sound sync
  const toggleSound = () => {
    sounds.enabled = !soundEnabled;
    setSoundEnabled(!soundEnabled);
  };

  const handleNext = useCallback(() => {
    if (currentSlide < totalSlides - 1) {
      setCurrentSlide((prev) => prev + 1);
      sounds.playSlideChange();
    }
  }, [currentSlide, totalSlides]);

  const handlePrev = useCallback(() => {
    if (currentSlide > 0) {
      setCurrentSlide((prev) => prev - 1);
      sounds.playSlideChange();
    }
  }, [currentSlide]);

  const handleJumpToSlide = (idx: number) => {
    if (idx >= 0 && idx < totalSlides) {
      setCurrentSlide(idx);
      sounds.playSlideChange();
    }
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't trigger if user is typing inside an input
      if (['INPUT', 'TEXTAREA'].includes((e.target as HTMLElement).tagName)) {
        return;
      }

      if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ') {
        e.preventDefault();
        handleNext();
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        handlePrev();
      } else if (e.key === 'Home') {
        e.preventDefault();
        handleJumpToSlide(0);
      } else if (e.key === 'End') {
        e.preventDefault();
        handleJumpToSlide(totalSlides - 1);
      } else if (e.key === 'n' || e.key === 'N') {
        setIsNotesOpen((prev) => !prev);
      } else if (e.key === 'g' || e.key === 'G') {
        setIsGridOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setIsGridOpen(false);
        setIsIdeasOpen(false);
        setIsQuizOpen(false);
        setIsGuideOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleNext, handlePrev, totalSlides]);

  const progressPercent = ((currentSlide + 1) / totalSlides) * 100;

  return (
    <div className="flex flex-col h-screen w-screen overflow-hidden bg-slate-900 font-sans select-none">
      {/* Header */}
      <Header
        currentSlide={currentSlide}
        totalSlides={totalSlides}
        onOpenIdeas={() => setIsIdeasOpen(true)}
        onOpenQuiz={() => setIsQuizOpen(true)}
        onOpenGuide={() => setIsGuideOpen(true)}
        onToggleGrid={() => setIsGridOpen((prev) => !prev)}
        isGridOpen={isGridOpen}
        soundEnabled={soundEnabled}
        onToggleSound={toggleSound}
      />

      {/* Global Presentation Progress Bar */}
      <div className="h-1 w-full bg-slate-800 flex-shrink-0">
        <div 
          className="h-full bg-gradient-to-r from-amber-400 via-blue-500 to-amber-400 transition-all duration-300"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      {/* Stage (Slide Viewer) */}
      <SlideViewer
        currentSlide={currentSlide}
        onNext={handleNext}
        onOpenIdeas={() => setIsIdeasOpen(true)}
        onOpenGuide={() => setIsGuideOpen(true)}
        onOpenQuiz={() => setIsQuizOpen(true)}
        fontSizeLevel={fontSizeLevel}
      />

      {/* Speaker Notes Drawer (Collapsible) */}
      <SpeakerNotes
        isOpen={isNotesOpen}
        onClose={() => setIsNotesOpen(false)}
        slideNumber={currentSlide + 1}
        totalSlides={totalSlides}
        note={SLIDES_DATA[currentSlide]?.speakerNote || ''}
      />

      {/* Bottom Controls Bar */}
      <Controls
        currentSlide={currentSlide}
        totalSlides={totalSlides}
        onPrev={handlePrev}
        onNext={handleNext}
        onJumpToSlide={handleJumpToSlide}
        isNotesOpen={isNotesOpen}
        onToggleNotes={() => setIsNotesOpen((prev) => !prev)}
        fontSizeLevel={fontSizeLevel}
        onIncreaseFontSize={() => setFontSizeLevel((prev) => Math.min(prev + 1, 2))}
        onDecreaseFontSize={() => setFontSizeLevel((prev) => Math.max(prev - 1, -1))}
      />

      {/* Interactive Modals */}
      <GridViewModal
        isOpen={isGridOpen}
        onClose={() => setIsGridOpen(false)}
        currentSlide={currentSlide}
        onSelectSlide={handleJumpToSlide}
      />

      <IdeaGeneratorModal
        isOpen={isIdeasOpen}
        onClose={() => setIsIdeasOpen(false)}
      />

      <QuizModal
        isOpen={isQuizOpen}
        onClose={() => setIsQuizOpen(false)}
      />

      <GuideModal
        isOpen={isGuideOpen}
        onClose={() => setIsGuideOpen(false)}
      />
    </div>
  );
}

export default App;
