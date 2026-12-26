import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Award,
  Download,
  ExternalLink,
  Eye,
  FileText,
  Lock,
  Mail,
  Plus,
  ShieldCheck,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { usePortfolioManager } from '../context/PortfolioManagerContext';
import { useToast } from '../components/Toast';
import {
  DOCUMENTS_LIST,
  PROFILE,
  type CertificateCategory,
  type CertificateItem,
  type CredentialItem,
} from '../data/portfolioData';
import { PageMeta } from '../components/PageMeta';
import { SectionHeader } from '../components/SectionHeader';
import { InlineDateEditor } from '../components/InlineDateEditor';
import { Modal } from '../components/Modal';

const CERT_CATEGORIES: Array<'All' | CertificateCategory> = [
  'All',
  'Registration',
  'Training',
  'Presentation',
  'Workshop',
  'Award',
];

const CERT_BADGE_STYLES: Record<CertificateCategory, string> = {
  Registration: 'bg-[#EFF6FF] text-[#1E3A8A] border-[#BFDBFE]',
  Training: 'bg-[#F0FDFA] text-[#0F766E] border-[#99F6E4]',
  Presentation: 'bg-[#E0F2FE] text-[#0369A1] border-[#BAE6FD]',
  Workshop: 'bg-[#FEF3C7] text-[#92400E] border-[#FDE68A]',
  Award: 'bg-[#F1F5F9] text-[#0F172A] border-[#CBD5E1]',
};

export function CredentialsPage() {
  const { isBn, pickText } = useLanguage();
  const {
    isEditMode,
    openPinModal,
    trainings,
    addTraining,
    removeTraining,
    awards,
    addAward,
    removeAward,
    certificates,
    addCertificate,
    removeCertificate,
    files,
    attachFile,
    removeFile,
  } = usePortfolioManager();
  const { showToast } = useToast();

  const fileInputsRef = useRef<Record<string, HTMLInputElement | null>>({});

  const [credModalType, setCredModalType] = useState<'training' | 'award' | null>(null);
  const [title, setTitle] = useState('');
  const [institution, setInstitution] = useState('');
  const [date, setDate] = useState('');
  const [credentialId, setCredentialId] = useState('');
  const [description, setDescription] = useState('');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  // Certificates Gallery & Upload state
  const [certFilter, setCertFilter] = useState<'All' | CertificateCategory>('All');
  const [previewCert, setPreviewCert] = useState<CertificateItem | null>(null);
  const [certModalOpen, setCertModalOpen] = useState(false);
  const [certTitle, setCertTitle] = useState('');
  const [certIssuer, setCertIssuer] = useState('');
  const [certDate, setCertDate] = useState('');
  const [certCategory, setCertCategory] = useState<CertificateCategory>('Training');
  const [certNo, setCertNo] = useState('');
  const [certNote, setCertNote] = useState('');
  const [certFile, setCertFile] = useState<File | null>(null);

  const filteredCertificates =
    certFilter === 'All'
      ? certificates
      : certificates.filter((c) => c.category === certFilter);

  const openCertUpload = () => {
    if (!isEditMode) {
      openPinModal();
      return;
    }
    setCertTitle('');
    setCertIssuer('');
    setCertDate('');
    setCertCategory('Training');
    setCertNo('');
    setCertNote('');
    setCertFile(null);
    setCertModalOpen(true);
  };

  const handleSaveCertificate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!certTitle.trim() || !certIssuer.trim()) {
      showToast('Please enter both Certificate Title and Issuing Organization.', 'error');
      return;
    }
    if (!certFile) {
      showToast('Please attach a certificate image or PDF file.', 'error');
      return;
    }
    const newCert: CertificateItem = {
      id: `cert-${Date.now()}`,
      title: certTitle.trim(),
      issuer: certIssuer.trim(),
      date: certDate.trim() || '2026',
      category: certCategory,
      credentialNo: certNo.trim() || undefined,
      note: certNote.trim() || undefined,
    };
    await addCertificate(newCert, certFile);
    setCertModalOpen(false);
    setCertFilter('All');
  };

  const openModal = (type: 'training' | 'award') => {
    setTitle('');
    setInstitution('');
    setDate('');
    setCredentialId('');
    setDescription('');
    setSelectedFile(null);
    setCredModalType(type);
  };

  const handleSaveCredential = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !institution.trim()) {
      showToast('Please enter both Title and Issuing Institution.', 'error');
      return;
    }
    const item: CredentialItem = {
      id: `${credModalType}-${Date.now()}`,
      title: title.trim(),
      institution: institution.trim(),
      date: date.trim() || '2026',
      credentialId: credentialId.trim() || undefined,
      description: description.trim(),
    };
    if (credModalType === 'training') {
      await addTraining(item, selectedFile);
    } else if (credModalType === 'award') {
      await addAward(item, selectedFile);
    }
    setCredModalType(null);
  };

  const handleFileChange = async (fileId: string, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      await attachFile(fileId, file);
    }
    e.target.value = '';
  };

  return (
    <>
      <PageMeta
        title="Credentials, Awards & Academic CV — Md Mobashir Reza"
        description="Nepal Engineering Council registration (99473), professional training, academic awards, and downloadable documents for Md Mobashir Reza."
      />

      <section className="page-banner">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <SectionHeader
            as="h1"
            kicker={pickText(
              'Professional Registration, Training & Documents',
              'পেশাগত নিবন্ধন ও স্বীকৃতি',
              'व्यावसायिक दर्ता, तालिम र कागजातहरू',
            )}
            title={pickText(
              'Credentials, Awards & Downloads',
              'সনদ, পুরস্কার ও একাডেমিক সিভি',
              'प्रमाणपत्र, पुरस्कार र डाउनलोडहरू',
            )}
            subtitle={pickText(
              'Licensed engineering registration, laboratory and pedagogical training, academic honours, and downloadable application documents.',
              'নেপাল ইঞ্জিনিয়ারিং কাউন্সিল নিবন্ধন, প্রশিক্ষণ সনদ, একাডেমিক সম্মাননা ও গুরুত্বপূর্ণ নথিপত্র।',
              'नेपाल इन्जिनियरिङ परिषद् दर्ता, प्रयोगशाला तथा शिक्षण तालिम, शैक्षिक सम्मान र डाउनलोड योग्य कागजातहरू।',
            )}
          />
        </div>
      </section>

      {/* Nepal Engineering Council */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-14 lg:pt-16">
        <div className="relative overflow-hidden bg-gradient-to-br from-[#0F172A] via-[#1E3A8A] to-[#0D9488] text-white rounded-2xl p-7 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-md">
          <div
            aria-hidden="true"
            className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#5EEAD4] via-[#38BDF8] to-[#93C5FD]"
          />
          <div className="space-y-2.5">
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#99F6E4]">
              <ShieldCheck className="w-4 h-4" strokeWidth={2} />
              {PROFILE.necOrg}
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">{PROFILE.necTitle}</h2>
            <p className="text-sm sm:text-[15px] text-slate-200 leading-relaxed max-w-2xl">
              Licensed Chemical Engineer registered with the Nepal Engineering Council (Reg. No. 99473).
            </p>
            <div className="pt-1 flex items-center gap-2 text-xs text-slate-200">
              <span>Registration Date:</span>
              <InlineDateEditor
                dateKey="nec-registration-date"
                defaultValue="6 July 2026"
                label="NEC registration date"
                className="font-mono font-semibold text-white"
              />
            </div>
          </div>
          <div className="md:text-right shrink-0">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#BAE6FD]">
              Registration Number
            </p>
            <p className="font-mono text-4xl sm:text-5xl font-bold tabular-nums mt-1 text-white">
              {PROFILE.necNumber}
            </p>
          </div>
        </div>
      </section>

      {/* Verified Certificates Gallery & Upload */}
      <section
        id="certificates"
        className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-16 lg:pt-20 scroll-mt-24"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <SectionHeader
            kicker={pickText(
              'Verified Certificates Archive',
              'মূল সনদ সংরক্ষণাগার',
              'प्रमाणित प्रमाणपत्र संग्रहालय',
            )}
            title={pickText(
              'Official Certificates & Scans',
              'সনদপত্র ও আনুষ্ঠানিক কপি',
              'आधिकारिक प्रमाणपत्र र स्क्यानहरू',
            )}
            subtitle={pickText(
              'Click any certificate to inspect it at full resolution or download a copy. Additional certificates can be uploaded directly to this gallery.',
              'পূর্ণ আকারে দেখতে যেকোনো সনদে ক্লিক করুন অথবা নতুন সনদ আপলোড করুন।',
              'पूर्ण आकारमा हेर्न वा डाउनलोड गर्न कुनै पनि प्रमाणपत्रमा क्लिक गर्नुहोस्। थप प्रमाणपत्रहरू सिधै अपलोड गर्न सकिन्छ।',
            )}
          />
          <button
            type="button"
            onClick={openCertUpload}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#0D9488] hover:bg-[#0F766E] rounded-lg shadow-xs transition-colors whitespace-nowrap shrink-0 self-start md:self-auto"
          >
            {isEditMode ? <Upload className="w-4 h-4" /> : <Lock className="w-4 h-4" />}
            {pickText('Upload Certificate', 'নতুন সনদ আপলোড করুন', 'प्रमाणपत्र अपलोड गर्नुहोस्')}
          </button>
        </div>

        {/* Category Filter Tabs */}
        <div
          className="mt-7 flex flex-wrap gap-2"
          role="tablist"
          aria-label="Filter certificates by category"
        >
          {CERT_CATEGORIES.map((cat) => {
            const count =
              cat === 'All'
                ? certificates.length
                : certificates.filter((c) => c.category === cat).length;
            if (cat !== 'All' && count === 0) return null;
            const active = certFilter === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setCertFilter(cat)}
                className={`px-3.5 py-1.5 text-xs sm:text-sm font-semibold rounded-md border transition-colors whitespace-nowrap ${
                  active
                    ? 'bg-[#0F172A] text-white border-[#0F172A]'
                    : 'bg-white text-[#334155] border-[#E2E8F0] hover:border-[#0D9488] hover:text-[#0F766E]'
                }`}
              >
                {cat} <span className={active ? 'text-slate-200' : 'text-[#334155]'}>({count})</span>
              </button>
            );
          })}
        </div>

        {/* Certificates Grid */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCertificates.map((cert) => {
            const stored = cert.fileId ? files[cert.fileId] : undefined;
            const mediaUrl = stored?.dataUrl ?? cert.imageUrl;
            const isPdf =
              stored?.type === 'application/pdf' ||
              mediaUrl?.toLowerCase().endsWith('.pdf') ||
              mediaUrl?.startsWith('data:application/pdf');

            return (
              <article
                key={cert.id}
                className="bg-white border border-[#E2E8F0] rounded-xl overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col"
              >
                <div className="p-3 bg-[#F8FAFC] border-b border-[#E2E8F0]">
                  <button
                    type="button"
                    onClick={() => mediaUrl && setPreviewCert(cert)}
                    className="group relative w-full aspect-[4/3] rounded-lg border border-slate-200 bg-white overflow-hidden flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-[#0D9488]"
                    aria-label={`View ${cert.title} full size`}
                  >
                    {mediaUrl && !isPdf ? (
                      <img
                        src={mediaUrl}
                        alt={`${cert.title} — ${cert.issuer}`}
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        className="w-full h-full object-contain p-1.5 transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="flex flex-col items-center justify-center gap-2 text-[#475569] p-4">
                        <FileText className="w-10 h-10 text-[#0D9488]" strokeWidth={1.6} />
                        <span className="text-xs font-semibold">
                          {isPdf ? 'PDF Certificate' : 'Certificate File'}
                        </span>
                      </div>
                    )}
                    {mediaUrl && (
                      <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#0F172A]/85 text-white text-[11px] font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
                        <Eye className="w-3.5 h-3.5" />
                        View
                      </span>
                    )}
                  </button>
                </div>

                <div className="p-5 flex-1 flex flex-col">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${CERT_BADGE_STYLES[cert.category]}`}
                    >
                      {cert.category}
                    </span>
                    <span className="text-xs font-mono font-semibold text-[#475569]">
                      {cert.date}
                    </span>
                  </div>

                  <h3 className="mt-2.5 text-base font-semibold text-[#0F172A] leading-snug">
                    {cert.title}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[#1E3A8A] leading-snug">
                    {cert.issuer}
                  </p>
                  {cert.credentialNo && (
                    <p className="mt-1.5 text-xs font-mono text-[#475569]">
                      Cert. No.: {cert.credentialNo}
                    </p>
                  )}
                  {cert.note && (
                    <p className="mt-2.5 text-xs sm:text-sm text-[#334155] leading-relaxed flex-1">
                      {cert.note}
                    </p>
                  )}

                  <div className="mt-4 pt-3.5 border-t border-[#F1F5F9] flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      {mediaUrl && (
                        <>
                          <button
                            type="button"
                            onClick={() => setPreviewCert(cert)}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-[#0F172A] hover:bg-[#1E3A8A] rounded-md transition-colors"
                          >
                            <Eye className="w-3.5 h-3.5" />
                            View Full Size
                          </button>
                          <a
                            href={mediaUrl}
                            download={stored?.name ?? `${cert.id}.png`}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-[#0F766E] bg-[#F0FDFA] hover:bg-[#CCFBF1] border border-[#99F6E4] rounded-md transition-colors"
                          >
                            <Download className="w-3.5 h-3.5" />
                            Download
                          </a>
                        </>
                      )}
                    </div>

                    {isEditMode && (
                      <button
                        type="button"
                        onClick={() => removeCertificate(cert.id)}
                        aria-label={`Remove ${cert.title}`}
                        className="inline-flex items-center gap-1 px-2 py-1.5 text-xs font-medium text-red-700 hover:bg-red-50 border border-red-200 rounded-md"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Training & Awards */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-16 lg:pt-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12">
          {/* Trainings Column */}
          <div>
            <div className="flex flex-wrap items-end justify-between gap-3">
              <SectionHeader
                kicker={pickText('Certified Programs', 'প্রশিক্ষণ সনদ', 'प्रमाणित कार्यक्रमहरू')}
                title={pickText(
                  'Training & Professional Development',
                  'প্রশিক্ষণ ও পেশাগত উন্নয়ন',
                  'तालिम तथा व्यावसायिक विकास',
                )}
              />
              {isEditMode && (
                <button
                  type="button"
                  onClick={() => openModal('training')}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-semibold text-white bg-[#0D9488] hover:bg-[#0F766E] rounded-lg transition-colors whitespace-nowrap"
                >
                  <Plus className="w-4 h-4" />
                  Add Training / Certificate
                </button>
              )}
            </div>

            <div className="mt-7 space-y-5">
              {trainings.map((item) => {
                const fileKey = item.fileId ?? `train-file-${item.id}`;
                const attached = files[fileKey];
                return (
                  <article
                    key={item.id}
                    className="bg-white border border-[#E2E8F0] rounded-xl p-6 shadow-xs hover:shadow-md transition-all"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <InlineDateEditor
                        dateKey={`train-${item.id}`}
                        defaultValue={item.date}
                        label={`${item.title} date`}
                        className="text-xs font-mono font-semibold text-[#0D9488]"
                      />
                      {isEditMode && (
                        <button
                          type="button"
                          onClick={() => removeTraining(item.id)}
                          aria-label={`Delete ${item.title}`}
                          className="inline-flex items-center gap-1 px-2 py-1 text-xs font-medium text-red-700 hover:bg-red-50 border border-red-200 rounded-md"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          Delete
                        </button>
                      )}
                    </div>
                    <h3 className="mt-2 text-lg font-semibold text-[#0F172A] leading-snug">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-[#1E3A8A]">{item.institution}</p>
                    {item.credentialId && (
                      <p className="mt-1 text-xs font-mono text-[#475569]">
                        Credential ID: {item.credentialId}
                      </p>
                    )}
                    {item.description && (
                      <p className="mt-3 text-sm sm:text-[15px] text-[#334155] leading-relaxed">
                        {item.description}
                      </p>
                    )}

                    {(attached || isEditMode) && (
                      <div className="mt-4 pt-3 border-t border-[#E2E8F0] flex flex-wrap items-center gap-2">
                        {attached && (
                          <a
                            href={attached.dataUrl}
                            download={attached.name}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-[#0F172A] hover:bg-[#1E3A8A] rounded-md"
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                            Preview / Download Certificate
                          </a>
                        )}
                        {isEditMode && (
                          <>
                            <input
                              ref={(el) => {
                                fileInputsRef.current[fileKey] = el;
                              }}
                              type="file"
                              accept=".pdf,image/*"
                              onChange={(e) => handleFileChange(fileKey, e)}
                              className="hidden"
                              aria-label={`Upload certificate for ${item.title}`}
                            />
                            <button
                              type="button"
                              onClick={() => fileInputsRef.current[fileKey]?.click()}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#0F766E] bg-[#F0FDFA] hover:bg-[#CCFBF1] border border-[#99F6E4] rounded-md"
                            >
                              <Upload className="w-3.5 h-3.5" />
                              {attached ? 'Replace File' : 'Upload Certificate'}
                            </button>
                          </>
                        )}
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          </div>

          {/* Awards Column */}
          <div>
            <div className="flex flex-wrap items-end justify-between gap-3">
              <SectionHeader
                kicker={pickText('Honours & Distinctions', 'সম্মাননা ও বৃত্তি', 'सम्मान तथा छात्रवृत्ति')}
                title={pickText(
                  'Awards, Honours & Scholarships',
                  'পুরস্কার ও সম্মাননা',
                  'पुरस्कार, सम्मान र छात्रवृत्तिहरू',
                )}
              />
              {isEditMode && (
                <button
                  type="button"
                  onClick={() => openModal('award')}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-semibold text-white bg-[#1E3A8A] hover:bg-[#0F172A] rounded-lg transition-colors whitespace-nowrap"
                >
                  <Plus className="w-4 h-4" />
                  Add Award / Scholarship
                </button>
              )}
            </div>

            <div className="mt-7 space-y-5">
              {awards.map((item) => {
                const fileKey = item.fileId ?? `award-file-${item.id}`;
                const attached = files[fileKey];
                return (
                  <article
                    key={item.id}
                    className="bg-white border border-[#E2E8F0] rounded-xl p-6 shadow-xs hover:shadow-md transition-all"
                  >
                    <div className="flex items-start gap-3.5">
                      <div className="w-10 h-10 rounded-lg bg-[#E0F2FE] text-[#0284C7] flex items-center justify-center shrink-0 mt-0.5">
                        <Award className="w-5 h-5" strokeWidth={1.85} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <InlineDateEditor
                            dateKey={`award-${item.id}`}
                            defaultValue={item.date}
                            label={`${item.title} date`}
                            className="text-xs font-mono font-semibold text-[#0284C7]"
                          />
                          {isEditMode && (
                            <button
                              type="button"
                              onClick={() => removeAward(item.id)}
                              aria-label={`Delete ${item.title}`}
                              className="inline-flex items-center gap-1 px-2 py-1 text-xs font-medium text-red-700 hover:bg-red-50 border border-red-200 rounded-md"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                              Delete
                            </button>
                          )}
                        </div>
                        <h3 className="mt-1.5 text-lg font-semibold text-[#0F172A] leading-snug">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-sm font-medium text-[#1E3A8A]">{item.institution}</p>
                        {item.credentialId && (
                          <p className="mt-1 text-xs font-mono text-[#475569]">
                            Reference ID: {item.credentialId}
                          </p>
                        )}
                        {item.description && (
                          <p className="mt-3 text-sm sm:text-[15px] text-[#334155] leading-relaxed">
                            {item.description}
                          </p>
                        )}

                        {(attached || isEditMode) && (
                          <div className="mt-4 pt-3 border-t border-[#E2E8F0] flex flex-wrap items-center gap-2">
                            {attached && (
                              <a
                                href={attached.dataUrl}
                                download={attached.name}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-[#0F172A] hover:bg-[#1E3A8A] rounded-md"
                              >
                                <ExternalLink className="w-3.5 h-3.5" />
                                Preview / Download
                              </a>
                            )}
                            {isEditMode && (
                              <>
                                <input
                                  ref={(el) => {
                                    fileInputsRef.current[fileKey] = el;
                                  }}
                                  type="file"
                                  accept=".pdf,image/*"
                                  onChange={(e) => handleFileChange(fileKey, e)}
                                  className="hidden"
                                  aria-label={`Upload certificate for ${item.title}`}
                                />
                                <button
                                  type="button"
                                  onClick={() => fileInputsRef.current[fileKey]?.click()}
                                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#0F766E] bg-[#F0FDFA] hover:bg-[#CCFBF1] border border-[#99F6E4] rounded-md"
                                >
                                  <Upload className="w-3.5 h-3.5" />
                                  {attached ? 'Replace File' : 'Upload Certificate'}
                                </button>
                              </>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Documents & CV Downloads */}
      <section
        id="documents"
        className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20 scroll-mt-24"
      >
        <SectionHeader
          kicker={pickText('Application Dossier', 'ডাউনলোড হাব', 'डाउनलोड केन्द्र')}
          title={pickText(
            'Documents & CV Downloads',
            'নথিপত্র ও সিভি ডাউনলোড',
            'कागजात र सीभी डाउनलोड',
          )}
          subtitle={pickText(
            'Direct access to attached academic PDFs. Documents not publicly linked can be requested directly through the contact page.',
            'যেকোনো আনুষ্ঠানিক একাডেমিক নথি সরাসরি ডাউনলোড করুন অথবা অনুরোধের মাধ্যমে সংগ্রহ করুন।',
            'संलग्न शैक्षिक पीडीएफहरू सिधै डाउनलोड गर्नुहोस्। सार्वजनिक रूपमा नराखिएका कागजातहरू सम्पर्क पृष्ठबाट अनुरोध गर्न सकिन्छ।',
          )}
        />

        <div className="mt-8 space-y-4">
          {DOCUMENTS_LIST.map((doc) => {
            const attached = files[doc.id];
            return (
              <div
                key={doc.id}
                className="bg-white border border-[#E2E8F0] rounded-xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-xs hover:shadow-md transition-all"
              >
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-[#F0FDFA] text-[#0D9488] flex items-center justify-center shrink-0 mt-0.5">
                    <FileText className="w-5 h-5" strokeWidth={1.85} />
                  </div>
                  <div>
                    <h3 className="text-base sm:text-lg font-semibold text-[#0F172A]">
                      {isBn ? doc.titleBn : doc.title}
                    </h3>
                    <p className="mt-1 text-sm sm:text-[15px] text-[#334155] leading-relaxed">
                      {doc.description}
                    </p>
                    {attached && (
                      <p className="mt-1.5 text-xs font-medium text-[#0F766E]">
                        {attached.name} · {attached.sizeLabel}
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                  {attached ? (
                    <a
                      href={attached.dataUrl}
                      download={attached.name}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-[#1E3A8A] hover:bg-[#0F172A] rounded-lg transition-colors whitespace-nowrap"
                    >
                      <Download className="w-4 h-4" />
                      Preview / Download PDF
                    </a>
                  ) : (
                    <Link
                      to="/contact"
                      className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold text-[#0F172A] bg-[#F8FAFC] hover:bg-[#E2E8F0] border border-[#CBD5E1] rounded-lg transition-colors whitespace-nowrap"
                    >
                      <Mail className="w-4 h-4 text-[#0D9488]" />
                      {pickText('Request Document', 'নথির জন্য অনুরোধ করুন', 'कागजात अनुरोध गर्नुहोस्')}
                    </Link>
                  )}

                  {isEditMode && (
                    <>
                      <input
                        ref={(el) => {
                          fileInputsRef.current[doc.id] = el;
                        }}
                        type="file"
                        accept=".pdf,image/*,.doc,.docx"
                        onChange={(e) => handleFileChange(doc.id, e)}
                        className="hidden"
                        aria-label={`Upload ${doc.title}`}
                      />
                      <button
                        type="button"
                        onClick={() => fileInputsRef.current[doc.id]?.click()}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-semibold text-[#0F766E] bg-[#F0FDFA] hover:bg-[#CCFBF1] border border-[#99F6E4] rounded-lg transition-colors whitespace-nowrap"
                      >
                        <Upload className="w-4 h-4" />
                        {attached ? 'Replace PDF' : 'Upload PDF'}
                      </button>
                      {attached && (
                        <button
                          type="button"
                          onClick={() => removeFile(doc.id)}
                          className="inline-flex items-center gap-1 px-3 py-2 text-xs font-medium text-red-700 hover:bg-red-50 border border-red-200 rounded-lg transition-colors whitespace-nowrap"
                        >
                          <X className="w-3.5 h-3.5" />
                          Remove
                        </button>
                      )}
                    </>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Add Training / Award Modal */}
      <Modal
        open={credModalType !== null}
        onClose={() => setCredModalType(null)}
        title={
          credModalType === 'training' ? 'Add Training / Certificate' : 'Add Award / Scholarship'
        }
        subtitle="Entries and uploaded certificates are saved persistently in your browser via Portfolio Manager."
      >
        <form onSubmit={handleSaveCredential} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-[#1E293B] mb-1">Title *</label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder={
                credModalType === 'training'
                  ? 'e.g., Electrochemical Characterization Workshop'
                  : 'e.g., Graduate Research Fellowship'
              }
              className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-lg text-[#0F172A]"
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#1E293B] mb-1">
                Issuing Institution *
              </label>
              <input
                type="text"
                required
                value={institution}
                onChange={(e) => setInstitution(e.target.value)}
                placeholder="University or organization"
                className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-lg text-[#0F172A]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#1E293B] mb-1">Date</label>
              <input
                type="text"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                placeholder="e.g., June 2026"
                className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-lg text-[#0F172A]"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#1E293B] mb-1">
              Credential / Registration ID (optional)
            </label>
            <input
              type="text"
              value={credentialId}
              onChange={(e) => setCredentialId(e.target.value)}
              placeholder="Certificate or reference number"
              className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-lg text-[#0F172A]"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#1E293B] mb-1">Description</label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Brief overview of what this training or award represents"
              className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-lg text-[#0F172A]"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#1E293B] mb-1">
              Upload Certificate PDF / Image (optional)
            </label>
            <input
              type="file"
              accept=".pdf,image/*"
              onChange={(e) => setSelectedFile(e.target.files?.[0] ?? null)}
              className="w-full text-xs text-[#334155] file:mr-3 file:py-2 file:px-3 file:rounded-md file:border-0 file:bg-[#F0FDFA] file:text-[#0F766E] file:font-semibold"
            />
          </div>
          <div className="pt-3 flex items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={() => setCredModalType(null)}
              className="px-4 py-2 text-sm font-medium text-[#475569] hover:text-[#0F172A] border border-[#CBD5E1] rounded-lg"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 text-sm font-semibold text-white bg-[#0D9488] hover:bg-[#0F766E] rounded-lg"
            >
              Save Entry
            </button>
          </div>
        </form>
      </Modal>
      {/* Full-Size Certificate Preview Modal */}
      {(() => {
        const stored = previewCert?.fileId ? files[previewCert.fileId] : undefined;
        const previewUrl = stored?.dataUrl ?? previewCert?.imageUrl;
        const isPdf =
          stored?.type === 'application/pdf' ||
          previewUrl?.toLowerCase().endsWith('.pdf') ||
          previewUrl?.startsWith('data:application/pdf');

        return (
          <Modal
            open={previewCert !== null}
            onClose={() => setPreviewCert(null)}
            title={previewCert?.title ?? ''}
            subtitle={
              previewCert
                ? `${previewCert.issuer} · ${previewCert.date}${
                    previewCert.credentialNo ? ` · No. ${previewCert.credentialNo}` : ''
                  }`
                : undefined
            }
            maxWidthClass="max-w-4xl"
          >
            {previewCert && previewUrl && (
              <div className="space-y-4">
                <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-2 sm:p-4 flex items-center justify-center">
                  {isPdf ? (
                    <iframe
                      src={previewUrl}
                      title={previewCert.title}
                      className="w-full h-[65vh] rounded-lg border border-slate-200 bg-white"
                    />
                  ) : (
                    <img
                      src={previewUrl}
                      alt={previewCert.title}
                      referrerPolicy="no-referrer"
                      className="max-h-[70vh] w-auto object-contain rounded-lg shadow-xs bg-white"
                    />
                  )}
                </div>
                {previewCert.note && (
                  <p className="text-sm text-[#334155] leading-relaxed">{previewCert.note}</p>
                )}
                <div className="flex flex-wrap items-center justify-end gap-2.5">
                  <a
                    href={previewUrl}
                    download={stored?.name ?? `${previewCert.id}.png`}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-white bg-[#1E3A8A] hover:bg-[#0F172A] rounded-lg"
                  >
                    <Download className="w-4 h-4" />
                    Download Copy
                  </a>
                  <button
                    type="button"
                    onClick={() => setPreviewCert(null)}
                    className="px-4 py-2 text-sm font-medium text-[#475569] hover:text-[#0F172A] border border-[#CBD5E1] rounded-lg"
                  >
                    Close
                  </button>
                </div>
              </div>
            )}
          </Modal>
        );
      })()}

      {/* Upload Certificate Modal */}
      <Modal
        open={certModalOpen}
        onClose={() => setCertModalOpen(false)}
        title="Upload New Certificate"
        subtitle="Attach a scanned image (PNG, JPG, WebP) or PDF. Certificates are saved persistently in your browser via Portfolio Manager."
      >
        <form onSubmit={handleSaveCertificate} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-[#1E293B] mb-1">
              Certificate Title *
            </label>
            <input
              type="text"
              required
              value={certTitle}
              onChange={(e) => setCertTitle(e.target.value)}
              placeholder="e.g., Electrochemical Characterization Workshop"
              className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-lg text-[#0F172A]"
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#1E293B] mb-1">
                Issuing Organization *
              </label>
              <input
                type="text"
                required
                value={certIssuer}
                onChange={(e) => setCertIssuer(e.target.value)}
                placeholder="e.g., BCSIR Laboratories"
                className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-lg text-[#0F172A]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#1E293B] mb-1">Category</label>
              <select
                value={certCategory}
                onChange={(e) => setCertCategory(e.target.value as CertificateCategory)}
                className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-lg text-[#0F172A] bg-white"
              >
                <option value="Registration">Registration</option>
                <option value="Training">Training</option>
                <option value="Presentation">Presentation</option>
                <option value="Workshop">Workshop</option>
                <option value="Award">Award</option>
              </select>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#1E293B] mb-1">Issue Date</label>
              <input
                type="text"
                value={certDate}
                onChange={(e) => setCertDate(e.target.value)}
                placeholder="e.g., 15 March 2026"
                className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-lg text-[#0F172A]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#1E293B] mb-1">
                Certificate / Reg. No. (optional)
              </label>
              <input
                type="text"
                value={certNo}
                onChange={(e) => setCertNo(e.target.value)}
                placeholder="e.g., 25/RPP/PS038"
                className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-lg text-[#0F172A]"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#1E293B] mb-1">
              Short Summary (optional)
            </label>
            <textarea
              rows={2}
              value={certNote}
              onChange={(e) => setCertNote(e.target.value)}
              placeholder="Brief highlight (grade, CPD points, poster title, etc.)"
              className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-lg text-[#0F172A]"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#1E293B] mb-1">
              Certificate File (Image or PDF) *
            </label>
            <input
              type="file"
              required
              accept="image/*,.pdf"
              onChange={(e) => setCertFile(e.target.files?.[0] ?? null)}
              className="w-full text-xs text-[#334155] file:mr-3 file:py-2 file:px-3 file:rounded-md file:border-0 file:bg-[#F0FDFA] file:text-[#0F766E] file:font-semibold"
            />
            {certFile && (
              <p className="mt-1.5 text-xs font-medium text-[#0F766E]">
                Selected: {certFile.name}
              </p>
            )}
          </div>
          <div className="pt-3 flex items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={() => setCertModalOpen(false)}
              className="px-4 py-2 text-sm font-medium text-[#475569] hover:text-[#0F172A] border border-[#CBD5E1] rounded-lg"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 text-sm font-semibold text-white bg-[#0D9488] hover:bg-[#0F766E] rounded-lg"
            >
              Save to Gallery
            </button>
          </div>
        </form>
      </Modal>
    </>
  );
}
