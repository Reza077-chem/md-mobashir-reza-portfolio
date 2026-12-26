import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { UI_COPY } from '../data/translations';
import { ASSETS } from '../data/assets';
import { CHARACTERIZATION_TECHNIQUES, MATERIALS_STUDIED } from '../data/portfolioData';
import { PageMeta } from '../components/PageMeta';
import { SectionHeader } from '../components/SectionHeader';
import { AcademicImage } from '../components/AcademicImage';
import { TechniqueSchematic } from '../components/ScientificSvg';
import { InlineDateEditor } from '../components/InlineDateEditor';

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
    'Polymer capping and surface functionalization',
    'Sample washing, centrifugation, drying, and characterization preparation',
  ];

  const documentationItems = [
    {
      title: isBn ? 'পরীক্ষামূলক রেকর্ড সংরক্ষণ' : 'Experimental Recordkeeping',
      desc: isBn
        ? 'প্রস্তুতি ধাপ, রিএজেন্ট অনুপাত ও পর্যবেক্ষণের নিয়মিত নথিভুক্তকরণ।'
        : 'Systematic logging of synthesis conditions, reagent preparations, and sample tracking.',
      image: '/images/experimental-recordkeeping.jpg',
      imageAlt: 'Open hardcover grid laboratory notebook with neat synthesis notes, pen, labeled sample vials, and safety goggles on a chemistry bench.',
    },
    {
      title: isBn ? 'ডেটা বিন্যাস ও কারিগরি প্রতিবেদন' : 'Data Organization & Technical Reports',
      desc: isBn
        ? 'ক্যারেক্টারাইজেশন ফলাফল গুছিয়ে রাখা এবং অভ্যন্তরীণ কারিগরি প্রতিবেদনে সহায়তা।'
        : 'Structuring raw characterization outputs and supporting concise internal progress reports.',
      image: '/images/data-organization-reports.jpg',
      imageAlt: 'Research workstation monitor displaying XRD and UV-Vis spectral plots alongside spreadsheet data and a spiral-bound technical report.',
    },
    {
      title: isBn ? 'লিটারেচার রিভিউ ও পাণ্ডুলিপি সহায়তা' : 'Literature Review & Manuscript Support',
      desc: isBn
        ? 'সমসাময়িক গবেষণাপত্র পর্যালোচনা এবং বৈজ্ঞানিক পাণ্ডুলিপি ও যোগাযোগে সহায়তা।'
        : 'Reviewing peer-reviewed literature and assisting with scientific writing and reference management.',
      image: '/images/literature-review-manuscript.jpg',
      imageAlt: 'Materials science research desk with hardcover textbook, highlighted printed journal articles, open manuscript laptop, and reading glasses.',
    },
  ];

  return (
    <>
      <PageMeta
        title="BCSIR Research Experience"
        description="Research Assistant experience at Bangladesh Council of Scientific and Industrial Research (BCSIR), Rajshahi — nanomaterials synthesis, wet chemistry, and characterization."
      />

      <section className="page-banner">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-18">
          <SectionHeader
            as="h1"
            kicker={t.research.kicker}
            title={t.research.title}
            subtitle={t.research.subtitle}
          />
        </div>
      </section>

      {/* Role Summary + Visual */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 bg-white border border-[#E2E8F0] rounded-xl p-7 space-y-4 shadow-xs">
            <p className="text-xs font-bold uppercase tracking-wider text-[#0D9488]">
              {isBn ? 'প্রতিষ্ঠান ও পদবি' : 'Appointment'}
            </p>
            <h2 className="text-2xl font-bold text-[#0F172A]">Research Assistant</h2>
            <div className="space-y-3 text-sm sm:text-base text-[#334155] border-t border-[#F1F5F9] pt-4">
              <p>
                <span className="font-semibold text-[#0F172A]">{isBn ? 'প্রতিষ্ঠান:' : 'Institution:'}</span>{' '}
                Bangladesh Council of Scientific and Industrial Research (BCSIR)
              </p>
              <p>
                <span className="font-semibold text-[#0F172A]">{isBn ? 'অবস্থান:' : 'Location:'}</span>{' '}
                Rajshahi, Bangladesh
              </p>
              <p className="flex flex-wrap items-center gap-x-1.5 gap-y-1">
                <span className="font-semibold text-[#0F172A]">{isBn ? 'সময়কাল:' : 'Dates:'}</span>
                <InlineDateEditor
                  dateKey="bcsir-dates"
                  defaultValue="August 2025 – October 2026"
                  className="font-mono text-sm text-[#0F172A]"
                />
              </p>
              <p>
                <span className="font-semibold text-[#0F172A]">{isBn ? 'গবেষণা ক্ষেত্র:' : 'Focus:'}</span>{' '}
                Nanomaterials synthesis, wet-chemical processing, and materials characterization
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <AcademicImage
              src={ASSETS.wetLab}
              alt="Wet-chemical nanomaterials synthesis lab bench showing an analytical weighing balance, precursor bottles, magnetic stirrer hotplate with solution, centrifuge with tubes, Buchner funnel, drying oven, and desiccator."
              caption={
                isBn
                  ? 'ওয়েট-কেমিক্যাল সংশ্লেষণ ল্যাব: অ্যানালিটিক্যাল ব্যালেন্স, প্রিকারসর প্রস্তুতি, ম্যাগনেটিক স্টিয়ারিং, সেন্ট্রিফিউজ ওয়াশিং থেকে ওভেন ড্রাইং পর্যন্ত পূর্ণাঙ্গ কর্মপ্রবাহ।'
                  : 'Wet-chemical synthesis lab workflow: analytical weighing, precursor preparation, magnetic stirring, centrifugation and washing, filtration, and oven drying.'
              }
              aspectClassName="aspect-[16/9]"
              className="rounded-xl border border-slate-200 shadow-sm overflow-hidden"
              imgClassName="object-cover w-full"
            />
          </div>
        </div>
      </section>

      {/* Responsibilities */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-16 lg:pt-20">
        <SectionHeader title={t.research.respTitle} />
        <div className="mt-8 space-y-6">
          {/* Wet-Laboratory Operations & Safety */}
          <div className="bg-white border border-[#E2E8F0] rounded-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch shadow-xs card-lift">
            <div className="lg:col-span-6 p-7 sm:p-8 flex flex-col justify-center">
              <p className="text-xs font-bold uppercase tracking-wider text-[#0D9488]">
                {isBn ? 'ল্যাবরেটরি নিরাপত্তা ও পরিচালনা' : 'Laboratory Standards'}
              </p>
              <h3 className="mt-1.5 text-xl sm:text-2xl font-semibold text-[#0F172A]">
                {isBn ? 'ওয়েট-ল্যাবরেটরি কার্যক্রম ও নিরাপত্তা' : 'Wet-Laboratory Operations & Safety'}
              </h3>
              <ul className="mt-5 space-y-2.5 text-base text-[#334155] border-t border-[#F1F5F9] pt-5 list-disc pl-5">
                {labOperations.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="lg:col-span-6 p-5 sm:p-6 bg-[#F8FAFC] border-t lg:border-t-0 lg:border-l border-[#E2E8F0] flex items-center">
              <AcademicImage
                src={ASSETS.wetLabSafety}
                alt="Clean wet-chemistry laboratory bench featuring a glass fume hood, analytical balance, precision micropipette, labeled reagent bottles, safety goggles, and nitrile gloves."
                caption={
                  isBn
                    ? 'ফিউম হুড, অ্যানালিটিক্যাল ব্যালেন্স, মাইক্রোপিপেট এবং রাসায়নিক নিরাপত্তা সরঞ্জামসহ ওয়েট-ল্যাব পরিবেশ।'
                    : 'Wet-chemistry operations bench with fume hood, analytical balance, micropipette, and safety gear.'
                }
                aspectClassName="aspect-[16/9]"
              />
            </div>
          </div>

          {/* Synthesis & Sample Preparation */}
          <div className="bg-white border border-[#E2E8F0] rounded-xl p-7 sm:p-8 shadow-xs card-lift">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#0284C7]">
                {isBn ? 'ন্যানোম্যাটেরিয়ালস প্রস্তুতি পদ্ধতি' : 'Core Synthesis Methods'}
              </p>
              <h3 className="mt-1.5 text-xl sm:text-2xl font-semibold text-[#0F172A]">
                {isBn ? 'ন্যানোম্যাটেরিয়ালস সংশ্লেষণ ও নমুনা প্রস্তুতি' : 'Synthesis & Sample Preparation'}
              </h3>
              <ul className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2.5 text-base text-[#334155] border-t border-[#F1F5F9] pt-5 list-disc pl-5">
                {synthesisWork.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl p-4 flex flex-col">
                <AcademicImage
                  src={ASSETS.hydrothermalSynthesis}
                  alt="Stainless-steel hydrothermal autoclave reactor beside its open white PTFE Teflon liner, borosilicate beaker of precursor solution, and laboratory drying oven."
                  aspectClassName="aspect-[4/3]"
                />
                <div className="mt-3.5">
                  <p className="text-sm font-bold text-[#0F172A]">
                    {isBn ? 'হাইড্রোথার্মাল সংশ্লেষণ' : 'Hydrothermal Synthesis'}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#475569]">
                    {isBn
                      ? 'স্টেইনলেস-স্টিল অটোক্লেভ ও PTFE টেফলন লাইনারে নিয়ন্ত্রিত তাপ ও চাপে ক্রিস্টালাইন ন্যানোম্যাটেরিয়াল প্রস্তুতি।'
                      : 'Stainless-steel autoclave with PTFE Teflon liner for controlled temperature and pressure crystal growth.'}
                  </p>
                </div>
              </div>

              <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl p-4 flex flex-col">
                <AcademicImage
                  src={ASSETS.microwaveSynthesis}
                  alt="Compact scientific microwave-assisted synthesis reactor next to a metal rack holding transparent borosilicate reaction vials with teal precursor solution."
                  aspectClassName="aspect-[4/3]"
                />
                <div className="mt-3.5">
                  <p className="text-sm font-bold text-[#0F172A]">
                    {isBn ? 'মাইক্রোওয়েভ-সহায়তাকৃত সংশ্লেষণ' : 'Microwave-Assisted Synthesis'}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#475569]">
                    {isBn
                      ? 'দ্রুত ও সুষম তাপ প্রয়োগে স্বল্প সময়ে ন্যানোকণা সংশ্লেষণের জন্য চাপযুক্ত রিঅ্যাকশন ভায়াল ও রিঅ্যাক্টর।'
                      : 'Rapid volumetric heating in pressurized reaction vials supporting uniform nanoparticle nucleation.'}
                  </p>
                </div>
              </div>

              <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl p-4 flex flex-col">
                <AcademicImage
                  src={ASSETS.coprecipitationSynthesis}
                  alt="Co-precipitation synthesis setup with a glass burette dripping into a stirred beaker on a digital magnetic stirrer hotplate beside capped centrifuge tubes."
                  aspectClassName="aspect-[4/3]"
                />
                <div className="mt-3.5">
                  <p className="text-sm font-bold text-[#0F172A]">
                    {isBn ? 'কো-প্রিসিপিটেশন পদ্ধতি' : 'Co-Precipitation Synthesis'}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#475569]">
                    {isBn
                      ? 'নিয়ন্ত্রিত ড্রপওয়াইজ সংযোজন, ম্যাগনেটিক স্টিয়ারিং এবং সেন্ট্রিফিউজ ওয়াশিংয়ের মাধ্যমে ন্যানোকম্পোজিট প্রস্তুতি।'
                      : 'Controlled dropwise addition with magnetic stirring, followed by centrifugation, washing, and drying.'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Materials Studied */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-16 lg:pt-20">
        <SectionHeader title={t.research.materialsTitle} subtitle={t.research.materialsNote} />
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {MATERIALS_STUDIED.map((mat, idx) => {
            const barColors = ['bg-[#1E3A8A]', 'bg-[#0D9488]', 'bg-[#0284C7]', 'bg-[#0F766E]'];
            if (mat.featured) {
              return (
                <div
                  key={mat.formula}
                  className="sm:col-span-2 bg-white border border-[#E2E8F0] rounded-xl overflow-hidden card-lift flex flex-col shadow-xs"
                >
                  <div className="h-1 w-full bg-gradient-to-r from-[#0F172A] via-[#0D9488] to-[#0284C7]" aria-hidden="true" />
                  <div className="flex-1 grid grid-cols-1 sm:grid-cols-12 items-stretch">
                    <div className="sm:col-span-7 p-3 bg-[#0A192F] flex items-center justify-center">
                      <AcademicImage
                        src={mat.image}
                        alt={mat.imageAlt}
                        aspectClassName="aspect-square"
                        className="border-[#1E3A8A]/40 bg-[#0A192F]"
                        imgClassName="object-contain"
                      />
                    </div>
                    <div className="sm:col-span-5 p-6 flex flex-col justify-center">
                      <span className="inline-flex w-fit items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#FEF3C7] text-[#92400E] mb-3">
                        {isBn ? 'বৈশিষ্ট্যযুক্ত উপাদান' : 'Featured Material'}
                      </span>
                      <p className="font-display text-3xl font-bold text-[#0F172A]">{mat.formula}</p>
                      <p className="mt-1 text-base font-semibold text-[#0D9488] leading-snug">{mat.name}</p>
                      <p className="text-xs font-medium text-[#475569] mt-1">{mat.classLabel}</p>
                      <p className="mt-4 text-sm leading-relaxed text-[#334155]">
                        {isBn ? mat.noteBn : mat.note}
                      </p>
                    </div>
                  </div>
                </div>
              );
            }
            return (
              <div
                key={mat.formula}
                className="bg-white border border-[#E2E8F0] rounded-xl overflow-hidden card-lift flex flex-col shadow-xs"
              >
                <div className={`h-1 w-full ${barColors[idx % barColors.length]}`} aria-hidden="true" />
                <div className="p-3 bg-[#F8FAFC] border-b border-[#E2E8F0]">
                  <AcademicImage
                    src={mat.image}
                    alt={mat.imageAlt}
                    aspectClassName="aspect-square"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <p className="font-display text-2xl font-bold text-[#0F172A]">{mat.formula}</p>
                  <p className="mt-1 text-sm font-semibold text-[#0D9488] leading-snug">{mat.name}</p>
                  <p className="text-xs font-medium text-[#475569] mt-0.5">{mat.classLabel}</p>
                  <p className="mt-3 text-sm leading-relaxed text-[#334155] flex-1">
                    {isBn ? mat.noteBn : mat.note}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Interactive Characterization Explorer */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-16 lg:pt-20">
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
                className={`px-4 py-2 text-sm font-semibold rounded-md border transition-colors whitespace-nowrap ${
                  active
                    ? 'bg-[#0F172A] text-white border-[#0F172A]'
                    : 'bg-white text-[#334155] border-[#E2E8F0] hover:border-[#0D9488] hover:text-[#0F766E]'
                }`}
              >
                {tech.code}
              </button>
            );
          })}
        </div>

        <div className="mt-6 bg-white border border-[#E2E8F0] rounded-2xl p-6 sm:p-8 shadow-sm space-y-6">
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 border-b border-[#F1F5F9] pb-5">
            <div className="max-w-3xl">
              <p className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-[#CCFBF1] text-[#0F766E]">
                {selectedTech.involvement}
              </p>
              <h3 className="mt-2.5 text-2xl font-bold text-[#0F172A]">
                {isBn ? selectedTech.nameBn : `${selectedTech.name} (${selectedTech.code})`}
              </h3>
              <p className="mt-2.5 text-base leading-relaxed text-[#334155]">
                {isBn ? selectedTech.purposeBn : selectedTech.purpose}
              </p>
            </div>
            <div className="md:max-w-xs bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg px-4 py-3 shrink-0">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#0284C7]">
                {isBn ? 'সাধারণ আউটপুট' : 'Typical Output'}
              </p>
              <p className="mt-1 text-xs sm:text-sm font-medium text-[#0F172A] leading-snug">
                {selectedTech.dataOutput}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-5 bg-[#F8FAFC] border border-slate-200 rounded-xl p-4 shadow-sm flex flex-col">
              <p className="text-xs font-bold text-[#0F172A] mb-2.5 px-0.5">
                {selectedTech.code} {isBn ? 'যন্ত্রের চিত্র' : 'Instrument'}
              </p>
              <AcademicImage
                src={selectedTech.instrumentImage}
                alt={selectedTech.instrumentAlt}
                caption={selectedTech.instrumentCaption}
                aspectClassName="aspect-[4/3]"
                className="rounded-xl border border-slate-200 shadow-sm overflow-hidden"
                imgClassName="object-cover w-full"
              />
            </div>

            <div className="lg:col-span-7 flex flex-col">
              <TechniqueSchematic type={selectedTech.schematicId} />
            </div>
          </div>
        </div>
      </section>

      {/* Documentation */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <SectionHeader title={t.research.docTitle} />
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          {documentationItems.map((doc) => (
            <article
              key={doc.title}
              className="bg-white border border-[#E2E8F0] rounded-xl overflow-hidden card-lift flex flex-col shadow-xs"
            >
              <div className="p-3 bg-[#F8FAFC] border-b border-[#E2E8F0]">
                <AcademicImage
                  src={doc.image}
                  alt={doc.imageAlt}
                  aspectClassName="aspect-[4/3]"
                  className="rounded-lg border border-slate-200 shadow-sm overflow-hidden"
                  imgClassName="object-cover w-full"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <h3 className="text-[19px] font-semibold text-[#0F172A] leading-snug">{doc.title}</h3>
                <p className="mt-2.5 text-base text-[#334155] leading-relaxed flex-1">{doc.desc}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
