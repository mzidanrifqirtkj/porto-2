import type {SkillCategory} from '@/lib/content-types';
import {Chip} from '@/components/shared/Chip';

export function SkillCard({category}: {category: SkillCategory}) {
  return (
    <div className="rounded-2xl border border-border bg-surface p-5 transition-all duration-200 motion-safe:hover:-translate-y-0.5 motion-safe:hover:border-ink-muted/50 hover:shadow-[0_0_24px_rgba(242,242,242,0.04)]">
      <h3 className="mb-3 font-mono text-xs uppercase tracking-wide text-ink-muted">
        {category.name}
      </h3>
      <div className="flex flex-wrap gap-2">
        {category.items.map((item) => (
          <Chip key={item}>{item}</Chip>
        ))}
      </div>
    </div>
  );
}
