import { GraduationCap } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { TEACHING_EXPERIENCES } from '../data/portfolioData';
import { PageMeta } from '../components/PageMeta';
import { SectionHeader } from '../components/SectionHeader';
import { InlineDateEditor } from '../components/InlineDateEditor';

export function TeachingServicePage() {
  const { isBn } = useLanguage();

  return (
    <>
      <PageMeta
        title="Teaching Experience & Community Service — Md Mobashir Reza"
        description="Science teaching, tutoring, and voluntary community education experience of Md Mobashir Reza alongside IDP IELTS Teacher Training."
      />

      <section className="page-banner">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <SectionHeader
            as="h1"
            kicker={isBn ? 'সহায়ক শক্তি ও যোগাযোগ' : 'Instruction & Community Engagement'}
            title={isBn ? 'শিক্ষাদান অভিজ্ঞতা ও কমিউনিটি সেবা' : 'Teaching Experience & Community Service'}
            subtitle={
              isBn
                ? 'মূল বৈজ্ঞানিক গবেষণা পরিচয়ের পাশাপাশি যোগাযোগ দক্ষতা, দায়িত্ববোধ ও সহজলভ্য শিক্ষার প্রতি প্রতিশ্রুতির প্রতিফলন।'
                : 'Clear scientific communication, mentoring responsibility, and a sustained commitment to accessible education alongside my primary research ambitions.'
            }
          />
        </div>
      </section>

      {/* Teaching Timeline */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-14 lg:pt-16">
        <div className="space-y-6">
          {TEACHING_EXPERIENCES.map((exp) => (
            <article
              key={exp.id}
              className="bg-white border border-[#E2E8F0] rounded-xl p-6 sm:p-8 shadow-xs hover:shadow-md transition-all"
            >
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-semibold text-[#0D9488]">
                    <InlineDateEditor
                      dateKey={`teach-${exp.id}`}
                      defaultValue={exp.period}
                      label={`${exp.institution} dates`}
                      className="text-xs sm:text-sm font-semibold text-[#0D9488]"
                    />
                    <span className="text-[#475569]">·</span>
                    <span className="text-[#475569] font-medium">{exp.location}</span>
                  </div>
                  <h2 className="mt-2 text-xl font-bold text-[#0F172A]">{exp.role}</h2>
                  <p className="text-[15px] font-medium text-[#1E3A8A] mt-0.5">{exp.institution}</p>
                </div>
                <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-[#F1F5F9] text-[#334155] border border-[#E2E8F0] shrink-0 self-start">
                  {exp.level}
                </span>
              </div>
              <p className="mt-5 pt-4 border-t border-[#E2E8F0] text-base leading-[1.65] text-[#334155]">
                {isBn ? exp.summaryBn : exp.summary}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Teaching Philosophy */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-14 lg:pt-16">
        <div className="bg-gradient-to-br from-[#0F172A] to-[#1E3A8A] text-white rounded-2xl p-8 sm:p-12 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#5EEAD4]">
            {isBn ? 'শিক্ষাদান দর্শন' : 'Teaching Philosophy'}
          </p>
          <blockquote className="mt-4 text-lg sm:text-xl font-medium leading-relaxed text-slate-100 max-w-4xl">
            “I believe education should help students understand concepts, build confidence, and make informed decisions about their futures. My teaching approach emphasizes clear explanations, practical examples, consistent practice, and encouragement. Beyond examination preparation, I want students to develop the curiosity and confidence needed for lifelong learning.”
          </blockquote>
        </div>
      </section>

      {/* Teaching Credential */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="bg-white border border-[#E2E8F0] rounded-xl p-6 sm:p-8 shadow-xs flex flex-col sm:flex-row sm:items-start gap-4">
          <div className="w-11 h-11 rounded-lg bg-[#E0F2FE] text-[#0284C7] flex items-center justify-center shrink-0">
            <GraduationCap className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-[#0284C7]">
              {isBn ? 'শিক্ষাদান প্রশিক্ষণ সনদ' : 'Teaching Training Credential'}
            </p>
            <h3 className="mt-1.5 text-lg sm:text-xl font-bold text-[#0F172A]">
              IELTS Teacher Training — IDP Education Ltd.
            </h3>
            <div className="mt-2 flex items-center gap-2 text-sm text-[#475569]">
              <span>Completed:</span>
              <InlineDateEditor
                dateKey="idp-ielts-date"
                defaultValue="14 November 2026"
                label="IDP IELTS training date"
                className="font-mono font-medium text-[#0F172A]"
              />
            </div>
            <p className="mt-3 text-base leading-[1.65] text-[#334155]">
              Structured pedagogical training covering IELTS reading, writing, listening, and speaking instruction methodologies.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
