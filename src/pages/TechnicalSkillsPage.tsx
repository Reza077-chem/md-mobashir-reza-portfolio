import { useLanguage } from '../context/LanguageContext';
import { UI_COPY } from '../data/translations';
import { SKILL_GROUPS } from '../data/portfolioData';
import { PageMeta } from '../components/PageMeta';
import { SectionHeader } from '../components/SectionHeader';

export function TechnicalSkillsPage() {
  const { language, isBn } = useLanguage();
  const t = UI_COPY[language];

  const contextTone: Record<string, string> = {
    'Direct Experience': 'text-[#0D6E6E]',
    'Collaborative Exposure': 'text-[#1E406E]',
    'Working Familiarity': 'text-[#8A6520]',
    Foundational: 'text-[#64748B]',
  };

  return (
    <>
      <PageMeta
        title="Technical Skills & Research Capabilities"
        description="Materials synthesis methods, wet-laboratory operations, characterization techniques, research software, and communication skills of Md Mobashir Reza."
      />

      <section className="page-banner">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <SectionHeader
            as="h1"
            kicker={t.nav.technicalSkills}
            title={isBn ? 'কারিগরি ও গবেষণা দক্ষতা' : 'Technical Skills & Research Capabilities'}
            subtitle={
              isBn
                ? 'বিভ্রান্তিকর সংখ্যাসূচক রেটিং ছাড়াই অভিজ্ঞতার প্রকৃত ধরন (সরাসরি অভিজ্ঞতা, যৌথ পরিচিতি, ব্যবহারিক ধারণা ও প্রাথমিক) অনুযায়ী উপস্থাপিত।'
                : 'Presented honestly with experience context labels rather than arbitrary numerical skill percentages.'
            }
          />
          <p className="mt-4 text-xs text-[#475569]">
            <span className="font-medium text-[#0D6E6E]">Direct Experience</span>
            <span className="mx-2 text-[#CBD5E1]">·</span>
            <span className="font-medium text-[#1E406E]">Collaborative Exposure</span>
            <span className="mx-2 text-[#CBD5E1]">·</span>
            <span className="font-medium text-[#8A6520]">Working Familiarity</span>
            <span className="mx-2 text-[#CBD5E1]">·</span>
            <span className="font-medium text-[#64748B]">Foundational</span>
          </p>
        </div>
      </section>

      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SKILL_GROUPS.map((group) => (
            <div key={group.id} className="bg-white border border-[#DCE3EB] rounded-lg p-6">
              <h2 className="text-lg font-bold text-[#0B1F3A]">
                {isBn ? group.titleBn : group.title}
              </h2>
              <ul className="mt-4 divide-y divide-[#EEF2F6]">
                {group.items.map((skill) => (
                  <li key={skill.name} className="py-2.5 flex items-baseline justify-between gap-4 text-sm">
                    <span className="text-[#1E293B]">{skill.name}</span>
                    <span className={`text-xs font-medium whitespace-nowrap shrink-0 ${contextTone[skill.context]}`}>
                      {skill.context}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
