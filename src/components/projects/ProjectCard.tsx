import {ExternalLink} from 'lucide-react';
import type {ProjectItem} from '@/lib/content-types';
import {Chip} from '@/components/shared/Chip';
import {GithubIcon} from '@/components/shared/icons/GithubIcon';

export function ProjectCard({project}: {project: ProjectItem}) {
  return (
    <div className="rounded-2xl border border-border bg-surface p-5 transition-all duration-200 motion-safe:hover:-translate-y-0.5 motion-safe:hover:border-ink-muted/50 hover:shadow-[0_0_24px_rgba(242,242,240,0.04)]">
      <h3 className="mb-2 font-display text-base text-ink">{project.title}</h3>
      <p className="mb-4 font-body text-sm leading-relaxed text-ink-muted">
        {project.description}
      </p>
      <div className="mb-4 flex flex-wrap gap-2">
        {project.techStack.map((tech) => (
          <Chip key={tech}>{tech}</Chip>
        ))}
      </div>
      {(project.demoUrl || project.githubUrl) && (
        <div className="flex items-center gap-3">
          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-ink-muted transition-colors hover:text-ink"
            >
              <ExternalLink size={16} strokeWidth={1.75} />
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-ink-muted transition-colors hover:text-ink"
            >
              <GithubIcon size={16} />
            </a>
          )}
        </div>
      )}
    </div>
  );
}
