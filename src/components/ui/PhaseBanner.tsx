export type PhaseTone = 'blue' | 'amber' | 'rose' | 'purple';

interface PhaseBannerProps {
  phase: 1 | 2 | 3 | 4;
  tone: PhaseTone;
  title: string;
  description: string;
}

const TONES: Record<PhaseTone, { box: string; badge: string; title: string; body: string }> = {
  blue: {
    box: 'bg-blue-50 border-blue-200',
    badge: 'bg-blue-600',
    title: 'text-blue-900',
    body: 'text-blue-800',
  },
  amber: {
    box: 'bg-amber-50 border-amber-200',
    badge: 'bg-amber-500',
    title: 'text-amber-900',
    body: 'text-amber-800',
  },
  rose: {
    box: 'bg-rose-50 border-rose-200',
    badge: 'bg-rose-600',
    title: 'text-rose-900',
    body: 'text-rose-800',
  },
  purple: {
    box: 'bg-purple-50 border-purple-200',
    badge: 'bg-purple-600',
    title: 'text-purple-900',
    body: 'text-purple-800',
  },
};

/** Header banner shared by the four project-phase slides. */
export function PhaseBanner({ phase, tone, title, description }: PhaseBannerProps) {
  const colors = TONES[tone];

  return (
    <div className={`flex items-center gap-3 rounded-xl border p-3 ${colors.box}`}>
      <div
        className={`flex h-12 w-12 shrink-0 flex-col items-center justify-center rounded-xl font-black text-white shadow-sm ${colors.badge}`}
      >
        <span className="text-xs leading-none">FASE</span>
        <span className="text-xl leading-none">{String(phase).padStart(2, '0')}</span>
      </div>
      <div>
        <h3 className={`font-bold text-sm ${colors.title}`}>{title}</h3>
        <p className={`text-xs ${colors.body}`}>{description}</p>
      </div>
    </div>
  );
}
