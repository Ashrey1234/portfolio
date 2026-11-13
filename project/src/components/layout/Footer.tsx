import { navLinks } from '@/data/portfolio';
import { profile } from '@/data/profile';
import Logo from '@/components/layout/Logo';
import SocialLinks from '@/components/ui/SocialLinks';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-neutral-800/80 bg-neutral-950 px-6 py-12">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-8 md:flex-row md:justify-between">
        <div className="flex flex-col items-center gap-4 md:items-start">
          <Logo />
          <p className="max-w-xs text-center text-sm leading-relaxed text-neutral-500 md:text-left">
            {profile.roles}
          </p>
        </div>

        <nav aria-label="Footer navigation">
          <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
            {navLinks.map((link) => (
              <li key={link.id}>
                <a href={`#${link.id}`} className="text-sm text-neutral-400 transition-colors hover:text-purple-300">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <SocialLinks />
      </div>

      <div className="mx-auto mt-10 max-w-6xl border-t border-neutral-800/80 pt-6 text-center text-sm text-neutral-500">
        <p>© {year} {profile.name}. All rights reserved.</p>
      </div>
    </footer>
  );
}
