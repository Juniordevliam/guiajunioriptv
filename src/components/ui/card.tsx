import type { HTMLAttributes } from 'react'

export function Card({ className = '', ...props }: HTMLAttributes<HTMLElement>) {
  return <section className={`rounded-2xl border bg-card p-5 shadow-soft sm:p-6 ${className}`} {...props} />
}
