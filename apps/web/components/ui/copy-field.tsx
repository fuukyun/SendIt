'use client';

import { useEffect, useId, useState } from 'react';
import { t } from '@/lib/i18n';
import { Button } from './button';
import { CheckIcon, CopyIcon } from './icons';

export function CopyField({ label, value, hint }: { label: string; value: string; hint?: string }) {
  const id = useId();
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [copied]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
    } catch {
      // Clipboard can be blocked (e.g. insecure context); selecting lets the user copy manually.
      (document.getElementById(id) as HTMLInputElement | null)?.select();
    }
  }

  const buttonLabel = copied ? t.common.copied : t.common.copy;

  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="block text-sm font-medium text-ink">
        {label}
      </label>
      <div className="flex gap-2">
        <input
          id={id}
          readOnly
          value={value}
          onFocus={(e) => e.currentTarget.select()}
          className="min-h-11 min-w-0 flex-1 rounded-md border border-line bg-subtle px-3 py-2.5 font-mono text-xs text-ink focus:border-brand-500 focus:outline-2 focus:outline-offset-0 focus:outline-brand-500/30 sm:text-sm"
        />
        <Button
          variant="secondary"
          onClick={copy}
          aria-live="polite"
          aria-label={buttonLabel}
          className="min-w-11 shrink-0 px-3 sm:px-4"
        >
          {copied ? <CheckIcon /> : <CopyIcon />}
          <span className="hidden sm:inline">{buttonLabel}</span>
        </Button>
      </div>
      {hint && <p className="text-xs leading-relaxed text-muted">{hint}</p>}
    </div>
  );
}
