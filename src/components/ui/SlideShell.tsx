import type { ReactNode } from 'react';
import { cn } from '../../utils/cn';

interface SlideShellProps {
  children: ReactNode;
  className?: string;
}

/** Common vertical shell shared by every content slide. */
export function SlideShell({ children, className }: SlideShellProps) {
  return (
    <div className={cn('min-h-full flex flex-col justify-between space-y-4', className)}>{children}</div>
  );
}
