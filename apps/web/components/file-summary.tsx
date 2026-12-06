import { FileIcon } from '@/components/ui/icons';
import { formatBytes } from '@/lib/format';

export function FileSummary({ name, size }: { name: string; size: number }) {
  return (
    <div className="flex min-w-0 items-center gap-3">
      <span className="grid size-10 shrink-0 place-items-center rounded-md border border-brand-100 bg-brand-50 text-brand-text">
        <FileIcon />
      </span>
      <div className="min-w-0">
        <p className="truncate text-sm font-semibold text-ink sm:text-base" title={name}>
          {name}
        </p>
        <p className="font-mono text-xs text-muted tabular-nums">{formatBytes(size)}</p>
      </div>
    </div>
  );
}
