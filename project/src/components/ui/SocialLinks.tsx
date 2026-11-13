import { Github, Linkedin, Mail } from 'lucide-react';
import { profile } from '@/data/profile';

const links = [
  { label: 'GitHub', href: profile.github, icon: Github },
  { label: 'LinkedIn', href: profile.linkedin || '#linkedin-url-placeholder', icon: Linkedin },
  { label: 'Email', href: `mailto:${profile.email}`, icon: Mail },
];

interface SocialLinksProps {
  className?: string;
  iconClassName?: string;
}

export default function SocialLinks({ className = '', iconClassName = 'h-5 w-5' }: SocialLinksProps) {
  return (
    <ul className={`flex items-center gap-3 ${className}`}>
      {links.map(({ label, href, icon: Icon }) => (
        <li key={label}>
          <a
            href={href}
            onClick={label === 'LinkedIn' && !profile.linkedin ? (event) => event.preventDefault() : undefined}
            aria-disabled={label === 'LinkedIn' && !profile.linkedin ? 'true' : undefined}
            title={label === 'LinkedIn' && !profile.linkedin ? 'Add your LinkedIn profile URL in src/data/profile.ts' : label}
            target={href.startsWith('mailto:') ? undefined : '_blank'}
            rel="noopener noreferrer"
            aria-label={label}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-neutral-800 bg-neutral-900 text-neutral-300 transition-all duration-300 hover:-translate-y-0.5 hover:border-purple-400 hover:text-purple-300"
          >
            <Icon className={iconClassName} />
          </a>
        </li>
      ))}
    </ul>
  );
}
