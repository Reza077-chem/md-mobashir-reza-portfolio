import { useRef, useState } from 'react';
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  FileText,
  FlaskConical,
  GraduationCap,
  Plus,
  Presentation,
  Trash2,
  Upload,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { usePortfolioManager } from '../context/PortfolioManagerContext';
import { useToast } from '../components/Toast';
import { UI_COPY } from '../data/translations';
import { PROFILE, type PresentationItem, type PublicationItem, type PublicationStatus } from '../data/portfolioData';
import { PageMeta } from '../components/PageMeta';
import { SectionHeader } from '../components/SectionHeader';
import { InlineDateEditor } from '../components/InlineDateEditor';
import { Modal } from '../components/Modal';

type FilterType = 'all' | 'Published' | 'Under Review' | 'In Preparation' | 'presentations';

export function PublicationsPage() {
  const { language, isBn } = useLanguage();
  const {
    isEditMode,
    publications,
    addPublication,
    removePublication,
    presentations,
    addPresentation,
    removePresentation,
    files,
    attachFile,
  } = usePortfolioManager();
  const { showToast } = useToast();
  const t = UI_COPY[language];

  const [filter, setFilter] = useState<FilterType>('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [pubModalOpen, setPubModalOpen] = useState(false);
  const [presModalOpen, setPresModalOpen] = useState(false);

  const rowFileInputsRef = useRef<Record<string, HTMLInputElement | null>>({});

  // Add Publication Form State
  const [pubTitle, setPubTitle] = useState('');
  const [pubAuthors, setPubAuthors] = useState('Md Mobashir Reza, et al.');
  const [pubVenue, setPubVenue] = useState('');
  const [pubStatus, setPubStatus] = useState<PublicationStatus>('Published');
  const [pubDate, setPubDate] = useState('2026');
  const [pubDoi, setPubDoi] = useState('');
  const [pubAbstract, setPubAbstract] = useState('');
  const [pubKeywords, setPubKeywords] = useState('');
  const [pubFile, setPubFile] = useState<File | null>(null);

  // Add Presentation Form State
  const [presTitle, setPresTitle] = useState('');
  const [presConf, setPresConf] = useState('');
  const [presLocation, setPresLocation] = useState('');
  const [presDate, setPresDate] = useState('');
  const [presFormat, setPresFormat] = useState<'Poster Presentation' | 'Oral Presentation'>('Poster Presentation');
  const [presSummary, setPresSummary] = useState('');
  const [presKeywords, setPresKeywords] = useState('');
  const [presFile, setPresFile] = useState<File | null>(null);

  const filteredPubs =
    filter === 'all'
      ? publications
      : filter === 'presentations'
        ? []
        : publications.filter((p) => p.status === filter);

  const showPresentations = filter === 'all' || filter === 'presentations';

  const handleCopyCitation = async (pub: PublicationItem) => {
    const doiPart = pub.doiUrl ? ` ${pub.doiUrl}` : '';
    const text = `${pub.authors} (${pub.date}). ${pub.title}. ${pub.venue}. [${pub.status}]${doiPart}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(pub.id);
      showToast('Copied!', 'success');
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      showToast('Could not access clipboard.', 'error');
    }
  };

  const resetPubForm = () => {
    setPubTitle('');
    setPubAuthors('Md Mobashir Reza, et al.');
    setPubVenue('');
    setPubStatus('Published');
    setPubDate('2026');
    setPubDoi('');
    setPubAbstract('');
    setPubKeywords('');
    setPubFile(null);
  };

  const handleAddPublication = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!pubTitle.trim() || !pubVenue.trim()) {
      showToast('Please enter both Title and Journal/Publisher.', 'error');
      return;
    }
    const newItem: PublicationItem = {
      id: `pub-${Date.now()}`,
      status: pubStatus,
      title: pubTitle.trim(),
      authors: pubAuthors.trim() || 'Md Mobashir Reza',
      venue: pubVenue.trim(),
      date: pubDate.trim() || '2026',
      abstract: pubAbstract.trim(),
      keywords: pubKeywords
        .split(',')
        .map((k) => k.trim())
        .filter(Boolean),
      doiUrl: pubDoi.trim() || undefined,
    };
    await addPublication(newItem, pubFile);
    resetPubForm();
    setPubModalOpen(false);
  };

  const resetPresForm = () => {
    setPresTitle('');
    setPresConf('');
    setPresLocation('');
    setPresDate('');
    setPresFormat('Poster Presentation');
    setPresSummary('');
    setPresKeywords('');
    setPresFile(null);
  };

  const handleAddPresentation = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!presTitle.trim() || !presConf.trim()) {
      showToast('Please enter both Title and Conference/Symposium.', 'error');
      return;
    }
    const newItem: PresentationItem = {
      id: `pres-${Date.now()}`,
      title: presTitle.trim(),
      conference: presConf.trim(),
      location: presLocation.trim() || 'International Symposium',
      date: presDate.trim() || '2026',
      format: presFormat,
      summary: presSummary.trim(),
      keywords: presKeywords
        .split(',')
        .map((k) => k.trim())
        .filter(Boolean),
    };
    await addPresentation(newItem, presFile);
    resetPresForm();
    setPresModalOpen(false);
  };

  const handleAttachToExisting = async (fileId: string, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      await attachFile(fileId, file);
    }
    e.target.value = '';
  };

  const statusBadgeClass = (status: PublicationStatus) => {
    if (status === 'Published') {
      return 'bg-[#CCFBF1] text-[#0F766E] border border-[#99F6E4]';
    }
    if (status === 'Under Review') {
      return 'bg-[#FEF3C7] text-[#92400E] border border-[#FDE68A]';
    }
    return 'bg-[#E0F2FE] text-[#0369A1] border border-[#BAE6FD]';
  };

  const tabs: { key: FilterType; label: string }[] = [
    { key: 'all', label: t.publications.filterAll },
    { key: 'Published', label: t.publications.filterPublished },
    { key: 'Under Review', label: t.publications.filterReview },
    { key: 'In Preparation', label: t.publications.filterPrep },
    { key: 'presentations', label: t.publications.filterPoster },
  ];

  return (
    <>
      <PageMeta
        title="Publications & Conference Presentations — Md Mobashir Reza"
        description="Peer-reviewed research, manuscripts under review, and conference presentations by Md Mobashir Reza in nanomaterials and inorganic materials."
      />

      <section className="page-banner">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <SectionHeader
            as="h1"
            kicker={t.publications.kicker}
            title={t.publications.title}
            subtitle={t.publications.subtitle}
          />
        </div>
      </section>

      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        {/* Verified Academic Research Profiles */}
        <div className="mb-10 grid grid-cols-1 md:grid-cols-2 gap-6">
          <a
            href={PROFILE.googleScholar}
            target="_blank"
            rel="noopener noreferrer"
            className="group bg-white border border-[#E2E8F0] hover:border-[#1E3A8A] rounded-xl p-6 shadow-xs hover:shadow-md transition-all flex flex-col justify-between gap-4"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-start gap-3.5">
                <div className="w-11 h-11 rounded-lg bg-[#EFF6FF] text-[#1E3A8A] flex items-center justify-center shrink-0">
                  <GraduationCap className="w-5 h-5" strokeWidth={1.9} />
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#0284C7]">
                    {isBn ? 'যাচাইকৃত প্রোফাইল' : 'Verified Academic Profile'}
                  </p>
                  <h2 className="mt-0.5 text-lg font-bold text-[#0F172A] group-hover:text-[#1E3A8A] transition-colors">
                    Google Scholar
                  </h2>
                  <p className="mt-1 text-xs font-mono text-[#475569]">
                    ID: qNWFqfIAAAAJ · std.iu.ac.bd
                  </p>
                </div>
              </div>
              <ExternalLink className="w-4 h-4 text-[#334155] group-hover:text-[#1E3A8A] shrink-0 mt-1" />
            </div>
            <p className="text-sm text-[#334155] leading-relaxed">
              {isBn
                ? 'ন্যানোম্যাটেরিয়ালস, ফটোক্যাটালিসিস, শক্তি সঞ্চয় ও পরিবেশগত গবেষণায় প্রকাশিত প্রবন্ধ ও সাইটেশন।'
                : 'Indexes peer-reviewed work across Nanomaterials, Photocatalysis, Sustainable Energy Storage, and Environmental Remediation.'}
            </p>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1E3A8A] group-hover:text-[#0D9488]">
              {isBn ? 'গুগল স্কলার প্রোফাইল দেখুন' : 'Open Google Scholar Profile'}
              <ExternalLink className="w-3.5 h-3.5" />
            </span>
          </a>

          <a
            href={PROFILE.researchGate}
            target="_blank"
            rel="noopener noreferrer"
            className="group bg-white border border-[#E2E8F0] hover:border-[#0D9488] rounded-xl p-6 shadow-xs hover:shadow-md transition-all flex flex-col justify-between gap-4"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-start gap-3.5">
                <div className="w-11 h-11 rounded-lg bg-[#F0FDFA] text-[#0D9488] flex items-center justify-center shrink-0">
                  <FlaskConical className="w-5 h-5" strokeWidth={1.9} />
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#0D9488]">
                    {isBn ? 'গবেষণা নেটওয়ার্ক' : 'Research Network & Full Texts'}
                  </p>
                  <h2 className="mt-0.5 text-lg font-bold text-[#0F172A] group-hover:text-[#0F766E] transition-colors">
                    ResearchGate
                  </h2>
                  <p className="mt-1 text-xs font-mono text-[#475569]">
                    researchgate.net/profile/Md-Mobashir-Reza
                  </p>
                </div>
              </div>
              <ExternalLink className="w-4 h-4 text-[#334155] group-hover:text-[#0D9488] shrink-0 mt-1" />
            </div>
            <p className="text-sm text-[#334155] leading-relaxed">
              {isBn
                ? 'প্রকাশিত γ-Al₂O₃ গবেষণাপত্র ও হেক্সাগোনাল CuS পোস্টারের পূর্ণাঙ্গ কপি এবং গবেষণা তথ্য।'
                : 'Hosts full-text access to the nanocrystalline γ-Al₂O₃ journal article and hexagonal CuS conference poster alongside research updates.'}
            </p>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F766E] group-hover:text-[#1E3A8A]">
              {isBn ? 'রিসার্চগেট প্রোফাইল দেখুন' : 'Open ResearchGate Profile'}
              <ExternalLink className="w-3.5 h-3.5" />
            </span>
          </a>
        </div>

        {/* Filter bar + Edit Mode Add buttons */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="inline-flex flex-wrap items-center gap-1.5 p-1.5 bg-[#F1F5F9] border border-[#E2E8F0] rounded-lg">
            {tabs.map((tab) => {
              const active = filter === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setFilter(tab.key)}
                  className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-md transition-all whitespace-nowrap ${
                    active
                      ? 'bg-[#0F172A] text-white shadow-sm'
                      : 'text-[#334155] hover:text-[#0F172A] hover:bg-white/70'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {isEditMode && (
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => setPubModalOpen(true)}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-white bg-[#0D9488] hover:bg-[#0F766E] rounded-lg transition-colors whitespace-nowrap"
              >
                <Plus className="w-4 h-4" />
                Add New Publication
              </button>
              <button
                type="button"
                onClick={() => setPresModalOpen(true)}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-white bg-[#1E3A8A] hover:bg-[#0F172A] rounded-lg transition-colors whitespace-nowrap"
              >
                <Plus className="w-4 h-4" />
                Add New Presentation
              </button>
            </div>
          )}
        </div>

        {/* Publications List */}
        {filter !== 'presentations' && (
          <div className="mt-10 space-y-6">
            {filteredPubs.length === 0 ? (
              <div className="bg-white border border-[#E2E8F0] rounded-xl p-10 text-center text-[#475569]">
                {isBn
                  ? 'এই বিভাগে এখনো কোনো প্রকাশনা যুক্ত করা হয়নি।'
                  : 'No publications listed in this category yet.'}
              </div>
            ) : (
              filteredPubs.map((pub) => {
                const fileKey = pub.fileId ?? `pub-file-${pub.id}`;
                const attachedFile = files[fileKey];
                return (
                  <article
                    key={pub.id}
                    className="bg-white border border-[#E2E8F0] rounded-xl p-6 sm:p-8 shadow-xs hover:shadow-md transition-all"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span
                          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${statusBadgeClass(pub.status)}`}
                        >
                          {pub.status}
                        </span>
                        <span className="text-sm font-medium italic text-[#334155]">
                          {pub.venue}
                        </span>
                        <span className="text-[#CBD5E1]" aria-hidden="true">
                          ·
                        </span>
                        <InlineDateEditor
                          dateKey={`pub-${pub.id}`}
                          defaultValue={pub.date}
                          label="publication date"
                          className="text-sm font-mono font-medium text-[#475569]"
                        />
                      </div>

                      {isEditMode && (
                        <button
                          type="button"
                          onClick={() => removePublication(pub.id)}
                          aria-label={`Delete ${pub.title}`}
                          className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-red-700 hover:bg-red-50 border border-red-200 rounded-md transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          Delete
                        </button>
                      )}
                    </div>

                    <h2 className="mt-4 text-lg sm:text-[21px] font-semibold text-[#0F172A] leading-snug">
                      {pub.title}
                    </h2>
                    <p className="mt-2 text-[15px] font-medium text-[#1E293B]">{pub.authors}</p>

                    {pub.id === 'pub-cu2o-review' ? (
                      <div className="mt-4 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                        <div className="md:col-span-8 space-y-4">
                          {pub.abstract && (
                            <p className="text-base leading-[1.65] text-[#334155]">
                              {isBn && pub.abstractBn ? pub.abstractBn : pub.abstract}
                            </p>
                          )}
                          {pub.keywords.length > 0 && (
                            <div className="flex flex-wrap gap-2">
                              {pub.keywords.map((kw) => (
                                <span
                                  key={kw}
                                  className="px-2.5 py-1 text-xs font-medium bg-[#F0FDFA] text-[#0F766E] border border-[#CCFBF1] rounded-md"
                                >
                                  {kw}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                        <figure className="md:col-span-4">
                          <img
                            src="/images/cu2o-nanoparticles.png"
                            alt="Copper(I) Oxide (Cu₂O) reddish-brown nanopowder and cubic FCC lattice visual"
                            referrerPolicy="no-referrer"
                            className="w-full aspect-square object-cover rounded-xl border border-slate-200 shadow-sm"
                          />
                          <figcaption className="mt-2 text-xs text-[#475569] leading-snug">
                            PVA-capped cubic (FCC) Cu₂O nanoparticles and unit cell structure.
                          </figcaption>
                        </figure>
                      </div>
                    ) : (
                      <>
                        {pub.abstract && (
                          <p className="mt-4 text-base leading-[1.65] text-[#334155]">
                            {isBn && pub.abstractBn ? pub.abstractBn : pub.abstract}
                          </p>
                        )}

                        {pub.keywords.length > 0 && (
                          <div className="mt-5 flex flex-wrap gap-2">
                            {pub.keywords.map((kw) => (
                              <span
                                key={kw}
                                className="px-2.5 py-1 text-xs font-medium bg-[#F0FDFA] text-[#0F766E] border border-[#CCFBF1] rounded-md"
                              >
                                {kw}
                              </span>
                            ))}
                          </div>
                        )}
                      </>
                    )}

                    <div className="mt-6 pt-5 border-t border-[#E2E8F0] flex flex-wrap items-center justify-between gap-3">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <button
                          type="button"
                          onClick={() => handleCopyCitation(pub)}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-semibold text-[#0F172A] bg-[#F8FAFC] hover:bg-[#E2E8F0] border border-[#CBD5E1] rounded-lg transition-colors whitespace-nowrap"
                        >
                          {copiedId === pub.id ? (
                            <>
                              <Check className="w-4 h-4 text-[#0D9488]" />
                              Copied!
                            </>
                          ) : (
                            <>
                              <Copy className="w-4 h-4 text-[#475569]" />
                              Copy Citation
                            </>
                          )}
                        </button>

                        {pub.doiUrl && (
                          <a
                            href={pub.doiUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-semibold text-[#0284C7] bg-[#E0F2FE]/60 hover:bg-[#E0F2FE] border border-[#BAE6FD] rounded-lg transition-colors whitespace-nowrap"
                          >
                            <ExternalLink className="w-4 h-4" />
                            DOI / Article Link
                          </a>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center gap-2.5">
                        {attachedFile && (
                          <a
                            href={attachedFile.dataUrl}
                            download={attachedFile.name}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-semibold text-white bg-[#1E3A8A] hover:bg-[#0F172A] rounded-lg transition-colors whitespace-nowrap"
                          >
                            <Download className="w-4 h-4" />
                            Preview / Download PDF
                          </a>
                        )}

                        {isEditMode && (
                          <>
                            <input
                              ref={(el) => {
                                rowFileInputsRef.current[fileKey] = el;
                              }}
                              type="file"
                              accept=".pdf,image/*"
                              onChange={(e) => handleAttachToExisting(fileKey, e)}
                              className="hidden"
                              aria-label={`Upload PDF for ${pub.title}`}
                            />
                            <button
                              type="button"
                              onClick={() => rowFileInputsRef.current[fileKey]?.click()}
                              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-semibold text-[#0F766E] bg-[#F0FDFA] hover:bg-[#CCFBF1] border border-[#99F6E4] rounded-lg transition-colors whitespace-nowrap"
                            >
                              <Upload className="w-4 h-4" />
                              {attachedFile ? 'Replace PDF' : 'Upload PDF'}
                            </button>
                          </>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })
            )}
          </div>
        )}

        {/* Conference Presentations Section */}
        {showPresentations && (
          <div className="mt-16 pt-12 border-t border-[#E2E8F0]">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <SectionHeader
                kicker={isBn ? 'সম্মেলন ও সিম্পোজিয়াম' : 'Conferences & Symposia'}
                title={isBn ? 'সম্মেলন উপস্থাপনা ও পোস্টার' : 'Conference Presentations'}
              />
              {isEditMode && (
                <button
                  type="button"
                  onClick={() => setPresModalOpen(true)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-white bg-[#1E3A8A] hover:bg-[#0F172A] rounded-lg transition-colors whitespace-nowrap self-start sm:self-auto"
                >
                  <Plus className="w-4 h-4" />
                  Add New Presentation
                </button>
              )}
            </div>

            <div className="mt-8 space-y-6">
              {presentations.length === 0 ? (
                <div className="bg-white border border-[#E2E8F0] rounded-xl p-10 text-center text-[#475569]">
                  {isBn ? 'কোনো উপস্থাপনা এখনো যুক্ত করা হয়নি।' : 'No presentations added yet.'}
                </div>
              ) : (
                presentations.map((pres) => {
                  const fileKey = pres.fileId ?? `pres-file-${pres.id}`;
                  const attachedFile = files[fileKey];
                  return (
                    <article
                      key={pres.id}
                      className="bg-white border border-[#E2E8F0] rounded-xl p-6 sm:p-8 shadow-xs hover:shadow-md transition-all"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#E0F2FE] text-[#0369A1] border border-[#BAE6FD]">
                            <Presentation className="w-3.5 h-3.5" />
                            {pres.format}
                          </span>
                          <InlineDateEditor
                            dateKey={`pres-${pres.id}`}
                            defaultValue={pres.date}
                            label="presentation date"
                            className="text-sm font-mono font-medium text-[#475569]"
                          />
                        </div>
                        {isEditMode && (
                          <button
                            type="button"
                            onClick={() => removePresentation(pres.id)}
                            aria-label={`Delete ${pres.title}`}
                            className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-red-700 hover:bg-red-50 border border-red-200 rounded-md transition-colors"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            Delete
                          </button>
                        )}
                      </div>

                      <h3 className="mt-4 text-lg sm:text-[21px] font-semibold text-[#0F172A] leading-snug">
                        {pres.title}
                      </h3>
                      <p className="mt-1.5 text-[15px] font-medium text-[#1E3A8A]">
                        {pres.conference}
                        <span className="mx-2 text-[#475569]">·</span>
                        <span className="text-[#475569] font-normal">{pres.location}</span>
                      </p>

                      {pres.summary && (
                        <p className="mt-3.5 text-base leading-[1.65] text-[#334155]">
                          {isBn && pres.summaryBn ? pres.summaryBn : pres.summary}
                        </p>
                      )}

                      {pres.keywords.length > 0 && (
                        <div className="mt-4 flex flex-wrap gap-2">
                          {pres.keywords.map((kw) => (
                            <span
                              key={kw}
                              className="px-2.5 py-1 text-xs font-medium bg-[#F1F5F9] text-[#334155] border border-[#E2E8F0] rounded-md"
                            >
                              {kw}
                            </span>
                          ))}
                        </div>
                      )}

                      {(attachedFile || isEditMode) && (
                        <div className="mt-5 pt-4 border-t border-[#E2E8F0] flex flex-wrap items-center gap-2.5">
                          {attachedFile && (
                            <a
                              href={attachedFile.dataUrl}
                              download={attachedFile.name}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-semibold text-white bg-[#0F172A] hover:bg-[#1E3A8A] rounded-lg transition-colors whitespace-nowrap"
                            >
                              <FileText className="w-4 h-4" />
                              Preview / Download Poster
                            </a>
                          )}

                          {isEditMode && (
                            <>
                              <input
                                ref={(el) => {
                                  rowFileInputsRef.current[fileKey] = el;
                                }}
                                type="file"
                                accept="image/*,.pdf"
                                onChange={(e) => handleAttachToExisting(fileKey, e)}
                                className="hidden"
                                aria-label={`Upload poster for ${pres.title}`}
                              />
                              <button
                                type="button"
                                onClick={() => rowFileInputsRef.current[fileKey]?.click()}
                                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-semibold text-[#0F766E] bg-[#F0FDFA] hover:bg-[#CCFBF1] border border-[#99F6E4] rounded-lg transition-colors whitespace-nowrap"
                              >
                                <Upload className="w-4 h-4" />
                                {attachedFile ? 'Replace Poster File' : 'Upload Poster / Slides'}
                              </button>
                            </>
                          )}
                        </div>
                      )}
                    </article>
                  );
                })
              )}
            </div>
          </div>
        )}
      </section>

      {/* Add Publication Modal */}
      <Modal
        open={pubModalOpen}
        onClose={() => setPubModalOpen(false)}
        title="Add New Publication"
        subtitle="Added publications are saved locally in your browser via Portfolio Manager."
      >
        <form onSubmit={handleAddPublication} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-[#1E293B] mb-1">Title *</label>
            <input
              type="text"
              required
              value={pubTitle}
              onChange={(e) => setPubTitle(e.target.value)}
              placeholder="Full manuscript or article title"
              className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-lg text-[#0F172A]"
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#1E293B] mb-1">Authors *</label>
              <input
                type="text"
                required
                value={pubAuthors}
                onChange={(e) => setPubAuthors(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-lg text-[#0F172A]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#1E293B] mb-1">
                Journal / Publisher *
              </label>
              <input
                type="text"
                required
                value={pubVenue}
                onChange={(e) => setPubVenue(e.target.value)}
                placeholder="e.g., Journal of Power Sources"
                className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-lg text-[#0F172A]"
              />
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#1E293B] mb-1">Status</label>
              <select
                value={pubStatus}
                onChange={(e) => setPubStatus(e.target.value as PublicationStatus)}
                className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-lg text-[#0F172A] bg-white"
              >
                <option value="Published">Published</option>
                <option value="Under Review">Under Review</option>
                <option value="In Preparation">In Preparation</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#1E293B] mb-1">
                Publication Date / Year
              </label>
              <input
                type="text"
                value={pubDate}
                onChange={(e) => setPubDate(e.target.value)}
                placeholder="e.g., May 2026"
                className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-lg text-[#0F172A]"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#1E293B] mb-1">
              DOI / Article URL (optional)
            </label>
            <input
              type="url"
              value={pubDoi}
              onChange={(e) => setPubDoi(e.target.value)}
              placeholder="https://doi.org/..."
              className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-lg text-[#0F172A]"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#1E293B] mb-1">Abstract / Summary</label>
            <textarea
              rows={3}
              value={pubAbstract}
              onChange={(e) => setPubAbstract(e.target.value)}
              placeholder="Concise summary of the research findings"
              className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-lg text-[#0F172A]"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#1E293B] mb-1">
              Keywords (comma-separated)
            </label>
            <input
              type="text"
              value={pubKeywords}
              onChange={(e) => setPubKeywords(e.target.value)}
              placeholder="e.g., Li-ion Battery, HER Catalyst, TiO₂"
              className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-lg text-[#0F172A]"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#1E293B] mb-1">
              Attach Paper PDF (optional)
            </label>
            <input
              type="file"
              accept=".pdf"
              onChange={(e) => setPubFile(e.target.files?.[0] ?? null)}
              className="w-full text-xs text-[#334155] file:mr-3 file:py-2 file:px-3 file:rounded-md file:border-0 file:bg-[#F0FDFA] file:text-[#0F766E] file:font-semibold"
            />
          </div>
          <div className="pt-3 flex items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={() => setPubModalOpen(false)}
              className="px-4 py-2 text-sm font-medium text-[#475569] hover:text-[#0F172A] border border-[#CBD5E1] rounded-lg"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 text-sm font-semibold text-white bg-[#0D9488] hover:bg-[#0F766E] rounded-lg"
            >
              Save Publication
            </button>
          </div>
        </form>
      </Modal>

      {/* Add Presentation Modal */}
      <Modal
        open={presModalOpen}
        onClose={() => setPresModalOpen(false)}
        title="Add New Presentation"
        subtitle="Add an oral or poster presentation with optional poster image or PDF."
      >
        <form onSubmit={handleAddPresentation} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-[#1E293B] mb-1">Title *</label>
            <input
              type="text"
              required
              value={presTitle}
              onChange={(e) => setPresTitle(e.target.value)}
              placeholder="Presentation title"
              className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-lg text-[#0F172A]"
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#1E293B] mb-1">
                Conference / Symposium *
              </label>
              <input
                type="text"
                required
                value={presConf}
                onChange={(e) => setPresConf(e.target.value)}
                placeholder="e.g., International Materials Symposium"
                className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-lg text-[#0F172A]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#1E293B] mb-1">Location</label>
              <input
                type="text"
                value={presLocation}
                onChange={(e) => setPresLocation(e.target.value)}
                placeholder="City, Country"
                className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-lg text-[#0F172A]"
              />
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#1E293B] mb-1">Date</label>
              <input
                type="text"
                value={presDate}
                onChange={(e) => setPresDate(e.target.value)}
                placeholder="e.g., March 2026"
                className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-lg text-[#0F172A]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#1E293B] mb-1">Format</label>
              <select
                value={presFormat}
                onChange={(e) =>
                  setPresFormat(e.target.value as 'Poster Presentation' | 'Oral Presentation')
                }
                className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-lg text-[#0F172A] bg-white"
              >
                <option value="Poster Presentation">Poster Presentation</option>
                <option value="Oral Presentation">Oral Presentation</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#1E293B] mb-1">Summary</label>
            <textarea
              rows={3}
              value={presSummary}
              onChange={(e) => setPresSummary(e.target.value)}
              placeholder="Brief overview of the presentation"
              className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-lg text-[#0F172A]"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#1E293B] mb-1">
              Keywords (comma-separated)
            </label>
            <input
              type="text"
              value={presKeywords}
              onChange={(e) => setPresKeywords(e.target.value)}
              placeholder="e.g., CuS, Green Synthesis, Photocatalysis"
              className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-lg text-[#0F172A]"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#1E293B] mb-1">
              Attach Poster Image / PDF (optional)
            </label>
            <input
              type="file"
              accept="image/*,.pdf"
              onChange={(e) => setPresFile(e.target.files?.[0] ?? null)}
              className="w-full text-xs text-[#334155] file:mr-3 file:py-2 file:px-3 file:rounded-md file:border-0 file:bg-[#EFF6FF] file:text-[#1E3A8A] file:font-semibold"
            />
          </div>
          <div className="pt-3 flex items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={() => setPresModalOpen(false)}
              className="px-4 py-2 text-sm font-medium text-[#475569] hover:text-[#0F172A] border border-[#CBD5E1] rounded-lg"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 text-sm font-semibold text-white bg-[#1E3A8A] hover:bg-[#0F172A] rounded-lg"
            >
              Save Presentation
            </button>
          </div>
        </form>
      </Modal>
    </>
  );
}
