import { useRef } from 'react';
import { Upload, X } from 'lucide-react';
import { usePortfolioManager } from '../context/PortfolioManagerContext';
import { useLanguage } from '../context/LanguageContext';

interface PortraitFrameProps {
  compact?: boolean;
  showEditControls?: boolean;
  className?: string;
}

const DEFAULT_PORTRAIT_URL = '/assets/aistudio/md_reza_fe6559f7.jpeg';

export function PortraitFrame({
  compact = false,
  showEditControls = true,
  className = '',
}: PortraitFrameProps) {
  const { files, attachFile, removeFile, isEditMode } = usePortfolioManager();
  const { isBn } = useLanguage();
  const inputRef = useRef<HTMLInputElement>(null);

  const portraitFile = files['profile-photo'];
  const photoUrl = portraitFile?.dataUrl ?? DEFAULT_PORTRAIT_URL;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && file.type.startsWith('image/')) {
      attachFile('profile-photo', file);
    }
    e.target.value = '';
  };

  return (
    <div className={`flex flex-col ${className}`}>
      <div
        className={`relative overflow-hidden rounded-xl border border-[#E2E8F0] shadow-sm ${
          photoUrl ? 'bg-[#ECECED]' : 'bg-gradient-to-br from-[#0F172A] via-[#1E3A8A] to-[#0D9488]'
        } ${
          compact ? 'w-24 h-24 sm:w-28 sm:h-28' : 'w-full aspect-square max-w-[340px]'
        }`}
      >
        {photoUrl ? (
          <img
            src={photoUrl}
            alt="Md Mobashir Reza — Professional Portrait"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-top"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center select-none">
            <svg
              viewBox="0 0 80 80"
              className={compact ? 'w-11 h-11 mb-1' : 'w-20 h-20 mb-4'}
              aria-hidden="true"
            >
              <polygon
                points="40,6 70,23 70,57 40,74 10,57 10,23"
                fill="none"
                stroke="#5EEAD4"
                strokeWidth="1.5"
                opacity="0.85"
              />
              <polygon
                points="40,16 61,28 61,52 40,64 19,52 19,28"
                fill="none"
                stroke="#38BDF8"
                strokeWidth="1"
                opacity="0.6"
              />
              <text
                x="40"
                y="45"
                textAnchor="middle"
                fill="#FFFFFF"
                fontFamily="Manrope, sans-serif"
                fontWeight="800"
                fontSize="16"
                letterSpacing="1.5"
              >
                MMR
              </text>
            </svg>
            {!compact && (
              <>
                <p className="text-base font-bold text-white">Md Mobashir Reza</p>
                <p className="mt-1 text-xs text-slate-200 leading-relaxed max-w-[210px]">
                  {isBn
                    ? 'কেমিক্যাল ইঞ্জিনিয়ারিং স্নাতক · এনার্জি ম্যাটেরিয়ালস'
                    : 'Chemical Engineering · Energy Materials'}
                </p>
              </>
            )}
          </div>
        )}
      </div>

      {showEditControls && isEditMode && (
        <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs">
          <input
            ref={inputRef}
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="hidden"
            aria-label="Upload profile portrait"
          />
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#CCFBF1] text-[#0F766E] hover:bg-[#99F6E4] font-semibold transition-colors whitespace-nowrap"
          >
            <Upload className="w-3.5 h-3.5" strokeWidth={1.9} />
            {photoUrl
              ? isBn
                ? 'ছবি পরিবর্তন করুন'
                : 'Change portrait'
              : isBn
                ? 'হেডশট আপলোড করুন'
                : 'Upload portrait'}
          </button>
          {portraitFile && (
            <button
              type="button"
              onClick={() => removeFile('profile-photo')}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md bg-[#F1F5F9] text-[#334155] hover:text-[#991B1B] transition-colors whitespace-nowrap"
            >
              <X className="w-3.5 h-3.5" strokeWidth={1.9} />
              {isBn ? 'রিসেট' : 'Reset'}
            </button>
          )}
        </div>
      )}
    </div>
  );
}
