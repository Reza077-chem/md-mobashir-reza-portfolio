import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, Globe, Lock, Menu, Settings2, X } from 'lucide-react';
import { useLanguage, type Language } from '../context/LanguageContext';
import { usePortfolioManager } from '../context/PortfolioManagerContext';
import { UI_COPY } from '../data/translations';
import { PROFILE } from '../data/portfolioData';
import { EditModeBar } from './EditModeBar';
import { PinModal } from './PinModal';

interface DropdownItem {
  to: string;
  label: string;
}

function DesktopDropdown({
  label,
  items,
  matchPaths,
}: {
  label: string;
  items: DropdownItem[];
  matchPaths: string[];
}) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const { pathname } = useLocation();
  const isActive = matchPaths.some((p) => pathname.startsWith(p));

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className={`inline-flex items-center gap-1 py-1.5 text-[14px] font-semibold whitespace-nowrap shrink-0 transition-colors border-b-2 ${
          isActive
            ? 'text-[#0F766E] border-[#0D9488]'
            : 'text-[#1E293B] border-transparent hover:text-[#0F172A]'
        }`}
      >
        {label}
        <ChevronDown
          className={`w-3.5 h-3.5 transition-transform duration-150 ${open ? 'rotate-180' : ''}`}
        />
      </button>
      {open && (
        <div className="absolute left-0 top-full pt-2 z-50 min-w-[250px]">
          <div className="bg-white border border-[#E2E8F0] rounded-lg shadow-xl shadow-[#0F172A]/8 py-1.5">
            {items.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive: linkActive }) =>
                  `block px-4 py-2.5 text-sm whitespace-nowrap transition-colors ${
                    linkActive
                      ? 'bg-[#F0FDFA] text-[#0F766E] font-semibold'
                      : 'text-[#1E293B] hover:bg-[#F8FAFC] hover:text-[#0F172A]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

const LANGUAGE_OPTIONS: Array<{ code: Language; short: string; label: string }> = [
  { code: 'en', short: 'EN', label: 'English' },
  { code: 'bn', short: 'বাংলা', label: 'বাংলা (Bangla)' },
  { code: 'ne', short: 'नेपाली', label: 'नेपाली (Nepali)' },
];

function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const current = LANGUAGE_OPTIONS.find((opt) => opt.code === language) ?? LANGUAGE_OPTIONS[0];

  return (
    <div ref={ref} className="relative shrink-0">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label="Select website language"
        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs sm:text-sm font-semibold text-[#0F766E] bg-[#F0FDFA] hover:bg-[#CCFBF1] border border-[#99F6E4] rounded-md transition-colors whitespace-nowrap"
      >
        <Globe className="w-3.5 h-3.5 shrink-0" strokeWidth={1.9} />
        <span>{current.short}</span>
        <ChevronDown
          className={`w-3.5 h-3.5 transition-transform duration-150 ${open ? 'rotate-180' : ''}`}
        />
      </button>
      {open && (
        <div
          role="listbox"
          aria-label="Language options"
          className="absolute right-0 top-full mt-2 z-50 min-w-[168px] bg-white border border-[#E2E8F0] rounded-lg shadow-xl shadow-[#0F172A]/10 py-1"
        >
          {LANGUAGE_OPTIONS.map((opt) => {
            const active = opt.code === language;
            return (
              <button
                key={opt.code}
                type="button"
                role="option"
                aria-selected={active}
                onClick={() => {
                  setLanguage(opt.code);
                  setOpen(false);
                }}
                className={`w-full text-left px-3.5 py-2 text-sm flex items-center justify-between gap-2 transition-colors ${
                  active
                    ? 'bg-[#F0FDFA] text-[#0F766E] font-bold'
                    : 'text-[#1E293B] hover:bg-[#F8FAFC] hover:text-[#0F172A] font-medium'
                }`}
              >
                <span>{opt.label}</span>
                {active && <span className="w-1.5 h-1.5 rounded-full bg-[#0D9488]" aria-hidden="true" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

export function Layout({ children }: { children: React.ReactNode }) {
  const { language, setLanguage } = useLanguage();
  const { isEditMode, openPinModal, lockEditMode } = usePortfolioManager();
  const t = UI_COPY[language];
  const { pathname } = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setMobileOpen(false);
  }, [pathname]);

  const academicItems: DropdownItem[] = [
    { to: '/about', label: t.nav.about },
    { to: '/academic-profile', label: t.nav.academicProfile },
    { to: '/technical-skills', label: t.nav.technicalSkills },
    { to: '/credentials', label: t.nav.credentials },
    { to: '/teaching', label: t.nav.teaching },
  ];

  const researchItems: DropdownItem[] = [
    { to: '/research-experience', label: t.nav.researchExp },
    { to: '/thesis', label: t.nav.thesis },
    { to: '/research-vision', label: t.nav.researchVision },
    { to: '/gallery', label: t.nav.gallery },
  ];

  const hubItems: DropdownItem[] = [
    { to: '/education-hub', label: t.nav.hub },
    { to: '/blog', label: t.nav.blog },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#1E293B]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2 focus:bg-[#0F172A] focus:text-white focus:rounded-md"
      >
        Skip to main content
      </a>

      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-[#E2E8F0]">
        <div
          aria-hidden="true"
          className="h-[3px] w-full bg-gradient-to-r from-[#0F172A] via-[#1E3A8A] to-[#0D9488]"
        />
        <EditModeBar />
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between gap-6 lg:gap-8">
          {/* Zone 1: Wordmark */}
          <Link
            to="/"
            className="font-display text-[18px] font-bold tracking-[-0.025em] text-[#0F172A] whitespace-nowrap shrink-0 hover:text-[#1E3A8A] transition-colors"
          >
            {language === 'bn'
              ? PROFILE.fullNameBn
              : language === 'ne'
                ? PROFILE.fullNameNe
                : PROFILE.fullName}
          </Link>

          {/* Zone 2: Spacious single-line navigation links */}
          <nav
            className="hidden lg:flex items-center gap-7 xl:gap-8"
            aria-label="Primary navigation"
          >
            <DesktopDropdown
              label={t.nav.academic}
              items={academicItems}
              matchPaths={['/about', '/academic-profile', '/technical-skills', '/credentials', '/teaching']}
            />
            <DesktopDropdown
              label={t.nav.research}
              items={researchItems}
              matchPaths={['/research-experience', '/thesis', '/research-vision', '/gallery']}
            />
            <NavLink
              to="/publications"
              className={({ isActive }) =>
                `py-1.5 text-[14px] font-semibold whitespace-nowrap shrink-0 transition-colors border-b-2 ${
                  isActive
                    ? 'text-[#0D9488] border-[#0D9488]'
                    : 'text-[#334155] border-transparent hover:text-[#0F172A]'
                }`
              }
            >
              {t.nav.publications}
            </NavLink>
            <DesktopDropdown
              label={t.nav.hub}
              items={hubItems}
              matchPaths={['/education-hub', '/blog']}
            />
          </nav>

          {/* Zone 3: Language toggle + Primary Contact CTA */}
          <div className="flex items-center gap-3.5 lg:gap-5 shrink-0">
            <LanguageSwitcher />
            <Link
              to="/contact"
              className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-[#0F172A] hover:bg-[#1E3A8A] rounded-md transition-colors whitespace-nowrap shrink-0 shadow-xs"
            >
              {t.nav.contact}
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-md border border-[#E2E8F0] text-[#0F172A] bg-white"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-[#E2E8F0] bg-white max-h-[80vh] overflow-y-auto">
            <nav className="max-w-[1280px] mx-auto px-5 py-5 space-y-5" aria-label="Mobile navigation">
              <div className="space-y-1">
                <NavLink to="/" className="block py-2 text-sm font-bold text-[#0F172A]">
                  {t.nav.home}
                </NavLink>
                <NavLink to="/publications" className="block py-2 text-sm font-bold text-[#0F172A]">
                  {t.nav.publications}
                </NavLink>
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#475569] mb-1.5">
                  {t.nav.academic}
                </p>
                <div className="space-y-1 border-t border-[#F1F5F9] pt-1.5">
                  {academicItems.map((item) => (
                    <NavLink key={item.to} to={item.to} className="block py-2 text-sm text-[#1E293B]">
                      {item.label}
                    </NavLink>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#475569] mb-1.5">
                  {t.nav.research}
                </p>
                <div className="space-y-1 border-t border-[#F1F5F9] pt-1.5">
                  {researchItems.map((item) => (
                    <NavLink key={item.to} to={item.to} className="block py-2 text-sm text-[#1E293B]">
                      {item.label}
                    </NavLink>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#475569] mb-1.5">
                  {t.nav.hub}
                </p>
                <div className="space-y-1 border-t border-[#F1F5F9] pt-1.5">
                  {hubItems.map((item) => (
                    <NavLink key={item.to} to={item.to} className="block py-2 text-sm text-[#1E293B]">
                      {item.label}
                    </NavLink>
                  ))}
                </div>
              </div>
              <div className="pt-2 border-t border-[#E2E8F0]">
                <p className="text-xs font-bold uppercase tracking-wider text-[#475569] mb-2">
                  Language / भाषा / ভাষা
                </p>
                <div className="grid grid-cols-3 gap-2">
                  {LANGUAGE_OPTIONS.map((opt) => (
                    <button
                      key={opt.code}
                      type="button"
                      onClick={() => setLanguage(opt.code)}
                      className={`px-2 py-2 text-xs font-bold rounded-md border transition-colors ${
                        language === opt.code
                          ? 'bg-[#0F172A] text-white border-[#0F172A]'
                          : 'bg-[#F8FAFC] text-[#1E293B] border-[#CBD5E1]'
                      }`}
                    >
                      {opt.short}
                    </button>
                  ))}
                </div>
              </div>
              <Link
                to="/contact"
                className="block w-full text-center px-4 py-2.5 text-sm font-semibold text-white bg-[#0F172A] rounded-md"
              >
                {t.nav.contact}
              </Link>
            </nav>
          </div>
        )}
      </header>

      <main id="main-content" className="flex-1">
        {children}
      </main>

      <footer className="bg-[#0F172A] text-slate-200 mt-20">
        <div
          aria-hidden="true"
          className="h-[3px] w-full bg-gradient-to-r from-[#0D9488] via-[#0284C7] to-[#1E3A8A]"
        />
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
            <div className="md:col-span-5">
              <p className="font-display text-xl font-bold text-white">
                {language === 'bn'
                  ? PROFILE.fullNameBn
                  : language === 'ne'
                    ? PROFILE.fullNameNe
                    : PROFILE.fullName}
              </p>
              <p className="mt-2.5 text-sm text-slate-300 leading-relaxed max-w-sm">
                {t.footer.role}
              </p>
              <p className="mt-4 text-sm text-slate-200 flex flex-wrap items-center gap-x-2.5 gap-y-1.5">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="hover:text-[#5EEAD4] underline underline-offset-4 decoration-[#0D9488]/70"
                >
                  {PROFILE.email}
                </a>
                <span className="text-slate-400">·</span>
                <a
                  href={PROFILE.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#5EEAD4] underline underline-offset-4 decoration-[#14B8A6]/80"
                >
                  WhatsApp
                </a>
                <span className="text-slate-400">·</span>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#5EEAD4] underline underline-offset-4 decoration-[#14B8A6]/80"
                >
                  LinkedIn
                </a>
                <span className="text-slate-400">·</span>
                <a
                  href={PROFILE.googleScholar}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#5EEAD4] underline underline-offset-4 decoration-[#14B8A6]/80"
                >
                  Google Scholar
                </a>
                <span className="text-slate-400">·</span>
                <a
                  href={PROFILE.researchGate}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#5EEAD4] underline underline-offset-4 decoration-[#14B8A6]/80"
                >
                  ResearchGate
                </a>
              </p>
            </div>

            <div className="md:col-span-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#5EEAD4] mb-3.5">
                {t.footer.academicHeading}
              </h3>
              <ul className="space-y-2.5 text-sm text-slate-300">
                <li><Link to="/about" className="hover:text-white transition-colors">{t.nav.about}</Link></li>
                <li><Link to="/academic-profile" className="hover:text-white transition-colors">{t.nav.academicProfile}</Link></li>
                <li><Link to="/technical-skills" className="hover:text-white transition-colors">{t.nav.technicalSkills}</Link></li>
                <li><Link to="/credentials" className="hover:text-white transition-colors">{t.nav.credentials}</Link></li>
                <li><Link to="/teaching" className="hover:text-white transition-colors">{t.nav.teaching}</Link></li>
              </ul>
            </div>

            <div className="md:col-span-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#5EEAD4] mb-3.5">
                {t.footer.researchHeading}
              </h3>
              <ul className="space-y-2.5 text-sm text-slate-300">
                <li><Link to="/research-experience" className="hover:text-white transition-colors">{t.nav.researchExp}</Link></li>
                <li><Link to="/thesis" className="hover:text-white transition-colors">{t.nav.thesis}</Link></li>
                <li><Link to="/publications" className="hover:text-white transition-colors">{t.nav.publications}</Link></li>
                <li><Link to="/research-vision" className="hover:text-white transition-colors">{t.nav.researchVision}</Link></li>
                <li><Link to="/gallery" className="hover:text-white transition-colors">{t.nav.gallery}</Link></li>
              </ul>
            </div>

            <div className="md:col-span-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#5EEAD4] mb-3.5">
                {t.footer.resourcesHeading}
              </h3>
              <ul className="space-y-2.5 text-sm text-slate-300">
                <li><Link to="/education-hub" className="hover:text-white transition-colors">{t.nav.hub}</Link></li>
                <li><Link to="/blog" className="hover:text-white transition-colors">{t.nav.blog}</Link></li>
                <li><Link to="/contact" className="hover:text-white transition-colors">{t.nav.contact}</Link></li>
              </ul>
            </div>
          </div>

          <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-slate-300">
            <p>© {new Date().getFullYear()} {t.footer.rights}</p>
            <button
              type="button"
              onClick={isEditMode ? lockEditMode : openPinModal}
              className="inline-flex items-center gap-1.5 text-slate-400 hover:text-[#5EEAD4] transition-colors self-start sm:self-auto"
            >
              {isEditMode ? (
                <>
                  <Lock className="w-3.5 h-3.5" />
                  <span>Lock Portfolio Manager</span>
                </>
              ) : (
                <>
                  <Settings2 className="w-3.5 h-3.5" />
                  <span>Portfolio Manager</span>
                </>
              )}
            </button>
          </div>
        </div>
      </footer>

      <PinModal />
    </div>
  );
}
