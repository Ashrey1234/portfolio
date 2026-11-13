import { ExternalLink, Github } from 'lucide-react';
import ButtonLink from '@/components/ui/Button';
import FadeIn from '@/components/ui/FadeIn';
import type { Project } from '@/data/portfolio';

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <FadeIn className="h-full">
      <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-900/50 transition-all duration-300 hover:-translate-y-1 hover:border-purple-500/50 hover:shadow-2xl hover:shadow-purple-900/20">
        <div className="relative aspect-video overflow-hidden bg-neutral-900">
          <img
            src={project.imageUrl}
            alt={`${project.title} preview`}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/70 to-transparent" />
          {project.featured && (
            <span className="absolute left-4 top-4 rounded-full bg-purple-500 px-3 py-1 text-xs font-medium text-white">
              Featured
            </span>
          )}
        </div>

        <div className="flex flex-1 flex-col p-6">
          <h3 className="font-display text-xl font-semibold text-white">{project.title}</h3>
          <p className="mt-3 flex-1 leading-relaxed text-neutral-400">{project.description}</p>

          <ul className="mt-6 flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <li key={tech} className="rounded-md bg-neutral-800 px-2.5 py-1 text-xs text-neutral-300">
                {tech}
              </li>
            ))}
          </ul>

          {(project.githubUrl || project.liveUrl) && (
            <div className="mt-6 flex flex-wrap gap-3 border-t border-neutral-800 pt-6">
              {project.githubUrl && (
                <ButtonLink href={project.githubUrl} target="_blank" rel="noopener noreferrer" variant="secondary" className="px-5 py-2.5">
                  <Github className="h-4 w-4" />
                  GitHub
                </ButtonLink>
              )}
              {project.liveUrl && (
                <ButtonLink href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="px-5 py-2.5">
                  <ExternalLink className="h-4 w-4" />
                  Live Demo
                </ButtonLink>
              )}
            </div>
          )}
        </div>
      </article>
    </FadeIn>
  );
}
