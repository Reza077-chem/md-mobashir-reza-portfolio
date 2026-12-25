import { useLanguage } from '../context/LanguageContext';
import { TEACHING_EXPERIENCES } from '../data/portfolioData';
import { PageMeta } from '../components/PageMeta';
import { SectionHeader } from '../components/SectionHeader';

export function TeachingServicePage() {
  const { isBn } = useLanguage();

  return (
    <>
      <PageMeta
        title="Teaching Experience & Community Service"
        description="Voluntary community teaching, tutoring, and science teaching experience of Md Mobashir Reza, alongside IDP IELTS Teacher Training record."
      />

      <section className="page-banner">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <SectionHeader
            as="h1"
            kicker={isBn ? 'সহায়ক শক্তি ও যোগাযোগ' : 'Supporting Strength & Community Engagement'}
            title={isBn ? 'শিক্ষাদান অভিজ্ঞতা ও কমিউনিটি সেবা' : 'Teaching Experience & Community Service'}
            subtitle={
              isBn
                ? 'মূল বৈজ্ঞানিক গবেষণা পরিচয়ের পাশাপাশি যোগাযোগ দক্ষতা, দায়িত্ববোধ ও সহজলভ্য শিক্ষার প্রতি প্রতিশ্রুতির প্রতিফলন।'
                : 'Demonstrating clear scientific communication, responsibility, and a commitment to accessible learning alongside my primary research ambitions.'
            }
          />
        </div>
      </section>

      {/* Teaching Timeline */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-12">
        <div className="space-y-5">
          {TEACHING_EXPERIENCES.map((exp) => (
            <article key={exp.id} className="bg-white border border-[#DCE3EB] rounded-lg p-6 sm:p-7">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                <div>
                  <p className="text-xs font-medium text-[#0D6E6E]">
                    {exp.period}
                    <span className="mx-2 text-[#94A3B8]">·</span>
                    <span className="text-[#475569]">{exp.location}</span>
                  </p>
                  <h2 className="mt-1.5 text-lg font-bold text-[#0B1F3A]">{exp.role}</h2>
                  <p className="text-sm text-[#334155] mt-0.5">{exp.institution}</p>
                </div>
                <p className="text-xs font-medium text-[#475569] sm:text-right shrink-0">
                  {exp.level}
                </p>
              </div>
              <p className="mt-4 pt-4 border-t border-[#EEF2F6] text-sm leading-relaxed text-[#334155]">
                {isBn ? exp.summaryBn : exp.summary}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Teaching Philosophy */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-16">
        <div className="bg-[#EEF2F6] border border-[#DCE3EB] rounded-xl p-7 sm:p-10">
          <p className="text-xs font-medium text-[#0D6E6E]">
            {isBn ? 'শিক্ষাদান দর্শন' : 'Teaching Philosophy'}
          </p>
          <blockquote className="mt-3 font-display text-lg sm:text-xl font-medium leading-relaxed text-[#0B1F3A] max-w-4xl">
            “I believe education should help students understand concepts, build confidence, and make informed decisions about their futures. My teaching approach emphasizes clear explanations, practical examples, consistent practice, and encouragement. Beyond examination preparation, I want students to develop the curiosity and confidence needed for lifelong learning.”
          </blockquote>
        </div>
      </section>

      {/* Teaching Credential */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-14">
        <div className="bg-white border border-[#DCE3EB] rounded-lg p-6">
          <p className="text-xs font-medium text-[#8A6520]">
            {isBn ? 'শিক্ষাদান প্রশিক্ষণ সনদ' : 'Teaching Credential Record'}
          </p>
          <h3 className="mt-1.5 text-lg font-bold text-[#0B1F3A]">
            IELTS Teacher Training — IDP Education Ltd.
          </h3>
          <p className="mt-1 text-xs font-mono text-[#475569]">
            Date recorded: 14 November 2026 (publish after certificate verification)
          </p>
          <p className="mt-3 text-sm leading-relaxed text-[#334155]">
            Describes teacher training participation only; does not imply official IELTS examiner accreditation or scoring authority.
          </p>
        </div>
      </section>
    </>
  );
}
