import { useRef } from 'react';
import { Download, Lock, RotateCcw, Upload } from 'lucide-react';
import { usePortfolioManager } from '../context/PortfolioManagerContext';

export function EditModeBar() {
  const { isEditMode, exportBackup, importBackup, resetToDefaults, lockEditMode } =
    usePortfolioManager();
  const importRef = useRef<HTMLInputElement>(null);

  if (!isEditMode) return null;

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      importBackup(file);
    }
    e.target.value = '';
  };

  return (
    <div className="bg-[#0F172A] text-white border-b border-[#0D9488]/60">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className="px-2.5 py-0.5 text-[11px] font-semibold rounded-full bg-[#0D9488] text-white whitespace-nowrap">
            Edit Mode Active
          </span>
          <span className="text-xs text-slate-300 hidden sm:inline">
            Click pencil icons to edit dates, or use + Add / Upload buttons across pages.
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <input
            ref={importRef}
            type="file"
            accept="application/json,.json"
            onChange={handleImport}
            className="hidden"
            aria-label="Import backup JSON"
          />
          <button
            type="button"
            onClick={exportBackup}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md bg-[#1E3A8A] hover:bg-[#1D4ED8] text-white transition-colors whitespace-nowrap"
          >
            <Download className="w-3.5 h-3.5" />
            Export Backup (.json)
          </button>
          <button
            type="button"
            onClick={() => importRef.current?.click()}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md bg-white/10 hover:bg-white/20 text-white transition-colors whitespace-nowrap"
          >
            <Upload className="w-3.5 h-3.5" />
            Import Backup
          </button>
          <button
            type="button"
            onClick={() => {
              if (window.confirm('Reset all local edits and uploaded attachments back to defaults?')) {
                resetToDefaults();
              }
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md text-slate-300 hover:text-white hover:bg-white/10 transition-colors whitespace-nowrap"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
          <button
            type="button"
            onClick={lockEditMode}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md bg-[#0D9488] hover:bg-[#0F766E] text-white transition-colors whitespace-nowrap"
          >
            <Lock className="w-3.5 h-3.5" />
            Lock &amp; Exit
          </button>
        </div>
      </div>
    </div>
  );
}
