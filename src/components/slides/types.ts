import type { ComponentType } from 'react';

/**
 * Props every slide receives. The deck always provides all of them, so a slide
 * that does not use one simply does not destructure it.
 */
export interface SlideComponentProps {
  onNext: () => void;
  onOpenIdeas: () => void;
  onOpenGuide: () => void;
  onOpenQuiz: () => void;
}

export type SlideComponent = ComponentType<SlideComponentProps>;
