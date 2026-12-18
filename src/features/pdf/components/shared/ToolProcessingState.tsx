"use client";

import { Loader2, X } from "lucide-react";

interface ToolProcessingStateProps {
  message: string;
  progress?: { current: number; total: number };
  onCancel?: () => void;
}

export function ToolProcessingState({ message, progress, onCancel }: ToolProcessingStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
      <div className="p-3 bg-[var(--kp-accent-soft)] border border-[var(--kp-accent-border)] rounded-md mb-4 shadow-2xs">
        <Loader2 className="w-6 h-6 text-[var(--kp-accent)] animate-spin" />
      </div>
      <p className="text-sm font-semibold text-[var(--kp-text-primary)]">{message}</p>
      {progress ? (
        <p className="text-xs font-mono text-[var(--kp-text-secondary)] mt-1.5">
          Processing {progress.current} of {progress.total}
        </p>
      ) : (
        <p className="text-xs text-[var(--kp-text-muted)] mt-1">This may take a moment. Please keep this tab open.</p>
      )}
      {onCancel && (
        <button
          type="button"
          onClick={onCancel}
          className="mt-6 inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-[var(--kp-destructive)] bg-[var(--kp-destructive-soft)] border border-[var(--kp-accent-border)] hover:bg-[var(--kp-accent-soft)] rounded-md transition-colors"
        >
          <X size={13} />
          Cancel
        </button>
      )}
    </div>
  );
}
