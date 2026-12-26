import { Link } from 'react-router-dom';
import { ArrowRight, GraduationCap } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { UI_COPY } from '../data/translations';
import { COURSEWORK_CATEGORIES, PROFILE } from '../data/portfolioData';
import { PageMeta } from '../components/PageMeta';
import { SectionHeader } from '../components/SectionHeader';
import { InlineDateEditor } from '../components/InlineDateEditor';

export function AcademicProfilePage() {
  const { language, isBn } = useLanguage();
  const t = UI_COPY[language];

  return (
    <>
      <PageMeta
        title="Academic Profile & Education"
        description="Education timeline, B.Sc. Applied Chemistry and Chemical Engineering coursework, CGPA 3.69/4.00, and scholarship records for Md Mobashir Reza."
      />

      <section className="page-banner">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-18">
          <SectionHeader
            as="h1"
            kicker={t.academic.kicker}
            title={t.academic.title}
            subtitle={t.academic.subtitle}
          />
        </div>
      </section>

      {/* Education Timeline */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-14">
        <SectionHeader title={t.academic.educationTitle} />
        <div className="mt-8 relative pl-6 sm:pl-9 border-l-2 border-[#E2E8F0] space-y-8">
          <article className="relative">
            <span
              aria-hidden="true"
              className="absolute -left-[31px] sm:-left-[43px] top-2 w-3.5 h-3.5 rounded-full bg-[#0F172A] border-2 border-white shadow-xs"
            />
            <div className="bg-white border border-[#E2E8F0] rounded-xl p-7 sm:p-8 shadow-xs">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold text-[#0D9488] flex flex-wrap items-center gap-x-2 gap-y-1">
                    <span>{isBn ? 'স্নাতক ডিগ্রি' : 'Bachelor of Science'}</span>
                    <span className="text-[#475569]">·</span>
                    <InlineDateEditor
                      dateKey="edu-bsc-period"
                      defaultValue={PROFILE.studyPeriod}
                      className="font-mono text-[#0F172A]"
                    />
                  </p>
                  <h3 className="mt-2 text-2xl font-bold text-[#0F172A]">
                    {PROFILE.degreeFull}
                  </h3>
                  <p className="mt-1 text-base text-[#334155]">{PROFILE.university}</p>
                </div>
                <div className="sm:text-right shrink-0">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#475569]">CGPA</p>
                  <p className="font-mono text-2xl sm:text-3xl font-bold text-[#1E3A8A] tabular-nums">
                    {PROFILE.cgpa}
                  </p>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-[#F1F5F9] grid grid-cols-1 md:grid-cols-2 gap-6 text-sm sm:text-base text-[#334155]">
                <div>
                  <p className="font-semibold text-[#0F172A]">
                    {isBn ? 'একাডেমিক অবস্থান' : 'Academic Standing'}
                  </p>
                  <p className="mt-1 leading-relaxed">{PROFILE.standing}</p>
                </div>
                <div>
                  <p className="font-semibold text-[#0F172A]">
                    {isBn ? 'সম্মাননা ও থিসিস' : 'Recognition & Thesis'}
                  </p>
                  <p className="mt-1 leading-relaxed">
                    Academic Excellence Award · Thesis GPA <span className="font-mono font-semibold tabular-nums">4.00 / 4.00</span>
                  </p>
                </div>
              </div>
              <p className="mt-5 text-sm text-[#475569]">
                {isBn
                  ? 'অনুরোধের ভিত্তিতে অফিশিয়াল একাডেমিক ট্রান্সক্রিপ্ট ও ডিগ্রি সনদ সরবরাহ করা হবে।'
                  : 'Official academic transcripts and degree certificates available upon request.'}
              </p>
            </div>
          </article>

          <article className="relative">
            <span
              aria-hidden="true"
              className="absolute -left-[31px] sm:-left-[43px] top-2 w-3.5 h-3.5 rounded-full bg-[#0D9488] border-2 border-white shadow-xs"
            />
            <div className="bg-white border border-[#E2E8F0] rounded-xl p-7 shadow-xs">
              <p className="text-xs font-semibold text-[#0284C7] flex flex-wrap items-center gap-x-2 gap-y-1">
                <span>{t.academic.scholarshipTitle}</span>
                <span className="text-[#475569]">·</span>
                <InlineDateEditor
                  dateKey="edu-mg-scholarship"
                  defaultValue="Classes 11–12"
                  className="font-mono text-[#0F172A]"
                />
              </p>
              <h3 className="mt-2 text-xl font-semibold text-[#0F172A]">
                Mahatma Gandhi Scholarship Scheme — Government of India
              </h3>
              <p className="mt-2 text-base text-[#334155] leading-relaxed">
                {isBn
                  ? 'মেধাভিত্তিক উচ্চ মাধ্যমিক শিক্ষার জন্য ভারত সরকার প্রদত্ত প্রতিযোগিতামূলক একাডেমিক বৃত্তি।'
                  : 'Competitive merit-based academic scholarship awarded by the Government of India for higher secondary studies.'}
              </p>
            </div>
          </article>
        </div>
      </section>

      {/* Categorized Coursework */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-16 lg:pt-20">
        <SectionHeader title={t.academic.courseworkTitle} />
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          {COURSEWORK_CATEGORIES.map((group) => (
            <div key={group.id} className="bg-white border border-[#E2E8F0] rounded-xl p-7 card-lift">
              <div className="w-10 h-10 rounded-lg bg-[#CCFBF1] text-[#0F766E] flex items-center justify-center">
                <GraduationCap className="w-5 h-5" strokeWidth={1.85} />
              </div>
              <h3 className="mt-4 text-[19px] font-semibold text-[#0F172A]">
                {isBn ? group.categoryBn : group.category}
              </h3>
              <ul className="mt-4 space-y-2.5 text-base text-[#334155] border-t border-[#F1F5F9] pt-4">
                {group.courses.map((course) => (
                  <li key={course} className="leading-snug">
                    {course}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Related Sections */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-16 lg:pt-20">
        <SectionHeader title={t.academic.quickLinksTitle} />
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-5">
          {[
            { to: '/technical-skills', title: t.nav.technicalSkills, desc: isBn ? 'সংশ্লেষণ, ওয়েট-ল্যাব ও সফটওয়্যার দক্ষতা' : 'Synthesis, lab operations, characterization & software' },
            { to: '/credentials', title: t.nav.credentials, desc: isBn ? 'নেপাল ইঞ্জিনিয়ারিং কাউন্সিল নিবন্ধন, প্রশিক্ষণ ও সিভি' : 'NEC Reg. 99473, training certificates, awards & CV download' },
            { to: '/thesis', title: t.nav.thesis, desc: isBn ? 'TiO₂ ফটোক্যাটালিস্ট থিসিস ও কর্মপ্রবাহ' : 'TiO₂ photocatalyst nanocomposites & key outcomes' },
          ].map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="group bg-white border border-[#E2E8F0] hover:border-[#0D9488] rounded-xl p-6 card-lift flex flex-col justify-between"
            >
              <div>
                <h3 className="text-lg font-semibold text-[#0F172A] group-hover:text-[#0D9488] transition-colors">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-[#475569] leading-relaxed">{item.desc}</p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0284C7]">
                {isBn ? 'বিস্তারিত দেখুন' : 'Explore'}
                <ArrowRight className="w-4 h-4" />
              </span>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
