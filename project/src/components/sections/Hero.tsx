import { motion } from 'framer-motion';
import { ArrowDown, Download, FolderKanban } from 'lucide-react';
import ButtonLink from '@/components/ui/Button';
import { profile } from '@/data/profile';

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.12, delayChildren: 0.15 } },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const } },
};

export default function Hero() {
  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden px-6 pb-16 pt-32">
      <div className="pointer-events-none absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_75%)]" />
      <div className="pointer-events-none absolute -left-40 top-1/4 h-96 w-96 rounded-full bg-purple-600/20 blur-[120px]" />
      <div className="pointer-events-none absolute -right-20 bottom-0 h-80 w-80 rounded-full bg-purple-500/10 blur-[100px]" />

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-16 lg:grid-cols-[1.15fr_1fr]">
        <motion.div variants={container} initial="hidden" animate="show">
          <motion.p variants={item} className="text-sm font-medium uppercase tracking-[0.2em] text-purple-400">
            Hello, I am
          </motion.p>
          <motion.h1
            variants={item}
            className="mt-4 font-display text-5xl font-semibold leading-[1.1] tracking-tight text-white sm:text-6xl lg:text-7xl"
          >
            {profile.name}
          </motion.h1>
          <motion.p variants={item} className="mt-6 font-display text-xl text-purple-300 sm:text-2xl">
            {profile.roles}
          </motion.p>
          <motion.p variants={item} className="mt-6 max-w-xl text-lg leading-relaxed text-neutral-400">
            {profile.introduction}
          </motion.p>

          <motion.div variants={item} className="mt-10 flex flex-col gap-4 sm:flex-row">
            <ButtonLink href="#projects">
              <FolderKanban className="h-4 w-4" />
              View My Projects
            </ButtonLink>
            <ButtonLink href={profile.cvUrl} download variant="secondary">
              <Download className="h-4 w-4" />
              Download CV
            </ButtonLink>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-md"
        >
          <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-tr from-purple-500/30 via-transparent to-transparent blur-2xl" />
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-neutral-800 bg-neutral-900 shadow-2xl shadow-black/60">
            <img
              src={profile.avatarUrl}
              alt={`Portrait of ${profile.name}`}
              className="h-full w-full object-cover"
              loading="eager"
              decoding="async"
            />
            <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-neutral-950/80 to-transparent" />
          </div>
          <div className="absolute -bottom-5 -left-5 hidden rounded-2xl border border-neutral-800 bg-neutral-900/90 px-5 py-4 shadow-xl backdrop-blur sm:block">
            <p className="font-display text-sm font-semibold text-white">Software Developer</p>
            <p className="text-xs text-neutral-400">IT Professional</p>
          </div>
        </motion.div>
      </div>

      <a
        href="#about"
        aria-label="Scroll to about section"
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 text-neutral-500 transition-colors hover:text-purple-300 md:block"
      >
        <ArrowDown className="h-6 w-6 animate-bounce" />
      </a>
    </section>
  );
}
