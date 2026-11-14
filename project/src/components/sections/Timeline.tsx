import { Briefcase, Code2, FolderKanban, GraduationCap, HeartHandshake, type LucideIcon } from 'lucide-react';
import FadeIn from '@/components/ui/FadeIn';
import type { TimelineEntry } from '@/data/portfolio';

const tagIcons: Record<string, LucideIcon> = {
  Work: Briefcase,
  Internship: GraduationCap,
  Volunteer: HeartHandshake,
  'Academic Project': Code2,
  'Project Experience': FolderKanban,
};

interface TimelineProps {
  entries: TimelineEntry[];
  defaultIcon: LucideIcon;
}

export default function Timeline({ entries, defaultIcon: DefaultIcon }: TimelineProps) {
  return (
    <ol className="relative space-y-8 border-l border-neutral-800 pl-8 md:pl-12">
      {entries.map((entry, index) => {
        const Icon = (entry.tag && tagIcons[entry.tag]) || DefaultIcon;
        return (
          <FadeIn key={`${entry.title}-${index}`} delay={index * 0.1}>
            <li className="relative">
              <span className="absolute -left-[3.3rem] flex h-10 w-10 items-center justify-center rounded-full border border-purple-500/40 bg-neutral-950 text-purple-300 md:-left-[4.3rem]">
                <Icon className="h-5 w-5" />
              </span>
              <div className="rounded-2xl border border-neutral-800 bg-neutral-900/50 p-6 transition-all duration-300 hover:border-purple-500/50 sm:p-8">
                <div className="flex flex-wrap items-center gap-3">
                  {entry.tag && (
                    <span className="rounded-full bg-purple-500/15 px-3 py-1 text-xs font-medium text-purple-300">
                      {entry.tag}
                    </span>
                  )}
                  <span className="text-sm text-neutral-500">{entry.period}</span>
                </div>
                <h3 className="mt-4 font-display text-xl font-semibold text-white">{entry.title}</h3>
                <p className="mt-1 text-neutral-400">{entry.organization}</p>
                <ul className="mt-5 space-y-2 text-neutral-300">
                  {entry.details.map((detail) => (
                    <li key={detail} className="flex gap-3 leading-relaxed">
                      <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-purple-400" />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          </FadeIn>
        );
      })}
    </ol>
  );
}
