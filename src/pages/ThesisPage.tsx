import { FileImage } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { UI_COPY } from '../data/translations';
import { PageMeta } from '../components/PageMeta';
import { SectionHeader } from '../components/SectionHeader';
import { HeterojunctionBandDiagram, SynthesisWorkflowDiagram } from '../components/ScientificSvg';

export function ThesisPage() {
  const { language, isBn } = useLanguage();
  const t = UI_COPY[language];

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
    { label: 'Thesis Cover Page', note: 'Attach verified thesis cover once approved for sharing.' },
    { label: 'Synthesis Workflow Graphic', note: 'Replace or supplement conceptual schematic with lab diagram.' },
    { label: 'XRD Diffraction Pattern', note: 'Upload actual measured 2θ diffraction pattern when cleared.' },
    { label: 'UV–Visible Absorption Spectra', note: 'Insert measured thesis spectra once finalized.' },
    { label: 'Photocatalytic Performance Plot', note: 'Display verified degradation plot from thesis document.' },
    { label: 'Research Poster Graphic', note: 'Link final approved poster visual when available.' },
  ];

  return (
    <>
      <PageMeta
        title="Undergraduate Thesis — TiO₂ Photocatalysts"
        description="Undergraduate research project on TiO₂-based photocatalyst nanocomposites and TiO₂/C₃N₄ heterojunctions by Md Mobashir Reza."
      />

      <section className="page-banner">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <SectionHeader
            as="h1"
            kicker={t.thesis.kicker}
            title={t.thesis.title}
            subtitle={t.thesis.subtitle}
          />
          <p className="mt-3 text-xs text-[#64748B]">
            {isBn
              ? 'দ্রষ্টব্য: চূড়ান্ত অনুমোদিত থিসিসের অফিশিয়াল শিরোনাম প্রাপ্ত হলে তা এখানে হালনাগাদ করা হবে।'
              : 'Note: Official final thesis title wording may be updated to match the bound thesis manuscript verbatim.'}
          </p>
        </div>
      </section>

      {/* Overview & Verified Results */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-6">
            <div>
              <h2 className="text-xl font-bold text-[#0B1F3A]">{t.thesis.overviewTitle}</h2>
              <p className="mt-3 text-[15px] leading-[1.7] text-[#334155]">
                {isBn
                  ? 'আমার স্নাতক গবেষণাটি TiO₂-ভিত্তিক ফটোক্যাটালিটিক পদার্থ প্রস্তুতি এবং সংশ্লেষণ প্যারামিটার ও উপাদানগত গঠন কীভাবে তাদের ক্রিস্টাল কাঠামো, অপটিক্যাল বৈশিষ্ট্য ও ফটোক্যাটালিটিক কর্মক্ষমতাকে প্রভাবিত করে তা অন্বেষণে কেন্দ্রিত ছিল।'
                  : 'My undergraduate research focused on preparing TiO₂-based photocatalytic materials and exploring how synthesis parameters and material composition influence their structural, optical, and photocatalytic properties.'}
              </p>
            </div>

            <div className="bg-white border border-[#DCE3EB] rounded-lg p-6">
              <h3 className="text-base font-semibold text-[#0B1F3A]">{t.thesis.activitiesTitle}</h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#334155] list-disc pl-5">
                {activities.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-5 bg-[#0B1F3A] text-white rounded-xl p-6 sm:p-8">
            <p className="text-xs font-medium text-[#A7D8D8]">{t.thesis.resultsTitle}</p>
            <div className="mt-6 grid grid-cols-2 gap-6">
              <div>
                <p className="font-mono text-3xl sm:text-4xl font-semibold tabular-nums">85%</p>
                <p className="mt-1.5 text-xs text-slate-300 leading-relaxed">
                  Methylene Blue degradation in 120 minutes
                </p>
              </div>
              <div>
                <p className="font-mono text-3xl sm:text-4xl font-semibold tabular-nums">4.00</p>
                <p className="mt-1.5 text-xs text-slate-300 leading-relaxed">
                  Thesis / Project GPA out of 4.00
                </p>
              </div>
            </div>
            <p className="mt-6 pt-5 border-t border-white/15 text-xs text-slate-300 leading-relaxed">
              {isBn
                ? 'এই ফলাফলগুলো সিভি রেকর্ড অনুযায়ী প্রদর্শিত। থিসিসে সরাসরি নিশ্চিত না হওয়া কোনো রেট কনস্ট্যান্ট, কোয়ান্টাম এফিশিয়েন্সি বা অতিরিক্ত পরীক্ষামূলক শর্ত যুক্ত করা হয়নি।'
                : 'Reported strictly as recorded in CV documentation. No unverified rate constants, quantum efficiencies, control-trial values, or additional degradation percentages are invented.'}
            </p>
          </div>
        </div>
      </section>

      {/* Workflow Schematic */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-16">
        <SectionHeader title={t.thesis.workflowTitle} />
        <div className="mt-6">
          <SynthesisWorkflowDiagram isBn={isBn} />
        </div>
      </section>

      {/* Conceptual Heterojunction Schematic */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-14">
        <SectionHeader
          title={isBn ? 'হেটারোজাংশন ধারণাগত ডায়াগ্রাম' : 'Heterojunction Charge Separation (Conceptual)'}
          subtitle={
            isBn
              ? 'পাঠ্যপুস্তক-ভিত্তিক ধারণাগত চিত্র — পরীক্ষামূলক ব্যান্ড-এজ মান নয়।'
              : 'Illustrative schematic communicating the general scientific motivation behind coupling two semiconductors.'
          }
        />
        <div className="mt-6">
          <HeterojunctionBandDiagram />
        </div>
      </section>

      {/* Placeholder Gallery */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-16">
        <SectionHeader
          title={t.thesis.galleryTitle}
          subtitle={
            isBn
              ? 'প্রকৃত পরীক্ষামূলক চিত্র ও থিসিসের কভার অনুমোদিত হলে এখানে সংযোজন করা হবে।'
              : 'Reserved slots for verified experimental figures — only actual thesis plots should replace these placeholders.'
          }
        />
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {figureSlots.map((slot) => (
            <div
              key={slot.label}
              className="bg-white border border-dashed border-[#CBD5E1] rounded-lg p-6 flex flex-col items-start justify-center min-h-[150px]"
            >
              <FileImage className="w-5 h-5 text-[#64748B]" strokeWidth={1.6} />
              <h3 className="mt-3 text-sm font-semibold text-[#0B1F3A]">{slot.label}</h3>
              <p className="mt-1 text-xs text-[#64748B] leading-relaxed">{slot.note}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
