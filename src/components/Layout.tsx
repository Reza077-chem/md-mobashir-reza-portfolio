import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, Globe, Menu, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { UI_COPY } from '../data/translations';
import { PROFILE } from '../data/portfolioData';

interface DropdownItem {
  to: string;
  label: string;
}

function DesktopDropdown({ label, items, matchPaths }: { label: string; items: DropdownItem[]; matchPaths: string[] }) {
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
        className={`inline-flex items-center gap-1 py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
          isActive ? 'text-[#0B1F3A] border-b border-[#0D6E6E]' : 'text-[#475569] hover:text-[#0B1F3A]'
        }`}
      >
        {label}
        <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-150 ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <div className="absolute left-0 top-full pt-2 z-50 min-w-[230px]">
          <div className="bg-white border border-[#DCE3EB] rounded-lg shadow-lg py-1.5">
            {items.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive: linkActive }) =>
                  `block px-4 py-2 text-sm whitespace-nowrap transition-colors ${
                    linkActive
                      ? 'bg-[#EEF2F6] text-[#0B1F3A] font-semibold'
                      : 'text-[#334155] hover:bg-[#F6F8FA] hover:text-[#0B1F3A]'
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

export function Layout({ children }: { children: React.ReactNode }) {
  const { language, toggleLanguage } = useLanguage();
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
    <div className="min-h-screen flex flex-col bg-[#F6F8FA] text-[#1E293B]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2 focus:bg-[#0B1F3A] focus:text-white focus:rounded-md"
      >
        Skip to main content
      </a>

      {/* Clean 3-Zone Top Bar */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-[#D6E0EB]">
        <div
          aria-hidden="true"
          className="h-[3px] w-full bg-gradient-to-r from-[#0B1F3A] via-[#0D7A7A] to-[#C89732]"
        />
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-6">
          {/* Zone 1: Single-line wordmark */}
          <Link
            to="/"
            className="font-display text-[17px] font-bold tracking-[-0.02em] text-[#0B1F3A] whitespace-nowrap shrink-0"
          >
            {language === 'bn' ? PROFILE.fullNameBn : PROFILE.fullName}
          </Link>

          {/* Zone 2: Concise single-line navigation links */}
          <nav className="hidden lg:flex items-center gap-7" aria-label="Primary navigation">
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
                `py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
                  isActive ? 'text-[#0B1F3A] border-b border-[#0D6E6E]' : 'text-[#475569] hover:text-[#0B1F3A]'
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
            <button
              type="button"
              onClick={toggleLanguage}
              className="inline-flex items-center gap-1.5 py-1 text-sm font-medium text-[#0D6E6E] hover:text-[#0B1F3A] transition-colors whitespace-nowrap shrink-0"
              aria-label="Switch language between English and Bangla"
            >
              <Globe className="w-3.5 h-3.5" strokeWidth={1.8} />
              <span>{language === 'en' ? 'বাংলা' : 'English'}</span>
            </button>
          </nav>

          {/* Zone 3: Single Primary Action (+ Mobile menu button) */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={toggleLanguage}
              className="lg:hidden inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-[#0D6E6E] border border-[#DCE3EB] rounded-md bg-white whitespace-nowrap shrink-0"
              aria-label="Switch language"
            >
              <Globe className="w-3.5 h-3.5" strokeWidth={1.75} />
              {language === 'en' ? 'বাংলা' : 'EN'}
            </button>
            <Link
              to="/contact"
              className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-medium text-white bg-[#0B1F3A] hover:bg-[#132D52] rounded-md transition-colors whitespace-nowrap shrink-0"
            >
              {t.nav.contact}
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-md border border-[#DCE3EB] text-[#0B1F3A] bg-white"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Drawer */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-[#DCE3EB] bg-white max-h-[80vh] overflow-y-auto">
            <nav className="max-w-[1200px] mx-auto px-4 py-4 space-y-5" aria-label="Mobile navigation">
              <div className="space-y-1">
                <NavLink to="/" className="block py-2 text-sm font-semibold text-[#0B1F3A]">
                  {t.nav.home}
                </NavLink>
                <NavLink to="/publications" className="block py-2 text-sm font-semibold text-[#0B1F3A]">
                  {t.nav.publications}
                </NavLink>
              </div>
              <div>
                <p className="text-xs font-semibold text-[#64748B] mb-1.5">{t.nav.academic}</p>
                <div className="space-y-1 border-t border-[#EEF2F6] pt-1.5">
                  {academicItems.map((item) => (
                    <NavLink key={item.to} to={item.to} className="block py-2 text-sm text-[#334155]">
                      {item.label}
                    </NavLink>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-xs font-semibold text-[#64748B] mb-1.5">{t.nav.research}</p>
                <div className="space-y-1 border-t border-[#EEF2F6] pt-1.5">
                  {researchItems.map((item) => (
                    <NavLink key={item.to} to={item.to} className="block py-2 text-sm text-[#334155]">
                      {item.label}
                    </NavLink>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-xs font-semibold text-[#64748B] mb-1.5">{t.nav.hub}</p>
                <div className="space-y-1 border-t border-[#EEF2F6] pt-1.5">
                  {hubItems.map((item) => (
                    <NavLink key={item.to} to={item.to} className="block py-2 text-sm text-[#334155]">
                      {item.label}
                    </NavLink>
                  ))}
                </div>
              </div>
              <Link
                to="/contact"
                className="block w-full text-center px-4 py-2.5 text-sm font-medium text-white bg-[#0B1F3A] rounded-md"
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

      <footer className="bg-gradient-to-br from-[#081930] via-[#0B2342] to-[#0B4A4F] text-slate-200 mt-20">
        <div
          aria-hidden="true"
          className="h-[3px] w-full bg-gradient-to-r from-[#C89732] via-[#14A3A3] to-[#1D4E89]"
        />
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
            <div className="md:col-span-5">
              <p className="font-display text-lg font-bold text-white">
                {language === 'bn' ? PROFILE.fullNameBn : PROFILE.fullName}
              </p>
              <p className="mt-2 text-sm text-slate-300 leading-relaxed max-w-sm">
                {t.footer.role}
              </p>
              <p className="mt-4 text-sm text-slate-300 flex flex-wrap items-center gap-x-2 gap-y-1">
                <a href={`mailto:${PROFILE.email}`} className="hover:text-white underline underline-offset-4 decoration-[#7CC4C4]/60">
                  {PROFILE.email}
                </a>
                <span className="text-slate-500">·</span>
                <a
                  href={PROFILE.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white underline underline-offset-4 decoration-[#7CC4C4]/60"
                >
                  WhatsApp
                </a>
                <span className="text-slate-500">·</span>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white underline underline-offset-4 decoration-[#7CC4C4]/60"
                >
                  LinkedIn
                </a>
              </p>
            </div>

            <div className="md:col-span-2">
              <h3 className="text-xs font-semibold text-[#7CC4C4] mb-3">{t.footer.academicHeading}</h3>
              <ul className="space-y-2 text-sm text-slate-300">
                <li><Link to="/about" className="hover:text-white transition-colors">{t.nav.about}</Link></li>
                <li><Link to="/academic-profile" className="hover:text-white transition-colors">{t.nav.academicProfile}</Link></li>
                <li><Link to="/technical-skills" className="hover:text-white transition-colors">{t.nav.technicalSkills}</Link></li>
                <li><Link to="/credentials" className="hover:text-white transition-colors">{t.nav.credentials}</Link></li>
                <li><Link to="/teaching" className="hover:text-white transition-colors">{t.nav.teaching}</Link></li>
              </ul>
            </div>

            <div className="md:col-span-3">
              <h3 className="text-xs font-semibold text-[#7CC4C4] mb-3">{t.footer.researchHeading}</h3>
              <ul className="space-y-2 text-sm text-slate-300">
                <li><Link to="/research-experience" className="hover:text-white transition-colors">{t.nav.researchExp}</Link></li>
                <li><Link to="/thesis" className="hover:text-white transition-colors">{t.nav.thesis}</Link></li>
                <li><Link to="/publications" className="hover:text-white transition-colors">{t.nav.publications}</Link></li>
                <li><Link to="/research-vision" className="hover:text-white transition-colors">{t.nav.researchVision}</Link></li>
                <li><Link to="/gallery" className="hover:text-white transition-colors">{t.nav.gallery}</Link></li>
              </ul>
            </div>

            <div className="md:col-span-2">
              <h3 className="text-xs font-semibold text-[#7CC4C4] mb-3">{t.footer.resourcesHeading}</h3>
              <ul className="space-y-2 text-sm text-slate-300">
                <li><Link to="/education-hub" className="hover:text-white transition-colors">{t.nav.hub}</Link></li>
                <li><Link to="/blog" className="hover:text-white transition-colors">{t.nav.blog}</Link></li>
                <li><Link to="/contact" className="hover:text-white transition-colors">{t.nav.contact}</Link></li>
              </ul>
            </div>
          </div>

          <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-slate-400">
            <p>© {new Date().getFullYear()} {t.footer.rights}</p>
            <p className="max-w-xl sm:text-right leading-relaxed">{t.footer.disclaimer}</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
