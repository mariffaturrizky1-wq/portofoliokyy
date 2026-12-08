import type { ReactNode } from 'react';
import { cn } from '../../utils/cn';

interface TagProps {
  children: ReactNode;
  accent?: boolean;
  className?: string;
}

export function Tag({ children, accent = false, className }: TagProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full border px-3 py-1 font-mono text-xs font-medium tracking-tight',
        accent
          ? 'border-blueprint/25 bg-accent-soft text-accent'
          : 'border-border bg-surface-elevated text-ink/85',
        className,
      )}
    >
      {children}
    </span>
  );
}
