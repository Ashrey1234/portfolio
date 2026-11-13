import { Briefcase } from 'lucide-react';
import Section from '@/components/ui/Section';
import Timeline from '@/components/sections/Timeline';
import { experience } from '@/data/portfolio';

export default function Experience() {
  return (
    <Section
      id="experience"
      eyebrow="Experience"
      title="Work, internships and volunteering"
      className="bg-neutral-900/30"
    >
      <div className="mx-auto max-w-3xl">
        <Timeline entries={experience} defaultIcon={Briefcase} />
      </div>
    </Section>
  );
}
