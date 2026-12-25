import { useState } from 'react';
import { Atom } from 'lucide-react';

interface AcademicImageProps {
  src: string;
  alt: string;
  caption?: string;
  aspectClassName?: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  onClick?: () => void;
}

export function AcademicImage({
  src,
  alt,
  caption,
  aspectClassName = 'aspect-[16/10]',
  className = '',
  imgClassName = '',
  priority = false,
  onClick,
}: AcademicImageProps) {
  const [failed, setFailed] = useState(false);

  const inner = (
    <div
      className={`relative overflow-hidden bg-[#0B1F3A] border border-[#DCE3EB] rounded-lg ${aspectClassName} ${
        onClick ? 'cursor-zoom-in group' : ''
      } ${className}`}
    >
      {!failed ? (
        <img
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className={`w-full h-full object-cover transition-transform duration-300 ${
            onClick ? 'group-hover:scale-[1.02]' : ''
          } ${imgClassName}`}
        />
      ) : (
        <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#0B1F3A] to-[#132D52] text-slate-200">
          <Atom className="w-8 h-8 text-[#7CC4C4] mb-3" strokeWidth={1.5} />
          <p className="text-xs leading-relaxed max-w-xs">{alt}</p>
        </div>
      )}
    </div>
  );

  return (
    <figure className="w-full">
      {onClick ? (
        <button type="button" onClick={onClick} className="w-full text-left block rounded-lg focus-visible:outline-2">
          {inner}
        </button>
      ) : (
        inner
      )}
      {caption && (
        <figcaption className="mt-2.5 text-xs leading-relaxed text-[#475569]">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
