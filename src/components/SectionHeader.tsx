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
      ? 'text-[clamp(2rem,3.6vw,3.15rem)] font-bold leading-[1.12] tracking-[-0.025em]'
      : as === 'h2'
        ? 'text-[clamp(1.5rem,2.4vw,2.1rem)] font-bold leading-[1.2] tracking-[-0.02em]'
        : 'text-xl font-semibold leading-[1.3]';

  return (
    <div className={`max-w-3xl ${className}`}>
      {kicker && (
        <div className="flex items-center gap-2.5 mb-2.5">
          <span
            aria-hidden="true"
            className={`inline-block w-6 h-[2px] rounded-full ${
              isDark ? 'bg-[#C89732]' : 'bg-gradient-to-r from-[#0D7A7A] to-[#C89732]'
            }`}
          />
          <p
            className={`text-xs font-semibold tracking-[0.05em] ${
              isDark ? 'text-[#9EE0DC]' : 'text-[#0D7A7A]'
            }`}
          >
            {kicker}
          </p>
        </div>
      )}
      <Tag className={`${headingClasses} text-balance ${isDark ? 'text-white' : 'text-[#0B1F3A]'}`}>
        {title}
      </Tag>
      {subtitle && (
        <p
          className={`mt-3 text-[15px] sm:text-base leading-[1.65] max-w-[68ch] ${
            isDark ? 'text-slate-200' : 'text-[#475569]'
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
