interface SectionHeaderProps {
  kicker?: string;
  title: string;
  subtitle?: string;
  as?: 'h1' | 'h2' | 'h3';
  tone?: 'light' | 'dark';
  className?: string;
}

export function SectionHeader({
  kicker,
  title,
  subtitle,
  as = 'h2',
  tone = 'light',
  className = '',
}: SectionHeaderProps) {
  const isDark = tone === 'dark';
  const Tag = as;

  const headingClasses =
    as === 'h1'
      ? 'text-[clamp(2.25rem,3.6vw,2.9rem)] font-bold leading-[1.12] tracking-[-0.025em]'
      : as === 'h2'
        ? 'text-[clamp(1.5rem,2.2vw,1.8rem)] font-bold leading-[1.22] tracking-[-0.02em]'
        : 'text-[19px] font-semibold leading-[1.3]';

  return (
    <div className={`max-w-3xl ${className}`}>
      {kicker && (
        <div className="flex items-center gap-2.5 mb-2.5">
          <span
            aria-hidden="true"
            className={`inline-block w-7 h-[3px] rounded-full ${
              isDark ? 'bg-[#14B8A6]' : 'bg-[#0D9488]'
            }`}
          />
          <p
            className={`text-xs font-bold tracking-[0.07em] uppercase ${
              isDark ? 'text-[#5EEAD4]' : 'text-[#0F766E]'
            }`}
          >
            {kicker}
          </p>
        </div>
      )}
      <Tag className={`${headingClasses} text-balance ${isDark ? 'text-white' : 'text-[#0F172A]'}`}>
        {title}
      </Tag>
      {subtitle && (
        <p
          className={`mt-3 text-base leading-[1.68] max-w-[68ch] ${
            isDark ? 'text-slate-100' : 'text-[#1E293B]'
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
