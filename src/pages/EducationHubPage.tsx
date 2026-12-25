import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { UI_COPY } from '../data/translations';
import { ASSETS } from '../data/assets';
import { SOCIAL_CHANNELS } from '../data/portfolioData';
import { PageMeta } from '../components/PageMeta';
import { SectionHeader } from '../components/SectionHeader';
import { AcademicImage } from '../components/AcademicImage';

type HubTab = 'ielts' | 'scholarships' | 'planning' | 'research' | 'cv-sop';

export function EducationHubPage() {
  const { language, isBn } = useLanguage();
  const t = UI_COPY[language];
  const [activeTab, setActiveTab] = useState<HubTab>('ielts');

  const tabs: { id: HubTab; label: string; labelBn: string }[] = [
    { id: 'ielts', label: 'IELTS Education', labelBn: 'আইইএলটিএস শিক্ষা' },
    { id: 'scholarships', label: 'Scholarship Awareness', labelBn: 'বৃত্তি সচেতনতা' },
    { id: 'planning', label: 'Academic Planning', labelBn: 'একাডেমিক পরিকল্পনা' },
    { id: 'research', label: 'Research Awareness', labelBn: 'গবেষণা সচেতনতা' },
    { id: 'cv-sop', label: 'CV & SOP Guidance', labelBn: 'সিভি ও SOP নির্দেশনা' },
  ];

  const tabContent: Record<
    HubTab,
    { title: string; titleBn: string; status: string; desc: string; descBn: string; items: string[]; note: string }
  > = {
    ielts: {
      title: 'IELTS Education (Planned Guides & Lessons)',
      titleBn: 'আইইএলটিএস শিক্ষা (পরিকল্পিত নির্দেশিকা ও পাঠ)',
      status: 'Educational Resources Coming Soon',
      desc: 'Accessible Bangla and English guidance designed to help self-learners build writing clarity, vocabulary, and balanced exam readiness.',
      descBn: 'স্ব-শিক্ষার্থীদের রাইটিং দক্ষতা, শব্দভান্ডার ও ভারসাম্যপূর্ণ প্রস্তুতির জন্য সহজবোধ্য বাংলা ও ইংরেজি নির্দেশিকা।',
      items: [
        'IELTS Writing Task 1 & Task 2 structure',
        'Grammar fundamentals and targeted vocabulary',
        'Speaking practice routines and fluency tips',
        'Reading & Listening time-management strategies',
        'Understanding official writing assessment criteria',
        'Structured practice questions and weekly study plans',
      ],
      note: 'Educational guidance only — clearly distinct from official IELTS examinations and scoring services.',
    },
    scholarships: {
      title: 'Scholarship Awareness',
      titleBn: 'বৃত্তি সচেতনতা',
      status: 'Planned Scholarship Guidance',
      desc: 'Helping Bangladeshi, Nepali, and international students locate authentic opportunities through official university and government portals.',
      descBn: 'বাংলাদেশি, নেপালি ও আন্তর্জাতিক শিক্ষার্থীদের সরকারি ও বিশ্ববিদ্যালয়ের নির্ভরযোগ্য বৃত্তির উৎস খুঁজে পেতে সহায়তা।',
      items: [
        'Finding legitimate official scholarship portals',
        'Reading eligibility requirements carefully',
        'Preparing academic CVs and recommendation requests',
        'Locating funded MS and PhD positions',
        'Contacting prospective professors professionally',
        'Identifying and avoiding scholarship scams',
      ],
      note: 'Deadlines must always be verified directly on official portals. No admission or funding outcome is ever guaranteed.',
    },
    planning: {
      title: 'Academic Planning (After Class 10 & Postgraduate Pathways)',
      titleBn: 'একাডেমিক পরিকল্পনা (দশম শ্রেণির পর ও স্নাতকোত্তর পথ)',
      status: 'Future Online Lessons & Guides',
      desc: 'Neutral comparisons of study streams, undergraduate disciplines, internships, and postgraduate preparation tailored to student strengths.',
      descBn: 'শিক্ষার্থীর আগ্রহ ও দক্ষতার ভিত্তিতে বিভাগ নির্বাচন, স্নাতক বিষয় ও স্নাতকোত্তর প্রস্তুতির নিরপেক্ষ আলোচনা।',
      items: [
        'Choosing subjects for Classes 11–12 (Science, Management, Humanities, and related pathways)',
        'Understanding degree prerequisites and career options',
        'Comparing science and engineering bachelor’s programmes',
        'Planning internships and early research exposure',
        'Distinguishing academic CVs from job-oriented résumés',
      ],
      note: 'No single academic stream is claimed to be best for every learner; guidance emphasizes individual interests and prerequisites.',
    },
    research: {
      title: 'Research Awareness for Students',
      titleBn: 'শিক্ষার্থীদের জন্য গবেষণা সচেতনতা',
      status: 'Educational Resources Coming Soon',
      desc: 'Demystifying scientific inquiry so undergraduates can start reading literature responsibly and exploring laboratory opportunities.',
      descBn: 'স্নাতক শিক্ষার্থীদের জন্য বৈজ্ঞানিক গবেষণা, লিটারেচার রিভিউ ও নৈতিকতার প্রাথমিক ধারণা।',
      items: [
        'What scientific research actually involves',
        'Selecting realistic research topics and questions',
        'Reading scientific papers efficiently',
        'Identifying research gaps via literature search',
        'Research ethics, data integrity & plagiarism prevention',
        'Fundamentals of scientific writing',
      ],
      note: 'Introductory educational content built from academic experience and standard scientific conventions.',
    },
    'cv-sop': {
      title: 'Academic CV & SOP Guidance',
      titleBn: 'একাডেমিক সিভি ও SOP নির্দেশনা',
      status: 'Educational Resources Coming Soon',
      desc: 'General frameworks for presenting academic histories, laboratory training, and statements of purpose honestly and clearly.',
      descBn: 'শিক্ষাগত যোগ্যতা, ল্যাব অভিজ্ঞতা ও স্টেটমেন্ট অব পারপাস সৎ ও স্পষ্টভাবে উপস্থাপনের সাধারণ কাঠামো।',
      items: [
        'Academic CV structure vs. industry résumé layout',
        'Presenting research assistantships accurately',
        'Formatting publications and manuscript statuses honestly',
        'Structuring Statements of Purpose & research statements',
        'Professional academic email etiquette',
      ],
      note: 'Confidential student documents will never be published, and successful admission outcomes are never promised.',
    },
  };

  const current = tabContent[activeTab];

  return (
    <>
      <PageMeta
        title="Education & Research Hub (Planned Initiative)"
        description="Education & Research Hub: a planned part-time bilingual initiative by Md Mobashir Reza sharing IELTS learning, scholarship awareness, academic planning, and research guidance."
      />

      <section className="page-banner">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <SectionHeader
                as="h1"
                kicker={t.hub.kicker}
                title={t.hub.title}
                subtitle={t.hub.tagline}
              />
              <p className="mt-4 text-[15px] leading-[1.7] text-[#334155] max-w-[62ch]">
                {t.hub.mission}
              </p>
              <p className="mt-3 text-xs text-[#64748B]">
                {isBn
                  ? 'মূল দর্শক: বাংলাদেশি শিক্ষার্থী · সহায়ক দর্শক: নেপালি ও আন্তর্জাতিক শিক্ষার্থী · ভাষা: বাংলা ও ইংরেজি'
                  : 'Primary audience: Bangladeshi students · Additional: Nepali & international learners · Languages: English & বাংলা'}
              </p>
            </div>
            <div className="lg:col-span-5">
              <AcademicImage
                src={ASSETS.eduHubDesk}
                alt="Editorial academic study desk with open grid notebook, hardcover book, and reading glasses."
                caption={isBn ? 'শিক্ষা ও মেন্টরশিপের সম্পাদকীয় চিত্র' : 'Editorial visual representing planned learning resources'}
                aspectClassName="aspect-[16/10]"
              />
            </div>
          </div>

          <div className="mt-8 bg-[#F7F1E3] border border-[#E5D7B5] rounded-lg px-5 py-4 text-xs sm:text-[13px] text-[#5C4516] leading-relaxed">
            {t.hub.transparencyNotice}
          </div>
        </div>
      </section>

      {/* Interactive Planned Program Modules */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-12">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Education Hub modules">
          {tabs.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md border transition-colors whitespace-nowrap ${
                  active
                    ? 'bg-[#0B1F3A] text-white border-[#0B1F3A]'
                    : 'bg-white text-[#334155] border-[#DCE3EB] hover:border-[#0B1F3A]'
                }`}
              >
                {isBn ? tab.labelBn : tab.label}
              </button>
            );
          })}
        </div>

        <div className="mt-6 bg-white border border-[#DCE3EB] rounded-lg p-6 sm:p-8">
          <p className="text-xs font-medium text-[#8A6520]">
            Planned Initiative · {current.status}
          </p>
          <h2 className="mt-2 text-xl sm:text-2xl font-bold text-[#0B1F3A]">
            {isBn ? current.titleBn : current.title}
          </h2>
          <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#334155] max-w-3xl">
            {isBn ? current.descBn : current.desc}
          </p>
          <ul className="mt-5 pt-5 border-t border-[#EEF2F6] grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2.5 text-sm text-[#334155] list-disc pl-5">
            {current.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className="mt-5 pt-4 border-t border-[#EEF2F6] text-xs text-[#64748B]">
            {current.note}
          </p>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 bg-[#EEF2F6] border border-[#DCE3EB] rounded-lg px-5 py-4">
          <p className="text-sm text-[#334155]">
            {isBn
              ? 'পরিকল্পিত আর্টিকেল ও গাইডের সম্পূর্ণ তালিকা দেখতে রিসোর্স লাইব্রেরি ভিজিট করুন।'
              : 'Browse all planned educational article outlines in the searchable Resource Library.'}
          </p>
          <Link
            to="/blog"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0D6E6E] hover:text-[#0B1F3A] whitespace-nowrap"
          >
            {isBn ? 'রিসোর্স লাইব্রেরি' : 'Open Blog & Resources'}
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* Planned Social Media Presence */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-16">
        <SectionHeader
          title={t.hub.socialTitle}
          subtitle={
            isBn
              ? 'Join the Community — Coming Soon। অফিশিয়াল অ্যাকাউন্ট তৈরি ও যাচাই হওয়ার পরেই কেবল লিংক যুক্ত করা হবে।'
              : 'Join the Community — Coming Soon. Official channel links will be published only after accounts are created and verified; zero follower counts or engagement figures are invented.'
          }
        />
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {SOCIAL_CHANNELS.map((ch) => (
            <div key={ch.name} className="bg-white border border-[#DCE3EB] rounded-lg p-5 flex flex-col">
              <p className="text-xs font-medium text-[#8A6520]">{ch.status}</p>
              <h3 className="mt-1.5 text-base font-bold text-[#0B1F3A]">{ch.name}</h3>
              <p className="mt-2 text-xs leading-relaxed text-[#475569] flex-1">
                {isBn ? ch.plannedContentBn : ch.plannedContent}
              </p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
