import { useRef } from 'react';
import { Upload, X } from 'lucide-react';
import { usePortfolioAssets } from '../context/PortfolioAssetsContext';
import { useLanguage } from '../context/LanguageContext';

interface PortraitFrameProps {
  compact?: boolean;
  showUploadHint?: boolean;
  className?: string;
}

export function PortraitFrame({ compact = false, showUploadHint = true, className = '' }: PortraitFrameProps) {
  const { profilePhotoUrl, setProfilePhoto, clearProfilePhoto } = usePortfolioAssets();
  const { isBn } = useLanguage();
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && file.type.startsWith('image/')) {
      setProfilePhoto(file);
    }
    e.target.value = '';
  };

  return (
    <div className={`flex flex-col ${className}`}>
      <div
        className={`relative overflow-hidden rounded-lg border border-[#DCE3EB] bg-gradient-to-br from-[#0B1F3A] via-[#132D52] to-[#0A5353] ${
          compact ? 'w-24 h-24 sm:w-28 sm:h-28' : 'w-full aspect-[4/5] max-w-[320px]'
        }`}
      >
        {profilePhotoUrl ? (
          <img
            src={profilePhotoUrl}
            alt="Md Mobashir Reza — Professional Portrait"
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
                stroke="#B88E40"
                strokeWidth="1.25"
                opacity="0.7"
              />
              <polygon
                points="40,16 61,28 61,52 40,64 19,52 19,28"
                fill="none"
                stroke="#7CC4C4"
                strokeWidth="1"
                opacity="0.55"
              />
              <text
                x="40"
                y="45"
                textAnchor="middle"
                fill="#FFFFFF"
                fontFamily="Manrope, sans-serif"
                fontWeight="700"
                fontSize="16"
                letterSpacing="1.5"
              >
                MMR
              </text>
            </svg>
            {!compact && (
              <>
                <p className="text-sm font-semibold text-white">Md Mobashir Reza</p>
                <p className="mt-1 text-xs text-slate-300 leading-relaxed max-w-[200px]">
                  {isBn
                    ? 'প্রকৃত প্রোফাইল ছবির জন্য সংরক্ষিত স্থান'
                    : 'Replaceable space for verified headshot'}
                </p>
              </>
            )}
          </div>
        )}
      </div>

      {showUploadHint && (
        <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs">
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
            className="inline-flex items-center gap-1.5 text-[#0D6E6E] hover:text-[#0B1F3A] font-medium transition-colors whitespace-nowrap"
          >
            <Upload className="w-3.5 h-3.5" strokeWidth={1.75} />
            {profilePhotoUrl
              ? isBn
                ? 'ছবি পরিবর্তন করুন'
                : 'Change photo'
              : isBn
                ? 'নিজের ছবি যুক্ত করুন'
                : 'Attach your photo'}
          </button>
          {profilePhotoUrl && (
            <button
              type="button"
              onClick={clearProfilePhoto}
              className="inline-flex items-center gap-1 text-[#475569] hover:text-red-700 transition-colors whitespace-nowrap"
            >
              <X className="w-3.5 h-3.5" strokeWidth={1.75} />
              {isBn ? 'সরান' : 'Reset'}
            </button>
          )}
        </div>
      )}
    </div>
  );
}
