import { useRef } from 'react';
import { Award, Download, FileText, ShieldCheck, Upload, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { usePortfolioAssets } from '../context/PortfolioAssetsContext';
import { DOCUMENTS_LIST, PROFILE, TRAINING_AND_AWARDS } from '../data/portfolioData';
import { PageMeta } from '../components/PageMeta';
import { SectionHeader } from '../components/SectionHeader';

export function CredentialsPage() {
  const { isBn } = useLanguage();
  const { documents, attachDocument, removeDocument } = usePortfolioAssets();
  const fileInputsRef = useRef<Record<string, HTMLInputElement | null>>({});

  const handleFileChange = (docId: string, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      attachDocument(docId, file);
    }
    e.target.value = '';
  };

  return (
    <>
      <PageMeta
        title="Credentials, Awards & Academic CV"
        description="Nepal Engineering Council registration (99473), professional training, academic awards, and downloadable document hub for Md Mobashir Reza."
      />

      <section className="page-banner">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <SectionHeader
            as="h1"
            kicker={isBn ? 'পেশাগত নিবন্ধন ও স্বীকৃতি' : 'Professional Registration, Training & Documents'}
            title={isBn ? 'সনদ, পুরস্কার ও একাডেমিক সিভি' : 'Credentials, Awards & Downloads'}
            subtitle={
              isBn
                ? 'নেপাল ইঞ্জিনিয়ারিং কাউন্সিল নিবন্ধন, প্রশিক্ষণ সনদ, একাডেমিক সম্মাননা ও যাচাইকৃত নথিপত্রের স্থান।'
                : 'Verified engineering registration, documented training, academic honours, and replaceable slots for approved documents.'
            }
          />
        </div>
      </section>

      {/* Nepal Engineering Council */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-12">
        <div className="relative overflow-hidden bg-gradient-to-br from-[#0B1F3A] via-[#12355E] to-[#0D6B6B] text-white rounded-xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-md shadow-[#0B1F3A]/10">
          <div aria-hidden="true" className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#C89732] via-[#2BB5AE] to-[#60A5FA]" />
          <div className="space-y-2">
            <p className="inline-flex items-center gap-2 text-xs font-semibold text-[#F5D993]">
              <ShieldCheck className="w-4 h-4" strokeWidth={1.85} />
              {PROFILE.necOrg}
            </p>
            <h2 className="text-xl sm:text-2xl font-bold">{PROFILE.necTitle}</h2>
            <p className="text-xs text-slate-200 leading-relaxed max-w-xl">
              Exact credential title and registration date may be aligned with the official registration certificate. Unnecessary personal identifiers are kept private.
            </p>
          </div>
          <div className="md:text-right shrink-0">
            <p className="text-xs text-[#9EE0DC]">Registration Number</p>
            <p className="font-mono text-3xl sm:text-4xl font-semibold tabular-nums mt-1 text-[#F5D993]">
              {PROFILE.necNumber}
            </p>
          </div>
        </div>
      </section>

      {/* Training & Awards */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div>
            <SectionHeader title={isBn ? 'প্রশিক্ষণ ও পেশাগত উন্নয়ন' : 'Training & Professional Development'} />
            <div className="mt-6 space-y-4">
              {TRAINING_AND_AWARDS.trainings.map((item) => (
                <article key={item.title} className="bg-white border border-[#DCE3EB] rounded-lg p-5">
                  <p className="text-xs font-mono text-[#0D6E6E]">{item.date}</p>
                  <h3 className="mt-1.5 text-base font-semibold text-[#0B1F3A] leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm text-[#334155]">{item.institution}</p>
                  <p className="mt-2 text-xs text-[#64748B] leading-relaxed">{item.note}</p>
                </article>
              ))}
            </div>
          </div>

          <div>
            <SectionHeader title={isBn ? 'পুরস্কার ও সম্মাননা' : 'Awards, Honours & Scholarships'} />
            <div className="mt-6 space-y-4">
              {TRAINING_AND_AWARDS.awards.map((item) => (
                <article key={item.title} className="bg-white border border-[#DCE3EB] rounded-lg p-5">
                  <div className="flex items-start gap-3">
                    <Award className="w-5 h-5 text-[#A67C2E] shrink-0 mt-0.5" strokeWidth={1.75} />
                    <div>
                      <p className="text-xs font-mono text-[#8A6520]">{item.date}</p>
                      <h3 className="mt-1 text-base font-semibold text-[#0B1F3A] leading-snug">
                        {item.title}
                      </h3>
                      <p className="mt-0.5 text-sm text-[#334155]">{item.institution}</p>
                      <p className="mt-2 text-xs text-[#64748B] leading-relaxed">{item.note}</p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Documents & CV Hub */}
      <section id="documents" className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-16 scroll-mt-24">
        <SectionHeader
          title={isBn ? 'নথিপত্র ও সিভি ডাউনলোড' : 'Documents & CV Downloads'}
          subtitle={
            isBn
              ? 'প্রকৃত ফাইল আপলোড না হওয়া পর্যন্ত কোনো ভুয়া ডাউনলোড লিংক রাখা হয়নি। এখনই নিজের ব্রাউজারে ফাইল সংযুক্ত করে ডাউনলোড বা প্রিভিউ পরীক্ষা করতে পারবেন।'
              : 'No nonexistent download links are exposed. You can attach your actual local PDF files below for live in-session preview/download, or place permanent files inside public/documents/ when deploying.'
          }
        />

        <div className="mt-8 space-y-4">
          {DOCUMENTS_LIST.map((doc) => {
            const attached = documents[doc.id];
            return (
              <div
                key={doc.id}
                className="bg-white border border-[#DCE3EB] rounded-lg p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div className="flex items-start gap-3.5">
                  <FileText className="w-5 h-5 text-[#0D6E6E] shrink-0 mt-0.5" strokeWidth={1.75} />
                  <div>
                    <h3 className="text-base font-semibold text-[#0B1F3A]">
                      {isBn ? doc.titleBn : doc.title}
                    </h3>
                    <p className="mt-1 text-sm text-[#475569] leading-relaxed">{doc.description}</p>
                    <p className="mt-1.5 text-xs text-[#64748B]">
                      {attached ? (
                        <span className="text-[#0D6E6E] font-medium">
                          Attached in session: {attached.name} ({attached.sizeLabel})
                        </span>
                      ) : (
                        <>
                          <span>{doc.status}</span>
                          <span className="mx-2">·</span>
                          <span className="font-mono">{doc.fileNameHint}</span>
                        </>
                      )}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                  <input
                    ref={(el) => {
                      fileInputsRef.current[doc.id] = el;
                    }}
                    type="file"
                    accept=".pdf,image/*,.doc,.docx"
                    onChange={(e) => handleFileChange(doc.id, e)}
                    className="hidden"
                    aria-label={`Attach ${doc.title}`}
                  />
                  {attached ? (
                    <>
                      <a
                        href={attached.url}
                        download={attached.name}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-white bg-[#0B1F3A] hover:bg-[#132D52] rounded-md transition-colors whitespace-nowrap"
                      >
                        <Download className="w-3.5 h-3.5" />
                        Download
                      </a>
                      <button
                        type="button"
                        onClick={() => removeDocument(doc.id)}
                        className="inline-flex items-center gap-1 px-2.5 py-2 text-xs font-medium text-[#475569] hover:text-red-700 border border-[#DCE3EB] rounded-md transition-colors whitespace-nowrap"
                      >
                        <X className="w-3.5 h-3.5" />
                        Remove
                      </button>
                    </>
                  ) : (
                    <button
                      type="button"
                      onClick={() => fileInputsRef.current[doc.id]?.click()}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#0D6E6E] border border-[#0D6E6E]/40 hover:bg-[#E6F4F4] rounded-md transition-colors whitespace-nowrap"
                    >
                      <Upload className="w-3.5 h-3.5" />
                      Attach File
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}
