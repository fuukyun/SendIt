import type { TransferStatus } from '@sendit/shared';
import { t } from '@/lib/i18n';

const TONES: Record<TransferStatus, string> = {
  UPLOADING: 'border-line bg-subtle text-muted',
  READY:
    'border-emerald-700/30 bg-emerald-50 text-emerald-900 dark:border-emerald-500/35 dark:bg-emerald-950/60 dark:text-emerald-200',
  REJECTED:
    'border-red-700/30 bg-red-50 text-red-900 dark:border-red-500/35 dark:bg-red-950/60 dark:text-red-200',
  EXPIRED: 'border-line bg-subtle text-muted',
  DELETED: 'border-line bg-subtle text-muted',
};

export function StatusBadge({ status }: { status: TransferStatus }) {
  return (
    <span
      className={`inline-flex shrink-0 items-center rounded-sm border px-2 py-0.5 font-mono text-[11px] font-medium ${TONES[status]}`}
    >
      {t.status.labels[status]}
    </span>
  );
}
