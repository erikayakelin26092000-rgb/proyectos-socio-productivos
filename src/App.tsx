import { useCallback, useEffect, useState } from 'react';
import { Controls } from './components/Controls';
import { GuideModal } from './components/GuideModal';
import { GridViewModal } from './components/GridViewModal';
import { Header } from './components/Header';
import { IdeaGeneratorModal } from './components/IdeaGeneratorModal';
import { QuizModal } from './components/QuizModal';
import { SpeakerNotes } from './components/SpeakerNotes';
import { SlideViewer } from './components/SlideViewer';
import { SLIDES } from './slides';
import { sounds } from './utils/audio';
import { MAX_FONT_LEVEL, MIN_FONT_LEVEL } from './utils/deck';

type ModalId = 'grid' | 'ideas' | 'quiz' | 'guide';

export function App() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isNotesOpen, setIsNotesOpen] = useState(false);
  const [activeModal, setActiveModal] = useState<ModalId | null>(null);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [fontSizeLevel, setFontSizeLevel] = useState(0);

  const totalSlides = SLIDES.length;
  const current = SLIDES[currentSlide];

  const toggleSound = () => {
    const nextEnabled = !soundEnabled;
    sounds.enabled = nextEnabled;
    setSoundEnabled(nextEnabled);
  };

  const handleNext = useCallback(() => {
    if (currentSlide < totalSlides - 1) {
      setCurrentSlide(currentSlide + 1);
      sounds.playSlideChange();
    }
  }, [currentSlide, totalSlides]);

  const handlePrev = useCallback(() => {
    if (currentSlide > 0) {
      setCurrentSlide(currentSlide - 1);
      sounds.playSlideChange();
    }
  }, [currentSlide]);

  const handleJumpToSlide = useCallback(
    (index: number) => {
      if (index < 0 || index >= totalSlides) return;
      setCurrentSlide(index);
      sounds.playSlideChange();
    },
    [totalSlides],
  );

  // Keyboard navigation. While a native modal dialog is open it owns Escape,
  // focus and background inertness, so the deck must not react.
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target;
      const isTyping =
        target instanceof HTMLElement &&
        (target.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName));
      if (isTyping) return;

      // The native dialog is the source of truth: while one is open it owns the
      // keyboard. Checking it directly avoids racing React state after Escape.
      if (document.querySelector('dialog[open]')) return;

      switch (event.key) {
        case 'ArrowRight':
        case 'PageDown':
        case ' ':
          event.preventDefault();
          handleNext();
          break;
        case 'ArrowLeft':
        case 'PageUp':
          event.preventDefault();
          handlePrev();
          break;
        case 'Home':
          event.preventDefault();
          handleJumpToSlide(0);
          break;
        case 'End':
          event.preventDefault();
          handleJumpToSlide(totalSlides - 1);
          break;
        case 'n':
        case 'N':
          setIsNotesOpen((open) => !open);
          break;
        case 'g':
        case 'G':
          setActiveModal((modal) => (modal === 'grid' ? null : 'grid'));
          break;
        case 'Escape':
          setIsNotesOpen(false);
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleJumpToSlide, handleNext, handlePrev, totalSlides]);

  const progressPercent = ((currentSlide + 1) / totalSlides) * 100;
  const closeModal = () => setActiveModal(null);

  return (
    <div className="flex h-screen w-screen flex-col overflow-hidden bg-slate-900 font-sans">
      <p className="sr-only" role="status" aria-atomic="true">
        Lámina {currentSlide + 1} de {totalSlides}: {current.title}
      </p>

      <Header
        currentSlide={currentSlide}
        totalSlides={totalSlides}
        onOpenIdeas={() => setActiveModal('ideas')}
        onOpenQuiz={() => setActiveModal('quiz')}
        onOpenGuide={() => setActiveModal('guide')}
        onToggleGrid={() =>
          setActiveModal((modal) => (modal === 'grid' ? null : 'grid'))
        }
        isGridOpen={activeModal === 'grid'}
        soundEnabled={soundEnabled}
        onToggleSound={toggleSound}
      />

      {/* Global presentation progress bar */}
      <div className="h-1 w-full flex-shrink-0 bg-slate-800">
        <div
          className="h-full bg-gradient-to-r from-amber-400 via-blue-500 to-amber-400 transition-all duration-300"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      <SlideViewer
        currentSlide={currentSlide}
        onNext={handleNext}
        onOpenIdeas={() => setActiveModal('ideas')}
        onOpenGuide={() => setActiveModal('guide')}
        onOpenQuiz={() => setActiveModal('quiz')}
        fontSizeLevel={fontSizeLevel}
      />

      <SpeakerNotes
        isOpen={isNotesOpen}
        onClose={() => setIsNotesOpen(false)}
        slideNumber={currentSlide + 1}
        totalSlides={totalSlides}
        note={current.speakerNote}
      />

      <Controls
        currentSlide={currentSlide}
        totalSlides={totalSlides}
        onPrev={handlePrev}
        onNext={handleNext}
        onJumpToSlide={handleJumpToSlide}
        isNotesOpen={isNotesOpen}
        onToggleNotes={() => setIsNotesOpen((open) => !open)}
        fontSizeLevel={fontSizeLevel}
        onIncreaseFontSize={() =>
          setFontSizeLevel((level) => Math.min(level + 1, MAX_FONT_LEVEL))
        }
        onDecreaseFontSize={() =>
          setFontSizeLevel((level) => Math.max(level - 1, MIN_FONT_LEVEL))
        }
      />

      {/* Interactive modals */}
      <GridViewModal
        isOpen={activeModal === 'grid'}
        onClose={closeModal}
        currentSlide={currentSlide}
        onSelectSlide={handleJumpToSlide}
      />

      <IdeaGeneratorModal isOpen={activeModal === 'ideas'} onClose={closeModal} />

      <QuizModal isOpen={activeModal === 'quiz'} onClose={closeModal} />

      <GuideModal isOpen={activeModal === 'guide'} onClose={closeModal} />
    </div>
  );
}

export default App;
