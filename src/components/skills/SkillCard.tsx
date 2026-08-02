import type {SkillCategory} from '@/lib/content-types';
import {Chip} from '@/components/shared/Chip';

export function SkillCard({category}: {category: SkillCategory}) {
  return (
    <div className="rounded-2xl border border-border bg-surface p-5">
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
