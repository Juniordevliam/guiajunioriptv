import type { HTMLAttributes } from 'react';

export function Card({ className = '', ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={`rounded-2xl border bg-card p-5 shadow-panel sm:p-6 ${className}`} {...props} />;
}

export function Notice({ children, error = false }: { children: React.ReactNode; error?: boolean }) {
  return <div role={error ? 'alert' : 'status'} className={`rounded-xl border px-4 py-3 text-sm leading-relaxed ${error ? 'border-red-200 bg-red-50 text-red-800' : 'bg-background text-complementary'}`}>{children}</div>;
}
