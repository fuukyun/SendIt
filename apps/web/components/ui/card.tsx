import type { ReactNode } from 'react';

export function Card({
  children,
  flat = false,
  className = '',
}: {
  children: ReactNode;
  flat?: boolean;
  className?: string;
}) {
  return (
    <section
      className={`rounded-lg border border-line bg-surface p-5 sm:p-7 ${
        flat ? '' : 'shadow-[0_2px_10px_-3px_rgba(27,25,23,0.08)] dark:shadow-none'
      } ${className}`}
    >
      {children}
    </section>
  );
}
