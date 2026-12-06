'use client';

import type { CreateTransferResponse } from '@sendit/shared';
import Link from 'next/link';
import { FileSummary } from '@/components/file-summary';
import { TransferStatusAlert } from '@/components/transfer-status';
import { Alert } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { CopyField } from '@/components/ui/copy-field';
import { CheckIcon } from '@/components/ui/icons';
import { formatDateTime } from '@/lib/format';
import { t } from '@/lib/i18n';
import { useTransferStatus } from '@/lib/use-transfer-status';

export function UploadResult({
  result,
  onReset,
}: {
  result: CreateTransferResponse;
  onReset: () => void;
}) {
  const { state } = useTransferStatus(result.transferId, result.manageToken);

  return (
    <Card className="space-y-6">
      <div className="flex items-center gap-3">
        <span className="grid size-9 shrink-0 place-items-center rounded-md border border-emerald-700/30 bg-emerald-50 text-emerald-800 dark:border-emerald-500/35 dark:bg-emerald-950/60 dark:text-emerald-200">
          <CheckIcon />
        </span>
        <h1 className="text-xl font-bold tracking-tight text-ink">{t.result.title}</h1>
      </div>

      <FileSummary name={result.file.name} size={result.file.size} />

      {state.kind === 'loaded' && <TransferStatusAlert transfer={state.transfer} />}
      {state.kind === 'error' && <Alert tone="error">{t.common.error}</Alert>}

      <div className="space-y-4 border-t border-dashed border-line pt-5">
        <CopyField label={t.result.shareLink} value={result.shareUrl} hint={t.result.shareHint} />
        <CopyField
          label={t.result.manageLink}
          value={result.manageUrl}
          hint={t.result.manageHint}
        />
      </div>

      <div className="space-y-1.5 border-t border-dashed border-line pt-4 text-sm text-muted">
        <p>
          {t.result.expiresAt}:{' '}
          <span className="font-mono font-medium text-ink tabular-nums">
            {formatDateTime(result.expiresAt)}
          </span>
        </p>
        <p>
          {t.history.saved}{' '}
          <Link
            href="/history"
            className="font-semibold text-brand-text underline underline-offset-2 hover:text-brand-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
          >
            {t.nav.history}
          </Link>
        </p>
      </div>

      <Button variant="secondary" block onClick={onReset}>
        {t.result.another}
      </Button>
    </Card>
  );
}
