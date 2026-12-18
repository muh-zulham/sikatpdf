"use client";

interface SegmentedControlOption<T extends string | number> {
  value: T;
  label: string;
  icon?: React.ReactNode;
}

interface SegmentedControlProps<T extends string | number> {
  options: SegmentedControlOption<T>[];
  value: T;
  onChange: (value: T) => void;
  label?: string;
  size?: "sm" | "md";
}

export function SegmentedControl<T extends string | number>({
  options,
  value,
  onChange,
  label,
  size = "md",
}: SegmentedControlProps<T>) {
  const padding = size === "sm" ? "px-2 py-1 text-xs" : "px-3 py-1.5 text-xs";

  return (
    <div>
      {label && (
        <span className="block text-xs font-semibold uppercase tracking-wider text-[var(--kp-text-secondary)] mb-1.5">
          {label}
        </span>
      )}
      <div
        className="inline-flex flex-wrap gap-0.5 p-0.5 bg-[var(--kp-bg-alt)] border border-[var(--kp-border)] rounded-md"
        role="group"
        aria-label={label}
      >
        {options.map((option) => {
          const selected = option.value === value;
          return (
            <button
              key={String(option.value)}
              type="button"
              onClick={() => onChange(option.value)}
              aria-pressed={selected}
              className={`inline-flex items-center gap-1.5 ${padding} font-medium rounded transition-all ${
                selected
                  ? "bg-[var(--kp-surface)] text-[var(--kp-accent)] font-semibold shadow-2xs border border-[var(--kp-accent-border)]"
                  : "text-[var(--kp-text-secondary)] hover:text-[var(--kp-text-primary)] hover:bg-[var(--kp-border)]/50"
              }`}
            >
              {option.icon}
              <span>{option.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
