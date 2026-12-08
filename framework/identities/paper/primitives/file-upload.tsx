import type { ChangeEvent } from 'react';

export interface UploadedFile {
  readonly name: string;
  readonly size: string;
  readonly progress: number;
}

export interface FileUploadProps {
  readonly id: string;
  readonly hint?: string | undefined;
  readonly files?: readonly UploadedFile[] | undefined;
  readonly onPick?: ((event: ChangeEvent<HTMLInputElement>) => void) | undefined;
  readonly disabled?: boolean | undefined;
}

/**
 * The dropzone is a label, so the whole paper opens the picker and a keyboard
 * reaches it by tab; the input itself is the visually hidden thing, not a div
 * with a click handler.
 */
export function FileUpload({ id, hint, files = [], onPick, disabled = false }: FileUploadProps) {
  return (
    <div className="grid gap-3">
      <label className="dropzone" htmlFor={id} data-active={disabled ? undefined : 'false'}>
        <span className="tile size-11" data-tone="quiet">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="size-5" aria-hidden="true">
            <path d="M12 16V4m0 0L8 8m4-4 4 4" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M4 16v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" strokeLinecap="round" />
          </svg>
        </span>
        <span className="text-subheading">اسحب الملف هنا أو اضغط للاختيار</span>
        {hint === undefined ? null : <span className="text-caption text-ink-muted">{hint}</span>}
        <input id={id} type="file" className="sr-only" onChange={onPick} disabled={disabled} />
      </label>

      {files.map((file) => (
        <div key={file.name} className="file-row">
          <span className="tile size-9" data-tone="paper">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="size-4" aria-hidden="true">
              <path d="M7 4h7l4 4v12H7z" strokeLinejoin="round" />
              <path d="M14 4v4h4" strokeLinejoin="round" />
            </svg>
          </span>
          <span className="min-w-0 flex-1">
            <span className="block truncate text-body font-bold">{file.name}</span>
            <span className="block text-caption text-ink-muted">{file.size}</span>
          </span>
          <span className="w-24">
            <span className="progress">
              <span className="progress-fill" style={{ inlineSize: `${file.progress}%` }} />
            </span>
          </span>
        </div>
      ))}
    </div>
  );
}
