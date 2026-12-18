"use client";

import { formatFileSize } from "../../utils/format-file-size";
import { FileText, RefreshCw, Trash2 } from "lucide-react";

interface PdfDocumentHeaderProps {
  filename: string;
  fileSize: number;
  pageCount: number;
  onReplace: (file: File) => void;
  onRemove: () => void;
}

export function PdfDocumentHeader({
  filename,
  fileSize,
  pageCount,
  onReplace,
  onRemove,
}: PdfDocumentHeaderProps) {
  const handleReplace = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) onReplace(file);
    e.target.value = "";
  };

  return (
    <div className="flex items-center justify-between gap-3 p-3 bg-[var(--kp-bg-alt)] border border-[var(--kp-border)] rounded-md">
      <div className="flex items-center gap-2.5 min-w-0">
        <div className="p-2 bg-[var(--kp-surface)] border border-[var(--kp-border)] rounded text-[var(--kp-text-secondary)] shrink-0 shadow-2xs">
          <FileText className="w-4 h-4" aria-hidden="true" />
        </div>
        <div className="min-w-0">
          <p className="text-xs font-semibold text-[var(--kp-text-primary)] truncate">{filename}</p>
          <p className="text-[11px] font-mono text-[var(--kp-text-muted)] mt-0.5">
            {formatFileSize(fileSize)} · {pageCount} {pageCount === 1 ? "page" : "pages"}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-1.5 shrink-0">
        <label className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-[var(--kp-text-secondary)] bg-[var(--kp-surface)] border border-[var(--kp-border)] hover:bg-[var(--kp-bg-alt)] hover:border-[var(--kp-border-hover)] rounded cursor-pointer transition-colors shadow-2xs">
          <RefreshCw className="w-3.5 h-3.5 text-[var(--kp-text-muted)]" aria-hidden="true" />
          <span>Replace</span>
          <input type="file" accept="application/pdf" onChange={handleReplace} className="sr-only" />
        </label>
        <button
          type="button"
          onClick={onRemove}
          className="group inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-[var(--kp-text-secondary)] hover:text-[var(--kp-destructive)] hover:bg-[var(--kp-destructive-soft)] rounded transition-colors"
        >
          <Trash2 className="w-3.5 h-3.5 text-[var(--kp-text-muted)] group-hover:text-[var(--kp-destructive)]" aria-hidden="true" />
          <span>Remove</span>
        </button>
      </div>
    </div>
  );
}
