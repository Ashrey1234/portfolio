import FadeIn from '@/components/ui/FadeIn';
import Section from '@/components/ui/Section';
import { skillGroups } from '@/data/portfolio';

export default function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="Skills"
      title="Tools I work with"
      description="The languages, frameworks and tools I use to design, build and ship software."
      className="bg-neutral-900/30"
    >
      <div className="grid gap-6 md:grid-cols-3">
        {skillGroups.map((group, index) => (
          <FadeIn key={group.title} delay={index * 0.1} className="h-full">
            <div className="h-full rounded-2xl border border-neutral-800 bg-neutral-950 p-8 transition-all duration-300 hover:-translate-y-1 hover:border-purple-500/50">
              <group.icon className="h-8 w-8 text-purple-400" />
              <h3 className="mt-6 font-display text-lg font-semibold text-white">{group.title}</h3>
              <ul className="mt-6 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-full border border-neutral-700 bg-neutral-900 px-4 py-1.5 text-sm text-neutral-200 transition-colors hover:border-purple-400 hover:text-purple-300"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          </FadeIn>
        ))}
      </div>
    </Section>
  );
}
