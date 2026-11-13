import { Lightbulb, Puzzle, Sparkles, type LucideIcon } from 'lucide-react';
import FadeIn from '@/components/ui/FadeIn';
import Section from '@/components/ui/Section';
import { highlights } from '@/data/portfolio';
import { profile } from '@/data/profile';

const highlightIcons: LucideIcon[] = [Sparkles, Puzzle, Lightbulb];

export default function About() {
  return (
    <Section id="about" eyebrow="About Me" title="Technology with purpose">
      <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-20">
        <FadeIn className="space-y-6 text-lg leading-relaxed text-neutral-300">
          {profile.aboutParagraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </FadeIn>

        <div className="grid gap-4">
          {highlights.map((highlight, index) => {
            const Icon = highlightIcons[index];
            return (
              <FadeIn key={highlight.title} delay={index * 0.1}>
                <div className="group flex gap-5 rounded-2xl border border-neutral-800 bg-neutral-900/50 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-purple-500/50 hover:bg-neutral-900">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-purple-500/15 text-purple-300 transition-colors group-hover:bg-purple-500 group-hover:text-white">
                    <Icon className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-semibold text-white">{highlight.title}</h3>
                    <p className="mt-2 leading-relaxed text-neutral-400">{highlight.description}</p>
                  </div>
                </div>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
