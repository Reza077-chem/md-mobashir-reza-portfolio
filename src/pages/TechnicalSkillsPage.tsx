import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { UI_COPY } from '../data/translations';
import { SKILL_GROUPS } from '../data/portfolioData';
import { PageMeta } from '../components/PageMeta';
import { SectionHeader } from '../components/SectionHeader';
import { AcademicImage } from '../components/AcademicImage';

type ProficiencyLevel =
  | 'Direct Experience'
  | 'Working Familiarity'
  | 'Collaborative Exposure'
  | 'Foundational';

const PROFICIENCY_PILL_STYLES: Record<ProficiencyLevel, string> = {
  'Direct Experience': 'bg-[#CCFBF1] text-[#0F5E58] border border-[#5EEAD4]',
  'Working Familiarity': 'bg-[#E0F2FE] text-[#0C4A6E] border border-[#7DD3FC]',
  'Collaborative Exposure': 'bg-[#EFF6FF] text-[#1E3A8A] border border-[#BFDBFE]',
  Foundational: 'bg-[#F1F5F9] text-[#0F172A] border border-[#CBD5E1]',
};

const PROFICIENCY_CARDS: Array<{
  level: ProficiencyLevel;
  titleBn: string;
  titleNe: string;
  desc: string;
  descBn: string;
  descNe: string;
  barClass: string;
  image: string;
  alt: string;
}> = [
  {
    level: 'Direct Experience',
    titleBn: 'সরাসরি অভিজ্ঞতা',
    titleNe: 'प्रत्यक्ष अनुभव',
    desc: 'Independently executed wet-chemical synthesis, precision bench workflows, recordkeeping, and optical/XRD prep.',
    descBn: 'এককভাবে সম্পন্ন ওয়েট-কেমিক্যাল সংশ্লেষণ, ল্যাব কার্যক্রম, ডকুমেন্টেশন এবং প্রাথমিক বিশ্লেষণ।',
    descNe: 'स्वतन्त्र रूपमा सम्पन्न वेट-केमिकल संश्लेषण, प्रयोगशाला कार्यप्रवाह, अभिलेखीकरण र प्रारम्भिक विश्लेषण।',
    barClass: 'bg-[#0D9488]',
    image: '/images/skills-direct-experience.jpg',
    alt: 'Nitrile-gloved hands performing precision micropipetting beside a stirred precursor beaker and analytical balance in a chemistry laboratory.',
  },
  {
    level: 'Working Familiarity',
    titleBn: 'ব্যবহারিক পরিচিতি',
    titleNe: 'व्यावहारिक परिचय',
    desc: 'Hands-on familiarity with crystallographic visualization, peak fitting, plotting tools, and alternative synthesis routes.',
    descBn: 'ক্রিস্টাল ভিজ্যুয়ালাইজেশন, XRD পিক ফিটিং, প্লটিং সফটওয়্যার ও সংশ্লেষণ পদ্ধতির ব্যবহারিক জ্ঞান।',
    descNe: 'क्रिस्टल चित्रण, XRD पिक फिटिङ, प्लटिङ सफ्टवेयर र वैकल्पिक संश्लेषण विधिको व्यावहारिक ज्ञान।',
    barClass: 'bg-[#0284C7]',
    image: '/images/skills-working-familiarity.jpg',
    alt: 'Materials science desk monitor displaying a 3D TiO2 crystal unit cell beside XRD diffraction peak-fitting curves and a grid lab notebook.',
  },
  {
    level: 'Collaborative Exposure',
    titleBn: 'যৌথ গবেষণায় অভিজ্ঞতা',
    titleNe: 'सहकार्यमूलक अनुभव',
    desc: 'Sample preparation, measurement coordination, and result interpretation with core characterization facilities.',
    descBn: 'কেন্দ্রীয় ল্যাব সুবিধায় নমুনা প্রস্তুতি, পরিমাপ সমন্বয় এবং ফলাফল বিশ্লেষণে যৌথ অভিজ্ঞতা।',
    descNe: 'केन्द्रीय प्रयोगशाला सुविधामा नमुना तयारी, मापन समन्वय र नतिजा विश्लेषणमा सहकार्यमूलक अनुभव।',
    barClass: 'bg-[#1E3A8A]',
    image: '/images/skills-collaborative-exposure.jpg',
    alt: 'Two researchers inside a central characterization facility reviewing scanning electron microscope nanoparticle micrographs together.',
  },
  {
    level: 'Foundational',
    titleBn: 'ভিত্তিমূলক দক্ষতা',
    titleNe: 'आधारभूत सीप',
    desc: 'Active self-study and introductory coursework in DFT band-structure modeling and Python-based scientific analytics.',
    descBn: 'DFT ব্যান্ড-স্ট্রাকচার মডেলিং ও Python-ভিত্তিক বৈজ্ঞানিক ডেটা বিশ্লেষণে ভিত্তিমূলক অধ্যয়ন।',
    descNe: 'DFT ब्यान्ड-संरचना मोडलिङ र Python-आधारित वैज्ञानिक तथ्याङ्क विश्लेषणमा आधारभूत अध्ययन।',
    barClass: 'bg-[#0F172A]',
    image: '/images/skills-foundational-computational.jpg',
    alt: 'Study desk showing a laptop with Python code, electronic band-structure and density-of-states plots, textbook, and ruled notebook.',
  },
];

const GROUP_BAR_CLASSES = [
  'bg-[#0D9488]',
  'bg-[#0F172A]',
  'bg-[#1E3A8A]',
  'bg-[#0284C7]',
  'bg-[#0F766E]',
];

export function TechnicalSkillsPage() {
  const { language, isBn, isNe, pickText } = useLanguage();
  const t = UI_COPY[language];
  const [selectedLevel, setSelectedLevel] = useState<'All' | ProficiencyLevel>('All');

  const countForLevel = (level: ProficiencyLevel) =>
    SKILL_GROUPS.reduce((sum, g) => sum + g.items.filter((s) => s.context === level).length, 0);

  return (
    <>
      <PageMeta
        title="Technical Skills & Research Capabilities — Md Mobashir Reza"
        description="Materials synthesis methods, wet-laboratory operations, characterization techniques, research software, and communication skills of Md Mobashir Reza."
      />

      <section className="page-banner">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <SectionHeader
            as="h1"
            kicker={t.nav.technicalSkills}
            title={pickText(
              'Technical Skills & Research Capabilities',
              'কারিগরি ও গবেষণা দক্ষতা',
              'प्राविधिक तथा अनुसन्धान सीपहरू'
            )}
            subtitle={pickText(
              'Materials synthesis, wet-laboratory workflows, analytical characterization, and scientific software organized by proficiency level.',
              'অভিজ্ঞতার প্রকৃত ধরন অনুযায়ী শ্রেণিবদ্ধ সংশ্লেষণ, ল্যাবরেটরি পরিচালনা, ক্যারেক্টারাইজেশন ও সফটওয়্যার দক্ষতা।',
              'दक्षताको स्तरअनुसार व्यवस्थित सामग्री संश्लेषण, प्रयोगशाला कार्यप्रवाह, विश्लेषण प्रविधि र वैज्ञानिक सफ्टवेयर सीपहरू।'
            )}
          />

          <div className="mt-7 flex flex-wrap items-center gap-2.5" role="tablist" aria-label="Filter skills by proficiency level">
            <button
              type="button"
              role="tab"
              aria-selected={selectedLevel === 'All'}
              onClick={() => setSelectedLevel('All')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold border transition-all whitespace-nowrap ${
                selectedLevel === 'All'
                  ? 'bg-[#0F172A] text-white border-[#0F172A] shadow-xs'
                  : 'bg-white text-[#1E293B] border-[#CBD5E1] hover:border-[#0F172A]'
              }`}
            >
              {pickText('All Levels', 'সকল স্তর', 'सबै स्तर')}
            </button>
            {PROFICIENCY_CARDS.map((card) => {
              const active = selectedLevel === card.level;
              return (
                <button
                  key={card.level}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedLevel(active ? 'All' : card.level)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold transition-all whitespace-nowrap ${
                    PROFICIENCY_PILL_STYLES[card.level]
                  } ${active ? 'ring-2 ring-offset-1 ring-[#0F172A] shadow-xs' : 'hover:opacity-90'}`}
                >
                  <span>{card.level}</span>
                  <span className="font-mono text-[11px] opacity-80">({countForLevel(card.level)})</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Proficiency Framework Visual Cards */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-14 lg:pt-16">
        <SectionHeader
          kicker={pickText('Proficiency Framework', 'দক্ষতার মানদণ্ড', 'दक्षता ढाँचा')}
          title={pickText('Capabilities by Experience Depth', 'অভিজ্ঞতার চারটি স্তর', 'अनुभवको गहिराइअनुसार सीपहरू')}
          subtitle={pickText(
            'Select any proficiency tier below to filter the technical capability matrix.',
            'নিচের যেকোনো কার্ডে ক্লিক করে সেই স্তরের দক্ষতাসমূহ ফিল্টার করুন।',
            'सीप तालिका फिल्टर गर्न तलको कुनै पनि स्तर छान्नुहोस्।'
          )}
        />

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PROFICIENCY_CARDS.map((card) => {
            const active = selectedLevel === card.level;
            return (
              <button
                key={card.level}
                type="button"
                onClick={() => setSelectedLevel(active ? 'All' : card.level)}
                className={`text-left bg-white rounded-xl overflow-hidden flex flex-col border transition-all card-lift ${
                  active
                    ? 'border-[#0F172A] ring-2 ring-[#0D9488]/30 shadow-md'
                    : 'border-[#CBD5E1]/90 shadow-xs hover:border-[#0D9488]'
                }`}
              >
                <div className={`h-1.5 w-full ${card.barClass}`} aria-hidden="true" />
                <div className="p-3 bg-[#F1F5F9] border-b border-[#E2E8F0] w-full">
                  <AcademicImage
                    src={card.image}
                    alt={card.alt}
                    aspectClassName="aspect-[4/3]"
                    className="rounded-lg border border-slate-200 overflow-hidden shadow-xs"
                    imgClassName="object-cover w-full"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col w-full">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                        PROFICIENCY_PILL_STYLES[card.level]
                      }`}
                    >
                      {countForLevel(card.level)} {pickText('skills', 'টি দক্ষতা', 'सीपहरू')}
                    </span>
                  </div>
                  <h3 className="mt-3 text-[18px] font-bold text-[#0F172A] leading-snug">
                    {isNe ? card.titleNe : isBn ? card.titleBn : card.level}
                  </h3>
                  <p className="mt-2 text-sm text-[#1E293B] leading-relaxed flex-1">
                    {isNe ? card.descNe : isBn ? card.descBn : card.desc}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Detailed Skill Matrices */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <SectionHeader
            kicker={pickText('Technical Matrix', 'বিস্তারিত দক্ষতা তালিকা', 'प्राविधिक विवरण')}
            title={
              selectedLevel === 'All'
                ? pickText(
                    'Detailed Skill & Instrument Inventory',
                    'সকল গবেষণা ও কারিগরি দক্ষতা',
                    'विस्तृत सीप तथा उपकरण सूची',
                  )
                : `${selectedLevel} ${pickText('— Filtered Skills', '— ফিল্টারকৃত দক্ষতা', '— छानिएका सीपहरू')}`
            }
          />
          {selectedLevel !== 'All' && (
            <button
              type="button"
              onClick={() => setSelectedLevel('All')}
              className="px-4 py-2 text-xs font-bold text-[#0F172A] bg-white border border-[#CBD5E1] hover:border-[#0D9488] rounded-lg transition-colors"
            >
              {pickText('Show All Skills', 'ফিল্টার সরান', 'सबै सीप देखाउनुहोस्')}
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          {SKILL_GROUPS.map((group, idx) => {
            const visibleItems =
              selectedLevel === 'All'
                ? group.items
                : group.items.filter((s) => s.context === selectedLevel);
            if (visibleItems.length === 0) return null;
            const isFullWidth =
              selectedLevel === 'All' && idx === SKILL_GROUPS.length - 1 && SKILL_GROUPS.length % 2 === 1;

            return (
              <article
                key={group.id}
                className={`bg-white border border-[#E2E8F0] rounded-xl overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col ${
                  isFullWidth ? 'md:col-span-2' : ''
                }`}
              >
                <div className={`h-1.5 w-full ${GROUP_BAR_CLASSES[idx % GROUP_BAR_CLASSES.length]}`} aria-hidden="true" />
                <div className="p-6 sm:p-8 flex-1 flex flex-col">
                  <div className="flex items-center justify-between gap-3 border-b border-[#E2E8F0] pb-4">
                    <h2 className="text-lg sm:text-[21px] font-bold text-[#0F172A]">
                      {isBn ? group.titleBn : group.title}
                    </h2>
                    <span className="text-xs font-mono font-semibold text-[#1E3A8A] bg-[#EFF6FF] border border-[#BFDBFE] px-2.5 py-0.5 rounded-full shrink-0">
                      {visibleItems.length}
                    </span>
                  </div>
                  <ul
                    className={`mt-4 ${
                      isFullWidth
                        ? 'grid grid-cols-1 md:grid-cols-2 gap-x-10'
                        : 'divide-y divide-[#E2E8F0]'
                    }`}
                  >
                    {visibleItems.map((skill) => {
                      const level = skill.context as ProficiencyLevel;
                      return (
                        <li
                          key={skill.name}
                          className={`py-3 flex flex-wrap sm:flex-nowrap items-center justify-between gap-3 text-[15px] ${
                            isFullWidth ? 'border-b border-[#E2E8F0]' : ''
                          }`}
                        >
                          <span className="text-[#0F172A] font-medium leading-snug">{skill.name}</span>
                          <span
                            className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold whitespace-nowrap shrink-0 ${
                              PROFICIENCY_PILL_STYLES[level] ?? PROFICIENCY_PILL_STYLES.Foundational
                            }`}
                          >
                            {skill.context}
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </>
  );
}
