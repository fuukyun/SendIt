'use client';

import { useId, useState, type FormEvent } from 'react';
import { Alert } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { EyeIcon, EyeOffIcon, LockIcon } from '@/components/ui/icons';
import { api, ApiError } from '@/lib/api';
import { t } from '@/lib/i18n';

export function PasswordForm({
  shareToken,
  onUnlocked,
}: {
  shareToken: string;
  onUnlocked: (accessToken: string) => void;
}) {
  const id = useId();
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function submit(event: FormEvent) {
    event.preventDefault();
    setBusy(true);
    setError(null);
    try {
      const { accessToken } = await api.unlock(shareToken, password);
      onUnlocked(accessToken);
    } catch (err) {
      if (err instanceof ApiError && err.status === 401) setError(t.download.wrongPassword);
      else if (err instanceof ApiError && err.status === 429)
        setError(t.download.lockedOut(err.retryAfter ?? 900));
      else setError(t.common.error);
      setPassword('');
    } finally {
      setBusy(false);
    }
  }

  return (
    <Card>
      <form onSubmit={submit} className="space-y-5">
        <div className="flex items-center gap-3">
          <span className="grid size-10 shrink-0 place-items-center rounded-md border border-brand-100 bg-brand-50 text-brand-text">
            <LockIcon />
          </span>
          <h1 className="text-lg font-bold tracking-tight text-ink">{t.download.lockedTitle}</h1>
        </div>
        <div className="space-y-1.5">
          <label htmlFor={id} className="block text-sm font-medium text-ink">
            {t.download.passwordLabel}
          </label>
          <div className="relative">
            <input
              id={id}
              type={showPassword ? 'text' : 'password'}
              autoComplete="current-password"
              autoFocus
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="min-h-11 w-full rounded-md border border-line bg-surface px-3 py-2.5 pr-12 text-sm text-ink focus:border-brand-500 focus:outline-2 focus:outline-offset-0 focus:outline-brand-500/30"
            />
            <button
              type="button"
              onClick={() => setShowPassword((s) => !s)}
              aria-label={showPassword ? t.upload.hidePassword : t.upload.showPassword}
              aria-pressed={showPassword}
              className="absolute inset-y-0 right-0 grid min-h-11 min-w-11 place-items-center rounded-r-md text-muted transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-brand-600"
            >
              {showPassword ? <EyeOffIcon /> : <EyeIcon />}
            </button>
          </div>
        </div>
        {error && <Alert tone="error">{error}</Alert>}
        <Button type="submit" block disabled={busy || !password}>
          {t.download.unlock}
        </Button>
      </form>
    </Card>
  );
}
