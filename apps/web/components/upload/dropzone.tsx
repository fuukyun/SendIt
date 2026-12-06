'use client';

import { useRef, useState, type DragEvent } from 'react';
import { UploadIcon } from '@/components/ui/icons';
import { t } from '@/lib/i18n';

interface DropzoneProps {
  onFiles: (files: File[]) => void;
}

/** Drag-and-drop target that also opens the file picker on click or keyboard. */
export function Dropzone({ onFiles }: DropzoneProps) {
  const input = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);

  function onDrop(event: DragEvent) {
    event.preventDefault();
    setDragging(false);
    onFiles(Array.from(event.dataTransfer.files));
  }

  return (
    <>
      <button
        type="button"
        onClick={() => input.current?.click()}
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={onDrop}
        className={`flex min-h-44 w-full flex-col items-center justify-center gap-2.5 rounded-lg border-2 border-dashed px-6 py-10 text-center transition-colors active:translate-y-px focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 ${
          dragging
            ? 'border-brand-600 bg-brand-50'
            : 'border-line bg-subtle/60 hover:border-brand-500 hover:bg-brand-50/50'
        }`}
      >
        <span className="grid size-12 place-items-center rounded-md bg-brand-600 text-white">
          <UploadIcon width={22} height={22} />
        </span>
        <span className="text-base font-semibold text-ink">
          {dragging ? t.upload.dropActive : t.upload.dropHere}
        </span>
        <span className="text-sm text-muted">{t.upload.orBrowse}</span>
        <span className="mt-1 font-mono text-xs text-muted">{t.upload.accepted}</span>
      </button>
      <input
        ref={input}
        type="file"
        tabIndex={-1}
        aria-hidden="true"
        className="hidden"
        onChange={(e) => {
          onFiles(Array.from(e.target.files ?? []));
          e.target.value = ''; // allows picking the same file again
        }}
      />
    </>
  );
}
