import { CalendarDays, FlaskConical, GraduationCap } from 'lucide-react';
import FadeIn from '@/components/ui/FadeIn';
import Section from '@/components/ui/Section';
import { education } from '@/data/portfolio';

export default function Education() {
  return (
    <Section
      id="education"
      eyebrow="Education"
      title="Academic background"
      description="The academic foundation behind my approach to building thoughtful, reliable software."
    >
      <div className="mx-auto max-w-5xl">
        <FadeIn>
          <article className="relative overflow-hidden rounded-3xl border border-neutral-800 bg-neutral-900/50 p-6 shadow-2xl shadow-black/20 sm:p-8 lg:p-10">
            <div className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-purple-500/10 blur-3xl" />
            <div className="relative flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
              <div className="flex gap-5">
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-purple-400/30 bg-purple-500/15 text-purple-300">
                  <GraduationCap className="h-7 w-7" />
                </span>
                <div>
                  <p className="text-sm font-medium uppercase tracking-[0.16em] text-purple-400">Degree</p>
                  <h3 className="mt-2 font-display text-2xl font-semibold leading-tight text-white sm:text-3xl">
                    {education.degree}
                  </h3>
                  <p className="mt-3 text-lg text-neutral-300">{education.institution}</p>
                </div>
              </div>
              <div className="flex shrink-0 items-center gap-2 rounded-full border border-neutral-800 bg-neutral-950/70 px-4 py-2 text-sm text-neutral-300">
                <CalendarDays className="h-4 w-4 text-purple-300" />
                {education.duration}
              </div>
            </div>

            <div className="relative mt-10 border-t border-neutral-800 pt-8">
              <h4 className="font-display text-lg font-semibold text-white">Relevant modules</h4>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {education.modules.map(({ name, icon: Icon }) => (
                  <li
                    key={name}
                    className="flex items-center gap-3 rounded-xl border border-neutral-800 bg-neutral-950/60 px-4 py-3 text-sm text-neutral-300 transition-colors hover:border-purple-500/50"
                  >
                    <Icon className="h-4 w-4 shrink-0 text-purple-300" />
                    {name}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        </FadeIn>

        <FadeIn delay={0.1} className="mt-8">
          <article className="group relative overflow-hidden rounded-3xl border border-purple-500/30 bg-gradient-to-br from-purple-500/15 via-neutral-900/80 to-neutral-950 p-6 sm:p-8">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-purple-500/20 text-purple-300 transition-colors group-hover:bg-purple-500 group-hover:text-white">
                <FlaskConical className="h-6 w-6" />
              </span>
              <div>
                <p className="text-sm font-medium uppercase tracking-[0.16em] text-purple-300">Final-year project</p>
                <h3 className="mt-2 font-display text-xl font-semibold text-white sm:text-2xl">
                  {education.finalYearProject.title}
                </h3>
                <p className="mt-4 max-w-4xl leading-relaxed text-neutral-300">
                  {education.finalYearProject.description}
                </p>
              </div>
            </div>
          </article>
        </FadeIn>
      </div>
    </Section>
  );
}
