import type { ButtonHTMLAttributes } from 'react';

const VARIANTS = {
  primary:
    'bg-brand-600 text-white hover:bg-brand-700 active:translate-y-px focus-visible:outline-brand-600 disabled:opacity-45 disabled:active:translate-y-0',
  secondary:
    'border border-line bg-surface text-ink hover:border-ink/35 hover:bg-subtle active:translate-y-px focus-visible:outline-brand-600 disabled:opacity-45 disabled:active:translate-y-0',
  danger:
    'bg-red-700 text-white hover:bg-red-800 active:translate-y-px focus-visible:outline-red-700 disabled:opacity-45 disabled:active:translate-y-0',
  ghost:
    'text-muted hover:bg-subtle hover:text-ink active:bg-line/50 focus-visible:outline-brand-600 disabled:opacity-45',
};

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: keyof typeof VARIANTS;
  block?: boolean;
}

export function Button({
  variant = 'primary',
  block = false,
  className = '',
  type = 'button',
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-md px-4 py-2.5 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 ${VARIANTS[variant]} ${block ? 'w-full' : ''} ${className}`}
      {...props}
    />
  );
}
