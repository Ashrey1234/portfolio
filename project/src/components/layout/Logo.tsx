import { Code2 } from 'lucide-react';
import { profile } from '@/data/profile';

export default function Logo() {
  return (
    <a href="#home" className="group flex items-center gap-2.5" aria-label={`${profile.name} home`}>
      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-purple-500 text-white shadow-lg shadow-purple-500/30 transition-transform duration-300 group-hover:rotate-6">
        <Code2 className="h-5 w-5" />
      </span>
      <span className="font-display text-base font-semibold tracking-tight text-white">{profile.shortName}</span>
    </a>
  );
}
