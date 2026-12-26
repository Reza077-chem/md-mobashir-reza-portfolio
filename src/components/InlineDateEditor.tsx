import { useState } from 'react';
import { Check, Pencil, X } from 'lucide-react';
import { usePortfolioManager } from '../context/PortfolioManagerContext';

interface InlineDateEditorProps {
  dateKey: string;
  defaultValue: string;
  className?: string;
  label?: string;
}

export function InlineDateEditor({
  dateKey,
  defaultValue,
  className = '',
  label = 'date',
}: InlineDateEditorProps) {
  const { isEditMode, getDate, setDate } = usePortfolioManager();
  const currentValue = getDate(dateKey, defaultValue);
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(currentValue);

  if (!isEditMode) {
    return <span className={`tabular-nums ${className}`}>{currentValue}</span>;
  }

  if (editing) {
    return (
      <span className="inline-flex items-center gap-1.5 flex-wrap">
        <input
          type="text"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              setDate(dateKey, draft || defaultValue);
              setEditing(false);
            }
            if (e.key === 'Escape') {
              setDraft(currentValue);
              setEditing(false);
            }
          }}
          autoFocus
          aria-label={`Edit ${label}`}
          className="px-2 py-0.5 text-xs font-mono text-[#0F172A] bg-white border border-[#0D9488] rounded-md w-44"
        />
        <button
          type="button"
          onClick={() => {
            setDate(dateKey, draft || defaultValue);
            setEditing(false);
          }}
          aria-label="Save date"
          className="w-6 h-6 inline-flex items-center justify-center rounded-md bg-[#0D9488] text-white hover:bg-[#0F766E]"
        >
          <Check className="w-3.5 h-3.5" />
        </button>
        <button
          type="button"
          onClick={() => {
            setDraft(currentValue);
            setEditing(false);
          }}
          aria-label="Cancel date edit"
          className="w-6 h-6 inline-flex items-center justify-center rounded-md bg-[#E2E8F0] text-[#334155] hover:bg-[#CBD5E1]"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-1.5">
      <span className={`tabular-nums ${className}`}>{currentValue}</span>
      <button
        type="button"
        onClick={() => {
          setDraft(currentValue);
          setEditing(true);
        }}
        title={`Edit ${label}`}
        aria-label={`Edit ${label}`}
        className="inline-flex items-center justify-center w-5 h-5 rounded text-[#0D9488] bg-[#CCFBF1] hover:bg-[#99F6E4] transition-colors"
      >
        <Pencil className="w-3 h-3" strokeWidth={2} />
      </button>
    </span>
  );
}
