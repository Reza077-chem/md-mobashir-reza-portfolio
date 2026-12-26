import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { Download, ExternalLink, FileImage, FileText, Trash2, Upload } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { usePortfolioManager } from '../context/PortfolioManagerContext';
import { UI_COPY } from '../data/translations';
import { PageMeta } from '../components/PageMeta';
import { SectionHeader } from '../components/SectionHeader';
import { HeterojunctionBandDiagram, SynthesisWorkflowDiagram } from '../components/ScientificSvg';

export function ThesisPage() {
  const { language, isBn } = useLanguage();
  const { isEditMode, files, attachFile, removeFile } = usePortfolioManager();
  const t = UI_COPY[language];
  const inputRefs = useRef<Record<string, HTMLInputElement | null>>({});

  const thesisPdf = files['full-thesis-pdf'];

  const activities = [
    'Hydrothermal synthesis of TiO₂ nanoparticles',
    'Fabrication of TiO₂/C₃N₄ heterojunction nanocomposites',
    'Systematic review and optimization of synthesis parameters',
    'Structural characterization using X-ray diffraction (XRD)',
    'Optical characterization using UV–Visible spectroscopy',
    'Evaluation of Methylene Blue photocatalytic degradation',
    'Assessment of photodegradation kinetics trends',
  ];

  const figureSlots = [
    { id: 'thesis-fig-cover', label: 'Thesis Cover Page', note: 'Approved undergraduate thesis cover sheet.' },
    { id: 'thesis-fig-workflow', label: 'Synthesis Workflow Graphic', note: 'Laboratory preparation flowchart.' },
    { id: 'thesis-fig-xrd', label: 'XRD Diffraction Pattern', note: 'Measured 2θ diffraction pattern.' },
    { id: 'thesis-fig-uvvis', label: 'UV–Visible Absorption Spectra', note: 'Optical absorption spectra plot.' },
    { id: 'thesis-fig-degradation', label: 'Photocatalytic Performance Plot', note: 'Methylene Blue degradation curve.' },
    { id: 'thesis-fig-poster', label: 'Research Poster Graphic', note: 'Conference or defense poster visual.' },
  ];

  const handleUpload = (id: string, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      attachFile(id, file);
    }
    e.target.value = '';
  };

  return (
    <>
      <PageMeta
        title="Undergraduate Thesis — TiO₂ Photocatalysts"
        description="Undergraduate research project on TiO₂-based photocatalyst nanocomposites and TiO₂/C₃N₄ heterojunctions by Md Mobashir Reza."
      />

      <section className="page-banner">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-18">
          <SectionHeader
            as="h1"
            kicker={t.thesis.kicker}
            title={t.thesis.title}
            subtitle={t.thesis.subtitle}
          />
        </div>
      </section>

      {/* Overview & Key Experimental Outcomes */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-[#0F172A]">{t.thesis.overviewTitle}</h2>
              <p className="mt-3 text-base leading-[1.7] text-[#334155]">
                {isBn
                  ? 'আমার স্নাতক গবেষণাটি TiO₂-ভিত্তিক ফটোক্যাটালিটিক পদার্থ প্রস্তুতি এবং সংশ্লেষণ প্যারামিটার ও উপাদানগত গঠন কীভাবে তাদের ক্রিস্টাল কাঠামো, অপটিক্যাল বৈশিষ্ট্য ও ফটোক্যাটালিটিক কর্মক্ষমতাকে প্রভাবিত করে তা অন্বেষণে কেন্দ্রিত ছিল।'
                  : 'My undergraduate research focused on preparing TiO₂-based photocatalytic materials and investigating how synthesis parameters and material composition govern their structural, optical, and photocatalytic performance.'}
              </p>
            </div>

            <div className="bg-white border border-[#E2E8F0] rounded-xl p-7">
              <h3 className="text-[19px] font-semibold text-[#0F172A]">{t.thesis.activitiesTitle}</h3>
              <ul className="mt-4 space-y-2.5 text-base text-[#334155] list-disc pl-5">
                {activities.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="bg-gradient-to-br from-[#0F172A] via-[#1E3A8A] to-[#0F766E] text-white rounded-xl p-7 sm:p-8 shadow-md">
              <p className="text-xs font-bold uppercase tracking-wider text-[#5EEAD4]">
                {t.thesis.resultsTitle}
              </p>
              <div className="mt-6 grid grid-cols-2 gap-6">
                <div>
                  <p className="font-mono text-4xl font-bold tabular-nums">85%</p>
                  <p className="mt-2 text-sm text-slate-200 leading-snug">
                    Methylene Blue degradation in 120 minutes
                  </p>
                </div>
                <div>
                  <p className="font-mono text-4xl font-bold tabular-nums">4.00</p>
                  <p className="mt-2 text-sm text-slate-200 leading-snug">
                    Thesis / Project GPA out of 4.00
                  </p>
                </div>
              </div>
            </div>

            {/* Dedicated Full Thesis PDF Card */}
            <div className="bg-white border border-[#E2E8F0] rounded-xl p-7 shadow-xs">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-[#EFF6FF] text-[#1E3A8A] flex items-center justify-center shrink-0">
                  <FileText className="w-5 h-5" />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-[#0F172A]">
                    Full Thesis / Research Paper (PDF)
                  </h3>
                  <p className="mt-1 text-sm text-[#475569] leading-relaxed">
                    {thesisPdf
                      ? `${thesisPdf.name} · ${thesisPdf.sizeLabel}`
                      : 'Complete undergraduate thesis manuscript available upon request or once uploaded.'}
                  </p>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-2.5">
                {thesisPdf ? (
                  <>
                    <a
                      href={thesisPdf.dataUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-white bg-[#0F172A] hover:bg-[#1E3A8A] rounded-md transition-colors"
                    >
                      <ExternalLink className="w-4 h-4" />
                      Preview PDF
                    </a>
                    <a
                      href={thesisPdf.dataUrl}
                      download={thesisPdf.name}
                      className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-[#0F766E] bg-[#CCFBF1] hover:bg-[#99F6E4] rounded-md transition-colors"
                    >
                      <Download className="w-4 h-4" />
                      Download
                    </a>
                  </>
                ) : (
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-[#1E3A8A] bg-[#EFF6FF] hover:bg-[#DBEAFE] rounded-md transition-colors"
                  >
                    Request Document
                  </Link>
                )}

                {isEditMode && (
                  <>
                    <input
                      ref={(el) => {
                        inputRefs.current['full-thesis-pdf'] = el;
                      }}
                      type="file"
                      accept=".pdf"
                      onChange={(e) => handleUpload('full-thesis-pdf', e)}
                      className="hidden"
                      aria-label="Upload full thesis PDF"
                    />
                    <button
                      type="button"
                      onClick={() => inputRefs.current['full-thesis-pdf']?.click()}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-[#0D9488] hover:bg-[#0F766E] rounded-md"
                    >
                      <Upload className="w-3.5 h-3.5" />
                      {thesisPdf ? 'Replace PDF' : 'Upload Thesis PDF'}
                    </button>
                    {thesisPdf && (
                      <button
                        type="button"
                        onClick={() => removeFile('full-thesis-pdf')}
                        className="inline-flex items-center gap-1 px-3 py-2 text-xs font-semibold text-[#991B1B] bg-[#FEF2F2] hover:bg-[#FEE2E2] rounded-md"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        Remove
                      </button>
                    )}
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Workflow Schematic */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-16 lg:pt-20">
        <SectionHeader title={t.thesis.workflowTitle} />
        <div className="mt-6">
          <SynthesisWorkflowDiagram isBn={isBn} />
        </div>
      </section>

      {/* Heterojunction Diagram */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-14">
        <SectionHeader
          title={isBn ? 'হেটারোজাংশন চার্জ সেপারেশন ডায়াগ্রাম' : 'Heterojunction Charge Separation'}
          subtitle={
            isBn
              ? 'সেমিকন্ডাক্টর হেটারোজাংশনে ইলেকট্রন-হোল পৃথকীকরণের মূল ধারণা।'
              : 'Illustrative schematic communicating the interfacial charge-transfer principle behind coupled semiconductors.'
          }
        />
        <div className="mt-6">
          <HeterojunctionBandDiagram />
        </div>
      </section>

      {/* 6 Interactive Experimental Figure Uploader Cards */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-16 lg:pt-20">
        <SectionHeader
          title={t.thesis.galleryTitle}
          subtitle={
            isEditMode
              ? 'Upload verified images or PDFs for each experimental figure below — previews update immediately.'
              : 'Key experimental figures and thesis visuals. Uploaded figures render directly below.'
          }
        />
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {figureSlots.map((slot) => {
            const uploaded = files[slot.id];
            const isImage = uploaded?.type.startsWith('image/');
            return (
              <div
                key={slot.id}
                className="bg-white border border-[#E2E8F0] rounded-xl overflow-hidden flex flex-col card-lift"
              >
                <div className="aspect-[16/10] bg-[#F8FAFC] border-b border-[#E2E8F0] flex items-center justify-center overflow-hidden relative">
                  {uploaded ? (
                    isImage ? (
                      <img
                        src={uploaded.dataUrl}
                        alt={slot.label}
                        className="w-full h-full object-contain bg-white"
                      />
                    ) : (
                      <div className="text-center p-5">
                        <FileText className="w-8 h-8 text-[#0D9488] mx-auto mb-2" />
                        <p className="text-xs font-semibold text-[#0F172A] break-all">{uploaded.name}</p>
                        <p className="text-[11px] text-[#475569] mt-0.5">{uploaded.sizeLabel}</p>
                      </div>
                    )
                  ) : (
                    <div className="text-center p-5">
                      <FileImage className="w-7 h-7 text-[#334155] mx-auto mb-2" strokeWidth={1.6} />
                      <p className="text-xs font-medium text-[#475569]">{slot.label}</p>
                    </div>
                  )}
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                  <div>
                    <h3 className="text-base font-semibold text-[#0F172A]">{slot.label}</h3>
                    <p className="mt-1 text-xs text-[#475569]">{slot.note}</p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 pt-2">
                    {uploaded && (
                      <a
                        href={uploaded.dataUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold text-[#0F766E] bg-[#CCFBF1] hover:bg-[#99F6E4] rounded-md"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        Open
                      </a>
                    )}
                    {isEditMode && (
                      <>
                        <input
                          ref={(el) => {
                            inputRefs.current[slot.id] = el;
                          }}
                          type="file"
                          accept="image/*,.pdf"
                          onChange={(e) => handleUpload(slot.id, e)}
                          className="hidden"
                          aria-label={`Upload ${slot.label}`}
                        />
                        <button
                          type="button"
                          onClick={() => inputRefs.current[slot.id]?.click()}
                          className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold text-white bg-[#1E3A8A] hover:bg-[#0F172A] rounded-md"
                        >
                          <Upload className="w-3.5 h-3.5" />
                          {uploaded ? 'Replace' : 'Upload'}
                        </button>
                        {uploaded && (
                          <button
                            type="button"
                            onClick={() => removeFile(slot.id)}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-[#991B1B] bg-[#FEF2F2] hover:bg-[#FEE2E2] rounded-md"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}
