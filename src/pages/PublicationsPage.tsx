import { useRef, useState } from 'react';
import { Check, Copy, Download, Upload } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { usePortfolioAssets } from '../context/PortfolioAssetsContext';
import { UI_COPY } from '../data/translations';
import { PUBLICATIONS, type PublicationItem } from '../data/portfolioData';
import { PageMeta } from '../components/PageMeta';
import { SectionHeader } from '../components/SectionHeader';

type FilterType = 'all' | 'published' | 'under-review' | 'poster';

export function PublicationsPage() {
  const { language, isBn } = useLanguage();
  const { documents, attachDocument } = usePortfolioAssets();
  const t = UI_COPY[language];
  const [filter, setFilter] = useState<FilterType>('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const posterInputRef = useRef<HTMLInputElement>(null);

  const posterDoc = documents['research-poster'];

  const filtered = filter === 'all' ? PUBLICATIONS : PUBLICATIONS.filter((p) => p.type === filter);

  const handleCopyCitation = async (pub: PublicationItem) => {
    const text = `${pub.authors} (${pub.year}). ${pub.title}. ${pub.venue}. [${pub.statusLabel}]`;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(pub.id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // Clipboard blocked in sandboxed preview
    }
  };

  const handlePosterAttach = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      attachDocument('research-poster', file);
    }
    e.target.value = '';
  };

  const tabs: { key: FilterType; label: string }[] = [
    { key: 'all', label: t.publications.filterAll },
    { key: 'published', label: t.publications.filterPublished },
    { key: 'under-review', label: t.publications.filterReview },
    { key: 'poster', label: t.publications.filterPoster },
  ];

  return (
    <>
      <PageMeta
        title="Publications & Conference Presentations"
        description="Published research, manuscript under review, and conference poster presentation by Md Mobashir Reza in nanomaterials and inorganic materials."
      />

      <section className="page-banner">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <SectionHeader
            as="h1"
            kicker={t.publications.kicker}
            title={t.publications.title}
            subtitle={t.publications.subtitle}
          />
        </div>
      </section>

      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        {/* Interactive filter bar */}
        <div className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#EEF2F6] border border-[#DCE3EB] rounded-lg">
          {tabs.map((tab) => {
            const active = filter === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setFilter(tab.key)}
                className={`px-3.5 py-1.5 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap ${
                  active ? 'bg-white text-[#0B1F3A] shadow-xs' : 'text-[#475569] hover:text-[#0B1F3A]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="mt-8 space-y-6">
          {filtered.map((pub) => {
            const statusTone =
              pub.type === 'published'
                ? 'text-[#0D6E6E]'
                : pub.type === 'under-review'
                  ? 'text-[#8A6520]'
                  : 'text-[#1E406E]';

            return (
              <article key={pub.id} className="bg-white border border-[#DCE3EB] rounded-lg p-6 sm:p-8">
                <p className="text-xs font-medium text-[#64748B]">
                  <span className={statusTone}>{isBn ? pub.statusLabelBn : pub.statusLabel}</span>
                  <span className="mx-2" aria-hidden="true">·</span>
                  <span className="italic">{pub.venue}</span>
                  <span className="mx-2" aria-hidden="true">·</span>
                  <span className="tabular-nums font-mono">{pub.year}</span>
                </p>

                <h2 className="mt-2.5 text-lg sm:text-xl font-bold text-[#0B1F3A] leading-snug">
                  {pub.title}
                </h2>
                <p className="mt-2 text-sm text-[#334155]">
                  <span className="font-medium text-[#0B1F3A]">{pub.authors}</span>
                  <span className="text-xs text-[#64748B] block mt-1">{pub.authorNote}</span>
                </p>

                <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-[#334155]">
                  {isBn ? pub.summaryBn : pub.summary}
                </p>

                <p className="mt-3 text-xs text-[#64748B]">
                  {pub.focusAreas.join(' · ')}
                </p>

                <div className="mt-5 pt-4 border-t border-[#EEF2F6] flex flex-wrap items-center justify-between gap-4">
                  <p className="text-xs text-[#64748B] max-w-2xl leading-relaxed">
                    {pub.verificationNote}
                  </p>
                  <div className="flex items-center gap-3 shrink-0">
                    <button
                      type="button"
                      onClick={() => handleCopyCitation(pub)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#0B1F3A] bg-[#F6F8FA] hover:bg-[#EEF2F6] border border-[#DCE3EB] rounded-md transition-colors whitespace-nowrap"
                    >
                      {copiedId === pub.id ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#0D6E6E]" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          Copy Citation
                        </>
                      )}
                    </button>

                    {pub.type === 'poster' && (
                      <>
                        <input
                          ref={posterInputRef}
                          type="file"
                          accept="image/*,.pdf"
                          onChange={handlePosterAttach}
                          className="hidden"
                          aria-label="Attach poster file"
                        />
                        {posterDoc ? (
                          <a
                            href={posterDoc.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white bg-[#0B1F3A] hover:bg-[#132D52] rounded-md transition-colors whitespace-nowrap"
                          >
                            <Download className="w-3.5 h-3.5" />
                            Open Poster
                          </a>
                        ) : (
                          <button
                            type="button"
                            onClick={() => posterInputRef.current?.click()}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#0D6E6E] border border-[#0D6E6E]/40 hover:bg-[#E6F4F4] rounded-md transition-colors whitespace-nowrap"
                          >
                            <Upload className="w-3.5 h-3.5" />
                            Attach Poster File
                          </button>
                        )}
                      </>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </>
  );
}
