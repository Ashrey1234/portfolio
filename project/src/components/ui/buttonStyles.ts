export type ButtonVariant = 'primary' | 'secondary';

const baseClass =
  'inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400 focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-950 disabled:cursor-not-allowed disabled:opacity-60';

const variantClass: Record<ButtonVariant, string> = {
  primary: 'bg-purple-500 text-white shadow-lg shadow-purple-500/25 hover:-translate-y-0.5 hover:bg-purple-400',
  secondary:
    'border border-neutral-700 bg-neutral-900/60 text-neutral-100 hover:-translate-y-0.5 hover:border-purple-400 hover:text-purple-300',
};

export function buttonClass(variant: ButtonVariant = 'primary', extra = '') {
  return `${baseClass} ${variantClass[variant]} ${extra}`.trim();
}
