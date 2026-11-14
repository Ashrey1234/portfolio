import { profile } from '@/data/profile';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-neutral-800/80 bg-neutral-950 px-6 py-6">
      <div className="mx-auto max-w-6xl text-center text-sm text-neutral-500">
        <p>© {year} {profile.name}. All rights reserved.</p>
      </div>
    </footer>
  );
}
