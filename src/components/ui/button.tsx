import type { ButtonHTMLAttributes } from 'react';

type Props = ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'outline' };

export function Button({ className = '', variant = 'primary', type = 'button', ...props }: Props) {
  return <button type={type} className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${variant === 'primary' ? 'bg-primary text-white hover:bg-complementary' : 'border bg-card text-foreground hover:bg-background'} ${className}`} {...props} />;
}
