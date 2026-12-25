import { Link } from 'react-router-dom';
import { ArrowRight, GraduationCap } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { UI_COPY } from '../data/translations';
import { COURSEWORK_CATEGORIES, PROFILE } from '../data/portfolioData';
import { PageMeta } from '../components/PageMeta';
import { SectionHeader } from '../components/SectionHeader';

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
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <SectionHeader
            as="h1"
            kicker={t.academic.kicker}
            title={t.academic.title}
            subtitle={t.academic.subtitle}
          />
        </div>
      </section>

      {/* Education Timeline */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-12">
        <SectionHeader title={t.academic.educationTitle} />
        <div className="mt-8 relative pl-6 sm:pl-8 border-l border-[#DCE3EB] space-y-10">
          <article className="relative">
            <span
              aria-hidden="true"
              className="absolute -left-[29px] sm:-left-[37px] top-1.5 w-3 h-3 rounded-full bg-[#0B1F3A] border-2 border-white"
            />
            <div className="bg-white border border-[#DCE3EB] rounded-lg p-6 sm:p-8">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-medium text-[#0D6E6E]">
                    {isBn ? 'স্নাতক ডিগ্রি' : 'Bachelor of Science'}
                    <span className="mx-2 text-[#94A3B8]">·</span>
                    <span className="tabular-nums font-mono">{PROFILE.studyPeriod}</span>
                  </p>
                  <h3 className="mt-1.5 text-xl font-bold text-[#0B1F3A]">
                    {PROFILE.degreeFull}
                  </h3>
                  <p className="mt-1 text-sm text-[#334155]">{PROFILE.university}</p>
                </div>
                <div className="sm:text-right shrink-0">
                  <p className="text-xs text-[#64748B]">CGPA</p>
                  <p className="font-mono text-2xl font-semibold text-[#0B1F3A] tabular-nums">
                    {PROFILE.cgpa}
                  </p>
                </div>
              </div>

              <div className="mt-5 pt-5 border-t border-[#EEF2F6] grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-[#334155]">
                <div>
                  <p className="font-semibold text-[#0B1F3A]">
                    {isBn ? 'একাডেমিক অবস্থান' : 'Academic Standing'}
                  </p>
                  <p className="mt-1 leading-relaxed">{PROFILE.standing}</p>
                </div>
                <div>
                  <p className="font-semibold text-[#0B1F3A]">
                    {isBn ? 'সম্মাননা ও থিসিস' : 'Recognition & Thesis'}
                  </p>
                  <p className="mt-1 leading-relaxed">
                    Academic Excellence Award · Thesis GPA <span className="font-mono tabular-nums">4.00 / 4.00</span> (TiO₂-based photocatalysts)
                  </p>
                </div>
              </div>
              <p className="mt-4 text-xs text-[#64748B]">
                {isBn
                  ? 'নোট: ট্রান্সক্রিপ্ট বা সনদ কেবলমাত্র আপলোড ও অনুমোদনের পর প্রকাশ করা হবে।'
                  : 'Privacy note: Official transcripts and certificates are not publicly displayed unless uploaded and approved.'}
              </p>
            </div>
          </article>

          <article className="relative">
            <span
              aria-hidden="true"
              className="absolute -left-[29px] sm:-left-[37px] top-1.5 w-3 h-3 rounded-full bg-[#A67C2E] border-2 border-white"
            />
            <div className="bg-white border border-[#DCE3EB] rounded-lg p-6">
              <p className="text-xs font-medium text-[#8A6520]">
                {t.academic.scholarshipTitle}
                <span className="mx-2 text-[#94A3B8]">·</span>
                <span>Classes 11–12</span>
              </p>
              <h3 className="mt-1.5 text-lg font-semibold text-[#0B1F3A]">
                Mahatma Gandhi Scholarship Scheme — Government of India
              </h3>
              <p className="mt-2 text-sm text-[#475569] leading-relaxed">
                {isBn
                  ? 'এটি একটি একাডেমিক বৃত্তি (বিশ্ববিদ্যালয়ের পুরস্কার বা পেশাগত প্রশিক্ষণ থেকে পৃথকভাবে প্রদর্শিত)। সহায়ক নথি সংযুক্ত করা যাবে।'
                  : 'Categorized distinctly from university awards and professional training. Display final certificate thumbnail only after supporting documentation is approved for public sharing.'}
              </p>
            </div>
          </article>
        </div>
      </section>

      {/* Categorized Coursework */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-16">
        <SectionHeader title={t.academic.courseworkTitle} />
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          {COURSEWORK_CATEGORIES.map((group) => (
            <div key={group.id} className="bg-white border border-[#DCE3EB] rounded-lg p-6">
              <GraduationCap className="w-5 h-5 text-[#0D6E6E]" strokeWidth={1.75} />
              <h3 className="mt-3 text-base font-semibold text-[#0B1F3A]">
                {isBn ? group.categoryBn : group.category}
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#334155] border-t border-[#EEF2F6] pt-4">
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
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-16">
        <SectionHeader title={t.academic.quickLinksTitle} />
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            { to: '/technical-skills', title: t.nav.technicalSkills, desc: isBn ? 'সংশ্লেষণ, ওয়েট-ল্যাব ও সফটওয়্যার দক্ষতা' : 'Synthesis, lab operations, characterization & software' },
            { to: '/credentials', title: t.nav.credentials, desc: isBn ? 'নেপাল ইঞ্জিনিয়ারিং কাউন্সিল নিবন্ধন, প্রশিক্ষণ ও সিভি' : 'NEC Reg. 99473, training certificates, awards & CV download' },
            { to: '/thesis', title: t.nav.thesis, desc: isBn ? 'TiO₂ ফটোক্যাটালিস্ট থিসিস ও কর্মপ্রবাহ' : 'TiO₂ photocatalyst nanocomposites & documented results' },
          ].map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="group bg-white border border-[#DCE3EB] hover:border-[#0B1F3A] rounded-lg p-5 transition-colors flex flex-col justify-between"
            >
              <div>
                <h3 className="text-base font-semibold text-[#0B1F3A] group-hover:text-[#0D6E6E] transition-colors">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs text-[#475569] leading-relaxed">{item.desc}</p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-[#0D6E6E]">
                {isBn ? 'বিস্তারিত দেখুন' : 'Explore'}
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
