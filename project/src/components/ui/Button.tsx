import type { ComponentPropsWithoutRef } from 'react';
import { buttonClass, type ButtonVariant } from '@/components/ui/buttonStyles';

interface ButtonLinkProps extends ComponentPropsWithoutRef<'a'> {
  variant?: ButtonVariant;
}

export default function ButtonLink({ variant = 'primary', className = '', ...props }: ButtonLinkProps) {
  return <a className={buttonClass(variant, className)} {...props} />;
}
