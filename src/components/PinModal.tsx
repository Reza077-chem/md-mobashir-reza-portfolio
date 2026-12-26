import { useState } from 'react';
import { Lock } from 'lucide-react';
import { usePortfolioManager } from '../context/PortfolioManagerContext';
import { Modal } from './Modal';

export function PinModal() {
  const { pinModalOpen, closePinModal, unlockWithPin } = usePortfolioManager();
  const [pin, setPin] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const ok = unlockWithPin(pin);
    if (ok) {
      setPin('');
      setError(null);
    } else {
      setError('Incorrect PIN. Please try again.');
    }
  };

  return (
    <Modal
      open={pinModalOpen}
      onClose={() => {
        setPin('');
        setError(null);
        closePinModal();
      }}
      title="Portfolio Manager"
      subtitle="Enter your manager PIN to enable direct no-code editing in this browser."
      maxWidthClass="max-w-md"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="manager-pin-input" className="block text-xs font-semibold text-[#0F172A] mb-1.5">
            Manager PIN
          </label>
          <input
            id="manager-pin-input"
            type="password"
            inputMode="numeric"
            value={pin}
            onChange={(e) => {
              setPin(e.target.value);
              setError(null);
            }}
            placeholder="Enter PIN"
            autoFocus
            className="w-full px-3.5 py-2.5 text-sm font-mono bg-white border border-[#CBD5E1] rounded-md text-[#0F172A]"
          />
        </div>

        {error && (
          <p role="alert" className="text-xs font-medium text-[#991B1B] bg-[#FEF2F2] border border-[#FECACA] rounded-md px-3 py-2">
            {error}
          </p>
        )}

        <div className="flex items-center justify-end gap-2 pt-2">
          <button
            type="button"
            onClick={closePinModal}
            className="px-4 py-2 text-sm font-medium text-[#334155] bg-white border border-[#CBD5E1] hover:bg-[#F8FAFC] rounded-md"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-white bg-[#0F172A] hover:bg-[#1E3A8A] rounded-md transition-colors"
          >
            <Lock className="w-3.5 h-3.5" />
            Unlock Edit Mode
          </button>
        </div>
      </form>
    </Modal>
  );
}
