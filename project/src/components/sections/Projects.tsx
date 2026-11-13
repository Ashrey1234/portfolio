import ProjectCard from '@/components/projects/ProjectCard';
import Section from '@/components/ui/Section';
import { projects } from '@/data/portfolio';

export default function Projects() {
  return (
    <Section
      id="projects"
      eyebrow="Projects"
      title="Selected work"
      description="A few projects that show how I approach design, development and problem-solving."
    >
      <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
        {projects.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>
    </Section>
  );
}
