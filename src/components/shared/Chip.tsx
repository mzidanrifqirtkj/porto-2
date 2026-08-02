import type {ReactNode} from 'react';

export function Chip({children}: {children: ReactNode}) {
  return (
    <span className="inline-flex items-center rounded-full border border-border bg-surface px-3 py-1 font-mono text-xs text-ink-muted">
      {children}
    </span>
  );
}
