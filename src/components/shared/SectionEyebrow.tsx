import type {ReactNode} from 'react';

export function SectionEyebrow({children}: {children: ReactNode}) {
  return <p className="mb-3 font-mono text-sm text-ink-muted">{children}</p>;
}
