import { Github, Linkedin, Mail } from 'lucide-react';
import ContactForm from '@/components/contact/ContactForm';
import FadeIn from '@/components/ui/FadeIn';
import Section from '@/components/ui/Section';
import SocialLinks from '@/components/ui/SocialLinks';
import { profile } from '@/data/profile';

const contactItems = [
  { label: 'Email', value: profile.email, href: `mailto:${profile.email}`, icon: Mail },
  { label: 'GitHub', value: 'View My GitHub Projects', href: profile.github, icon: Github },
  {
    label: 'LinkedIn',
    value: 'Ashura (Ashrey) Khamis',
    href: profile.linkedin || '#linkedin-url-placeholder',
    icon: Linkedin,
  },
];

export default function Contact() {
  return (
    <Section
      id="contact"
      eyebrow="Contact"
      title="Let us build something together"
      description="Have a role, project or question in mind? Send me a message and I will get back to you."
      className="bg-neutral-900/30"
    >
      <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
        <FadeIn className="space-y-4">
          {contactItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={item.label === 'LinkedIn' && !profile.linkedin ? (event) => event.preventDefault() : undefined}
              aria-disabled={item.label === 'LinkedIn' && !profile.linkedin ? 'true' : undefined}
              title={item.label === 'LinkedIn' && !profile.linkedin ? 'Add your LinkedIn profile URL in src/data/profile.ts' : undefined}
              target={item.href.startsWith('mailto:') ? undefined : '_blank'}
              rel="noopener noreferrer"
              className={`group flex items-center gap-4 rounded-2xl border border-neutral-800 bg-neutral-950 p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-purple-500/50 ${
                item.label === 'LinkedIn' && !profile.linkedin ? 'cursor-not-allowed opacity-75' : ''
              }`}
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-purple-500/15 text-purple-300 transition-colors group-hover:bg-purple-500 group-hover:text-white">
                <item.icon className="h-5 w-5" />
              </span>
              <span className="min-w-0">
                <span className="block text-sm text-neutral-500">{item.label}</span>
                <span className="block truncate font-medium text-neutral-100">{item.value}</span>
              </span>
            </a>
          ))}

          <div className="pt-6">
            <p className="mb-4 text-sm uppercase tracking-[0.2em] text-neutral-500">Find me online</p>
            <SocialLinks />
          </div>
        </FadeIn>

        <FadeIn delay={0.1}>
          <div className="rounded-3xl border border-neutral-800 bg-neutral-950 p-6 shadow-2xl shadow-black/40 sm:p-10">
            <ContactForm />
          </div>
        </FadeIn>
      </div>
    </Section>
  );
}
