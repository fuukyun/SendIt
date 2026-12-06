import type { ReactNode } from 'react';
import { CheckIcon, InfoIcon, WarningIcon } from './icons';

const TONES = {
  info: {
    box: 'border-line border-l-ink/60 bg-subtle text-ink',
    Icon: InfoIcon,
  },
  success: {
    box: 'border-emerald-700/25 border-l-emerald-700 bg-emerald-50 text-emerald-950 dark:border-emerald-500/30 dark:border-l-emerald-400 dark:bg-emerald-950/50 dark:text-emerald-100',
    Icon: CheckIcon,
  },
  warning: {
    box: 'border-amber-700/25 border-l-amber-700 bg-amber-50 text-amber-950 dark:border-amber-500/30 dark:border-l-amber-400 dark:bg-amber-950/50 dark:text-amber-100',
    Icon: WarningIcon,
  },
  error: {
    box: 'border-red-700/25 border-l-red-700 bg-red-50 text-red-950 dark:border-red-500/30 dark:border-l-red-400 dark:bg-red-950/50 dark:text-red-100',
    Icon: WarningIcon,
  },
};

export function Alert({
  tone,
  title,
  children,
}: {
  tone: keyof typeof TONES;
  title?: string;
  children?: ReactNode;
}) {
  const { box, Icon } = TONES[tone];
  return (
    <div
      role={tone === 'error' ? 'alert' : 'status'}
      className={`flex gap-3 rounded-md border border-l-3 px-4 py-3 text-sm ${box}`}
    >
      <Icon className="mt-0.5 shrink-0" />
      <div className="min-w-0 space-y-1">
        {title && <p className="font-semibold">{title}</p>}
        {children && <div className="leading-relaxed">{children}</div>}
      </div>
    </div>
  );
}
