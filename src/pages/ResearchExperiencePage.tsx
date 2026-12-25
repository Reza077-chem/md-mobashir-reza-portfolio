import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { UI_COPY } from '../data/translations';
import { ASSETS } from '../data/assets';
import { CHARACTERIZATION_TECHNIQUES, MATERIALS_STUDIED } from '../data/portfolioData';
import { PageMeta } from '../components/PageMeta';
import { SectionHeader } from '../components/SectionHeader';
import { AcademicImage } from '../components/AcademicImage';
import { TechniqueSchematic } from '../components/ScientificSvg';

export function ResearchExperiencePage() {
  const { language, isBn } = useLanguage();
  const t = UI_COPY[language];
  const [selectedTechCode, setSelectedTechCode] = useState<string>(CHARACTERIZATION_TECHNIQUES[0].code);
  const selectedTech =
    CHARACTERIZATION_TECHNIQUES.find((item) => item.code === selectedTechCode) ?? CHARACTERIZATION_TECHNIQUES[0];

  const labOperations = [
    'Daily wet-laboratory preparation and organization',
    'Precision micropipetting and multicomponent stock solution preparation',
    'Safe handling of chemical reagents and acid/base solutions',
    'Laboratory safety practices and chemical waste documentation',
  ];

  const synthesisWork = [
    'Hydrothermal synthesis and co-precipitation workflows',
    'Microwave-assisted nanomaterial synthesis support',
    'Polymer capping and surface functionalization where documented',
    'Sample washing, centrifugation, drying, and characterization preparation',
  ];

  const documentationItems = [
    {
      title: isBn ? 'পরীক্ষামূলক রেকর্ড সংরক্ষণ' : 'Experimental Recordkeeping',
      desc: isBn
        ? 'প্রস্তুতি ধাপ, রিএজেন্ট অনুপাত ও পর্যবেক্ষণের নিয়মিত নথিভুক্তকরণ।'
        : 'Systematic logging of synthesis conditions, reagent preparations, and sample tracking.',
    },
    {
      title: isBn ? 'ডেটা বিন্যাস ও কারিগরি প্রতিবেদন' : 'Data Organization & Technical Reports',
      desc: isBn
        ? 'ক্যারেক্টারাইজেশন ফলাফল গুছিয়ে রাখা এবং অভ্যন্তরীণ কারিগরি প্রতিবেদনে সহায়তা।'
        : 'Structuring raw characterization outputs and supporting concise internal progress reports.',
    },
    {
      title: isBn ? 'লিটারেচার রিভিউ ও পাণ্ডুলিপি সহায়তা' : 'Literature Review & Manuscript Support',
      desc: isBn
        ? 'সমসাময়িক গবেষণাপত্র পর্যালোচনা এবং বৈজ্ঞানিক পাণ্ডুলিপি ও যোগাযোগে সহায়তা।'
        : 'Reviewing peer-reviewed literature and assisting with scientific writing and reference management.',
    },
  ];

  return (
    <>
      <PageMeta
        title="BCSIR Research Experience"
        description="Research Assistant experience at Bangladesh Council of Scientific and Industrial Research (BCSIR), Rajshahi — nanomaterials synthesis, wet chemistry, and characterization."
      />

      <section className="page-banner">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <SectionHeader
            as="h1"
            kicker={t.research.kicker}
            title={t.research.title}
            subtitle={t.research.subtitle}
          />
        </div>
      </section>

      {/* Role Summary + Representative Lab Visual */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 bg-white border border-[#DCE3EB] rounded-lg p-6 sm:p-7 space-y-4">
            <p className="text-xs font-medium text-[#0D6E6E]">
              {isBn ? 'প্রতিষ্ঠান ও পদবি' : 'Appointment Record'}
            </p>
            <h2 className="text-xl font-bold text-[#0B1F3A]">Research Assistant</h2>
            <div className="space-y-2.5 text-sm text-[#334155] border-t border-[#EEF2F6] pt-4">
              <p>
                <span className="font-semibold text-[#0B1F3A]">{isBn ? 'প্রতিষ্ঠান:' : 'Institution:'}</span>{' '}
                Bangladesh Council of Scientific and Industrial Research (BCSIR)
              </p>
              <p>
                <span className="font-semibold text-[#0B1F3A]">{isBn ? 'অবস্থান:' : 'Location:'}</span>{' '}
                Rajshahi, Bangladesh
              </p>
              <p>
                <span className="font-semibold text-[#0B1F3A]">{isBn ? 'সময়কাল:' : 'Dates:'}</span>{' '}
                <span className="tabular-nums font-mono text-[13px]">August 2025 – October 2026</span>{' '}
                <span className="text-xs text-[#64748B]">(per CV record; confirm final status)</span>
              </p>
              <p>
                <span className="font-semibold text-[#0B1F3A]">{isBn ? 'গবেষণা ক্ষেত্র:' : 'Focus:'}</span>{' '}
                Nanomaterials synthesis, wet-chemical processing, and materials characterization
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <AcademicImage
              src={ASSETS.wetLab}
              alt="Representative modern wet-chemical nanomaterials synthesis laboratory bench with glassware, micropipettes, and hydrothermal autoclave."
              caption={
                isBn
                  ? 'প্রতিনিধিত্বমূলক চিত্র: ওয়েট-কেমিক্যাল ন্যানোম্যাটেরিয়ালস প্রস্তুতি পরিবেশের সাধারণ ধারণা (বিসিএসআইআর ল্যাবের প্রকৃত আলোকচিত্র নয়)।'
                  : 'Representative illustration of wet-chemical laboratory glassware and hydrothermal apparatus — not a photograph of BCSIR facilities.'
              }
              aspectClassName="aspect-[16/9]"
            />
          </div>
        </div>
      </section>

      {/* Responsibilities */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-16">
        <SectionHeader title={t.research.respTitle} />
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white border border-[#DCE3EB] rounded-lg p-6">
            <h3 className="text-base font-semibold text-[#0B1F3A]">
              {isBn ? 'ওয়েট-ল্যাবরেটরি কার্যক্রম ও নিরাপত্তা' : 'Wet-Laboratory Operations & Safety'}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#334155] border-t border-[#EEF2F6] pt-4 list-disc pl-5">
              {labOperations.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="bg-white border border-[#DCE3EB] rounded-lg p-6">
            <h3 className="text-base font-semibold text-[#0B1F3A]">
              {isBn ? 'ন্যানোম্যাটেরিয়ালস সংশ্লেষণ ও নমুনা প্রস্তুতি' : 'Synthesis & Sample Preparation'}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#334155] border-t border-[#EEF2F6] pt-4 list-disc pl-5">
              {synthesisWork.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Materials Studied */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-16">
        <SectionHeader title={t.research.materialsTitle} subtitle={t.research.materialsNote} />
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {MATERIALS_STUDIED.map((mat, idx) => {
            const barColors = [
              'bg-[#0D7A7A]',
              'bg-[#1D4E89]',
              'bg-[#C89732]',
              'bg-[#0F766E]',
            ];
            return (
              <div key={mat.formula} className="bg-white border border-[#D6E0EB] rounded-lg overflow-hidden card-lift flex flex-col">
                <div className={`h-1 w-full ${barColors[idx % barColors.length]}`} aria-hidden="true" />
                <div className="p-5 flex-1 flex flex-col">
                  <p className="font-display text-2xl font-extrabold text-[#0B1F3A]">{mat.formula}</p>
                  <p className="mt-1 text-xs font-semibold text-[#0D7A7A]">{mat.name}</p>
                  <p className="text-[11px] text-[#64748B] mt-0.5">{mat.classLabel}</p>
                  <p className="mt-3 text-xs leading-relaxed text-[#475569] flex-1">
                    {isBn ? mat.noteBn : mat.note}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Interactive Characterization Explorer */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-16">
        <SectionHeader title={t.research.charTitle} subtitle={t.research.charNote} />

        <div className="mt-6 flex flex-wrap gap-2" role="tablist" aria-label="Characterization techniques">
          {CHARACTERIZATION_TECHNIQUES.map((tech) => {
            const active = tech.code === selectedTech.code;
            return (
              <button
                key={tech.code}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedTechCode(tech.code)}
                className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md border transition-colors whitespace-nowrap ${
                  active
                    ? 'bg-[#0B1F3A] text-white border-[#0B1F3A]'
                    : 'bg-white text-[#334155] border-[#DCE3EB] hover:border-[#0B1F3A]'
                }`}
              >
                {tech.code}
              </button>
            );
          })}
        </div>

        <div className="mt-5 bg-white border border-[#DCE3EB] rounded-lg p-6 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          <div className="md:col-span-7">
            <p className="text-xs font-medium text-[#0D6E6E]">{selectedTech.involvement}</p>
            <h3 className="mt-1.5 text-xl font-bold text-[#0B1F3A]">
              {isBn ? selectedTech.nameBn : `${selectedTech.name} (${selectedTech.code})`}
            </h3>
            <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#334155]">
              {isBn ? selectedTech.purposeBn : selectedTech.purpose}
            </p>
            <p className="mt-4 text-xs text-[#475569]">
              <span className="font-semibold text-[#0B1F3A]">Typical output:</span> {selectedTech.dataOutput}
            </p>
          </div>
          <div className="md:col-span-5">
            <TechniqueSchematic type={selectedTech.schematicId} />
          </div>
        </div>
      </section>

      {/* Research Documentation */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-16">
        <SectionHeader title={t.research.docTitle} />
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-5">
          {documentationItems.map((doc) => (
            <div key={doc.title} className="bg-white border border-[#DCE3EB] rounded-lg p-6">
              <h3 className="text-base font-semibold text-[#0B1F3A]">{doc.title}</h3>
              <p className="mt-2 text-sm text-[#475569] leading-relaxed">{doc.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
