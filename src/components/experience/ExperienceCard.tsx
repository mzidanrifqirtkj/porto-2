import type {ExperienceRole} from '@/lib/content-types';
import {Chip} from '@/components/shared/Chip';

export function ExperienceCard({role}: {role: ExperienceRole}) {
  return (
    <div className="border-l-2 border-ink-muted/25 pl-6 transition-colors motion-safe:hover:border-ink-muted/60">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h3 className="font-display text-lg text-ink">
          {role.role} <span className="text-ink-muted">· {role.company}</span>
        </h3>
        <p className="font-mono text-xs text-ink-muted">{role.dateRange}</p>
      </div>
      <p className="mb-3 font-mono text-xs text-ink-muted">{role.location}</p>
      <ul className="mb-4 space-y-1.5">
        {role.bullets.map((bullet) => (
          <li key={bullet} className="font-body text-sm leading-relaxed text-ink-muted">
            {bullet}
          </li>
        ))}
      </ul>
      <div className="flex flex-wrap gap-2">
        {role.techStack.map((tech) => (
          <Chip key={tech}>{tech}</Chip>
        ))}
      </div>
    </div>
  );
}
