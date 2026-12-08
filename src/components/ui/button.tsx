import type { ButtonHTMLAttributes } from 'react'

export function Button({ className = '', variant = 'primary', type = 'button', ...props }: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'outline' }) {
  return <button type={type} className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold ${variant === 'primary' ? 'bg-primary text-primary-foreground hover:bg-accent' : 'border bg-card text-foreground hover:bg-muted'} ${className}`} {...props} />
}
