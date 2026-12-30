
import type { ReactNode } from "react";

/* ------------------------------------------------------------------ */
/* Field wrappers                                                      */
/* ------------------------------------------------------------------ */

export function Field({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-xs font-medium tracking-wide text-[var(--muted-text)] uppercase">
        {label}
      </span>
      {children}
      {hint ? (
        <span className="mt-1.5 block text-xs text-[var(--muted-text)]/70">
          {hint}
        </span>
      ) : null}
    </label>
  );
}

const inputClass =
  "w-full rounded-lg border border-[var(--line)] bg-[var(--chip)] px-3.5 py-2.5 text-sm text-[var(--text)] outline-none transition-colors placeholder:text-[var(--muted-text)]/60 focus:border-[var(--accent)]";

export function TextInput({
  value,
  onChange,
  placeholder,
  type = "text",
}: {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  type?: string;
}) {
  return (
    <input
      type={type}
      value={value}
      placeholder={placeholder}
      onChange={(e) => onChange(e.target.value)}
      className={inputClass}
    />
  );
}

export function TextArea({
  value,
  onChange,
  rows = 4,
  placeholder,
}: {
  value: string;
  onChange: (value: string) => void;
  rows?: number;
  placeholder?: string;
}) {
  return (
    <textarea
      value={value}
      rows={rows}
      placeholder={placeholder}
      onChange={(e) => onChange(e.target.value)}
      className={`${inputClass} resize-y leading-relaxed`}
    />
  );
}

export function Toggle({
  checked,
  onChange,
  label,
}: {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className="flex items-center gap-3"
    >
      <span
        className={`relative h-6 w-11 rounded-full transition-colors ${
          checked ? "bg-[var(--accent)]" : "bg-[var(--line)]"
        }`}
      >
        <span
          className={`absolute top-0.5 left-0.5 h-5 w-5 rounded-full bg-white transition-transform ${
            checked ? "translate-x-5" : "translate-x-0"
          }`}
        />
      </span>
      <span className="text-sm text-[var(--muted-text)]">{label}</span>
    </button>
  );
}

/* ------------------------------------------------------------------ */
/* String list editor (paragraphs, highlights, technologies, …)       */
/* ------------------------------------------------------------------ */

export function StringListEditor({
  values,
  onChange,
  placeholder = "Add an item…",
  multiline = false,
  addLabel = "Add item",
}: {
  values: string[];
  onChange: (values: string[]) => void;
  placeholder?: string;
  multiline?: boolean;
  addLabel?: string;
}) {
  const update = (index: number, next: string) => {
    const copy = [...values];
    copy[index] = next;
    onChange(copy);
  };

  const remove = (index: number) => {
    onChange(values.filter((_, i) => i !== index));
  };

  const move = (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= values.length) return;
    const copy = [...values];
    const a = copy[index];
    const b = copy[target];
    if (a === undefined || b === undefined) return;
    copy[index] = b;
    copy[target] = a;
    onChange(copy);
  };

  const add = () => onChange([...values, ""]);

  return (
    <div className="space-y-2.5">
      {values.map((value, index) => (
        <div key={index} className="flex items-start gap-2">
          <div className="min-w-0 flex-1">
            {multiline ? (
              <TextArea
                value={value}
                rows={3}
                onChange={(next) => update(index, next)}
                placeholder={placeholder}
              />
            ) : (
              <TextInput
                value={value}
                onChange={(next) => update(index, next)}
                placeholder={placeholder}
              />
            )}
          </div>
          <div className="flex shrink-0 flex-col gap-1">
            <button
              type="button"
              onClick={() => move(index, -1)}
              aria-label="Move up"
              className="rounded border border-[var(--line)] px-2 py-1 text-[10px] text-[var(--muted-text)] transition-colors hover:border-[var(--accent-dim)] hover:text-[var(--text)]"
            >
              ↑
            </button>
            <button
              type="button"
              onClick={() => move(index, 1)}
              aria-label="Move down"
              className="rounded border border-[var(--line)] px-2 py-1 text-[10px] text-[var(--muted-text)] transition-colors hover:border-[var(--accent-dim)] hover:text-[var(--text)]"
            >
              ↓
            </button>
          </div>
          <button
            type="button"
            onClick={() => remove(index)}
            aria-label="Remove item"
            className="shrink-0 rounded border border-[var(--line)] px-2 py-1.5 text-[10px] text-[var(--muted-text)] transition-colors hover:border-red-500/40 hover:text-red-300"
          >
            Remove
          </button>
        </div>
      ))}

      <button
        type="button"
        onClick={add}
        className="rounded-lg border border-dashed border-[var(--line)] px-3 py-2 text-xs text-[var(--muted-text)] transition-colors hover:border-[var(--accent-dim)] hover:text-[var(--accent-soft)]"
      >
        + {addLabel}
      </button>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Layout helpers                                                      */
/* ------------------------------------------------------------------ */

export function EditorCard({
  title,
  description,
  onRemove,
  onMove,
  children,
}: {
  title: string;
  description?: string;
  onRemove?: () => void;
  onMove?: (direction: -1 | 1) => void;
  children: ReactNode;
}) {
  return (
    <div className="rounded-xl border border-[var(--line)] bg-[var(--card)] p-5">
      <div className="mb-4 flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="truncate text-sm font-semibold text-[var(--text)]">
            {title}
          </h3>
          {description ? (
            <p className="mt-1 text-xs text-[var(--muted-text)]">{description}</p>
          ) : null}
        </div>
        <div className="flex shrink-0 items-center gap-1.5">
          {onMove ? (
            <>
              <button
                type="button"
                onClick={() => onMove(-1)}
                aria-label={`Move ${title} up`}
                className="rounded-lg border border-[var(--line)] px-2.5 py-1.5 text-xs text-[var(--muted-text)] transition-colors hover:border-[var(--accent-dim)] hover:text-[var(--text)]"
              >
                ↑
              </button>
              <button
                type="button"
                onClick={() => onMove(1)}
                aria-label={`Move ${title} down`}
                className="rounded-lg border border-[var(--line)] px-2.5 py-1.5 text-xs text-[var(--muted-text)] transition-colors hover:border-[var(--accent-dim)] hover:text-[var(--text)]"
              >
                ↓
              </button>
            </>
          ) : null}
          {onRemove ? (
            <button
              type="button"
              onClick={() => {
                if (window.confirm(`Delete "${title}"? It is removed from the site when you save.`)) {
                  onRemove();
                }
              }}
              aria-label={`Delete ${title}`}
              className="rounded-lg border border-[var(--line)] px-3 py-1.5 text-xs text-[var(--muted-text)] transition-colors hover:border-red-500/40 hover:text-red-300"
            >
              Delete
            </button>
          ) : null}
        </div>
      </div>
      <div className="space-y-4">{children}</div>
    </div>
  );
}

export function SaveBar({
  dirty,
  saving,
  saved,
  onSave,
  onReset,
}: {
  dirty: boolean;
  saving: boolean;
  saved: boolean;
  onSave: () => void;
  onReset: () => void;
}) {
  return (
    <div className="sticky bottom-0 z-30 -mx-4 mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--line)] bg-[var(--nav-bg)]/95 px-4 py-3 backdrop-blur-xl">
      <p className="text-xs text-[var(--muted-text)]">
        {saved
          ? "All changes saved."
          : dirty
            ? "You have unsaved changes."
            : "Everything is up to date."}
      </p>
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={onReset}
          disabled={!dirty || saving}
          className="rounded-lg border border-[var(--line)] px-4 py-2 text-xs font-medium text-[var(--muted-text)] transition-colors hover:border-[var(--accent-dim)] hover:text-[var(--text)] disabled:opacity-40"
        >
          Reset
        </button>
        <button
          type="button"
          onClick={onSave}
          disabled={!dirty || saving}
          className="rounded-lg bg-[var(--accent)] px-5 py-2 text-xs font-semibold text-[var(--accent-contrast)] transition-opacity hover:opacity-90 disabled:opacity-40"
        >
          {saving ? "Saving…" : "Save changes"}
        </button>
      </div>
    </div>
  );
}
