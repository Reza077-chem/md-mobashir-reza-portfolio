import { Link } from 'react-router-dom';
import { BookOpen, Compass, FlaskConical, Handshake, ShieldCheck, Sparkles } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { UI_COPY } from '../data/translations';
import { PROFILE } from '../data/portfolioData';
import { PageMeta } from '../components/PageMeta';
import { SectionHeader } from '../components/SectionHeader';
import { PortraitFrame } from '../components/PortraitFrame';

export function AboutPage() {
  const { language, isBn } = useLanguage();
  const t = UI_COPY[language];

  const coreValues = [
    {
      icon: Sparkles,
      title: isBn ? 'বৈজ্ঞানিক কৌতূহল' : 'Scientific Curiosity',
      desc: isBn
        ? 'প্পারমাণবিক গঠন, পৃষ্ঠতল রসায়ন এবং ইন্টারফেস কীভাবে পদার্থের বাস্তব কার্যকারিতা নিয়ন্ত্রণ করে তা অনুসন্ধান করা।'
        : 'Investigating how atomic structure, surface chemistry, and interfaces govern real-world material performance.',
    },
    {
      icon: ShieldCheck,
      title: isBn ? 'একাডেমিক সততা' : 'Academic Integrity',
      desc: isBn
        ? 'স্বচ্ছ তথ্য উপস্থাপন, সঠিক তথ্যসূত্র প্রদান এবং যাচাইকৃত ফলাফল ও চলমান অনুমানের মধ্যে স্পষ্ট পার্থক্য বজায় রাখা।'
        : 'Transparent data reporting, proper attribution, and clear boundaries between validated results and ongoing hypotheses.,
    },
    {
      icon: BookOpen,
      title: isBn ? 'নিরবচ্ছিন্ন শিক্ষা' : 'Continuous Learning',
      desc: isBn
        ? 'জটিল পদার্থবিজ্ঞান ও রসায়ন বিষয়ক সমস্যা সমাধানে পরীক্ষামূলক, বিশ্লেষণাত্মক এবং কম্পিউটেশনাল দক্ষতা সম্প্রসারণের অঙ্গীকার।'
        : 'Commitment to expanding experimental, analytical, and computational skills to tackle complex material questions.',
    },
    {
      icon: FlaskConical,
      title: isBn ? 'পরীক্ষামূলক শৃঙ্খলা' : 'Experimental Discipline',
      desc: isBn
        ? 'সতর্ক ওয়েট-ল্যাব প্রস্তুতি, নিরাপত্তা অনুসরণ ও সুসংগঠিত গবেষণা নোট সংরক্ষণ।'
        : 'Careful wet-laboratory preparation, chemical safety, reproducible documentation, and methodological rigor.',
    },
    {
      icon: Handshake,
      title: isBn ? 'সহযোগিতা' : 'Collaboration',
      desc: isBn
        ? 'দলগত গবেষণা, আন্তঃবিভাগীয় আলোচনা এবং অভিজ্ঞ বিজ্ঞানীদের নির্দেশনায় শেখার মানসিকতা।'
        : 'Working constructively with supervisors, co-authors, and cross-disciplinary research groups.',
    },
    {
      icon: Compass,
      title: isBn ? 'শিক্ষার সহজলভ্যতা' : 'Educational Accessibility',
      desc: isBn
        ? 'স্পষ্ট ব্যাখ্যা, স্বেচ্ছাসেবী শিক্ষাদান ও ভবিষ্যৎ রিসোর্সের মাধ্যমে শিক্ষার্থীদের সহায়তা করা।'
        : 'Supporting learners through clear explanations, community teaching, and accessible educational guidance.',
    },
  ];

  return (
    <>
      <PageMeta
        title="About Md Mobashir Reza"
        description="Academic biography and core values of Md Mobashir Reza, chemical engineering graduate and aspiring nanomaterials researcher."
      />

      <section className="page-banner">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <SectionHeader
            as="h1"
            kicker={t.about.kicker}
            title={t.about.title}
            subtitle={t.about.subtitle}
          />
        </div>
      </section>

      <section id="portrait" className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-4">
            <PortraitFrame showUploadHint />
            <div className="mt-6 pt-6 border-t border-[#DCE3EB] space-y-2.5 text-sm text-[#475569]">
              <p>
                <span className="font-semibold text-[#0B1F3A]">{isBn ? 'ডিগ্রি:' : 'Degree:'}</span>{' '}
                {PROFILE.degreeShort}
              </p>
              <p>
                <span className="font-semibold text-[#0B1F3A]">{isBn ? 'বিশ্ববিদ্যালয়:' : 'University:'}</span>{' '}
                {PROFILE.university}
              </p>
              <p>
                <span className="font-semibold text-[#0B1F3A]">{isBn ? 'নিবন্ধন:' : 'Registration:'}</span>{' '}
                {PROFILE.necOrg}, Reg. No. <span className="font-mono tabular-nums">{PROFILE.necNumber}</span>
              </p>
              <p className="pt-2 text-xs text-[#64748B] leading-relaxed">
                {isBn
                  ? 'নোট: LinkedIn থেকে সরাসরি ছবি সংগ্রহ করা সম্ভব না হওয়ায় এখানে নিরাপদ প্রতিস্থাপনযোগ্য প্লেসহোল্ডার রাখা হয়েছে। উপরে ক্লিক করে নিজের প্রকৃত হেডশট প্রিভিউ করতে পারবেন অথবা সোর্স কোডে যুক্ত করতে পারবেন।'
                  : 'Note: Because external profile photographs cannot be retrieved automatically, a dignified placeholder is shown. Attach your verified headshot above for immediate preview, or place it permanently in your public assets when hosting.'}
              </p>
            </div>
          </div>

          <div className="lg:col-span-8 space-y-5 text-[15px] sm:text-base leading-[1.75] text-[#334155]">
            {isBn ? (
              <>
                <p>
                  আমি মোঃ মোবাশ্বির রেজা, একজন কেমিক্যাল ইঞ্জিনিয়ারিং স্নাতক; আমার গবেষণার মূল আগ্রহ ন্যানোম্যাটেরিয়ালস সংশ্লেষণ, হাইড্রোজেন উৎপাদনের জন্য ক্যাটালিস্ট উন্নয়ন, ব্যাটারি ম্যাটেরিয়ালস এবং টেকসই শক্তি ও পরিবেশগত প্রযুক্তি।
                </p>
                <p>
                  আমি বাংলাদেশের ইসলামী বিশ্ববিদ্যালয় (কুষ্টিয়া) থেকে ফলিত রসায়ন ও কেমিক্যাল ইঞ্জিনিয়ারিংয়ে বি.এসসি. সম্পন্ন করেছি, যেখানে আমার সিজিপিএ ৩.৬৯/৪.০০ এবং ৪০ জন আন্তর্জাতিক শিক্ষার্থীর মধ্যে আমার অবস্থান দ্বিতীয়।
                </p>
                <p>
                  আমার একাডেমিক প্রশিক্ষণ রসায়ন, কেমিক্যাল ইঞ্জিনিয়ারিং, পদার্থবিজ্ঞান, ইলেকট্রোকেমিস্ট্রি, পলিমার রসায়ন এবং ন্যানোটেকনোলজিতে আমার আগ্রহকে সুদৃঢ় করেছে। বাংলাদেশ বিজ্ঞান ও শিল্প গবেষণা পরিষদে (BCSIR) গবেষণা সহায়তার অভিজ্ঞতা আমাকে ওয়েট-কেমিক্যাল সংশ্লেষণ, ন্যানোম্যাটেরিয়াল প্রস্তুতি, ল্যাবরেটরি পরিচালনা, ক্যারেক্টারাইজেশন এবং বৈজ্ঞানিক ডকুমেন্টেশনে হাতে-কলমে অভিজ্ঞতা দিয়েছে।
                </p>
                <p>
                  TiO₂, Cu₂O, CuS, γ-Al₂O₃, ZnO, CuO এবং GO/ZnO-ভিত্তিক ন্যানোস্ট্রাকচার (যার মধ্যে আমার স্নাতক ফটোক্যাটালিস্ট থিসিস অন্তর্ভুক্ত) নিয়ে কাজ করার অভিজ্ঞতা পদার্থের গঠন, অপটিক্যাল বৈশিষ্ট্য ও কার্যকরী কর্মক্ষমতার মধ্যকার সম্পর্ক বোঝার আগ্রহকে আরও গভীর করেছে।
                </p>
                <p>
                  গবেষণার পাশাপাশি শিক্ষাদান আমার পথচলার একটি গুরুত্বপূর্ণ অংশ। স্বেচ্ছাসেবী শিক্ষাদান, ব্যক্তিগত টিউটরিং এবং আনুষ্ঠানিক বিজ্ঞান শিক্ষাদানের অভিজ্ঞতা আমার যোগাযোগ দক্ষতা বাড়িয়েছে। আমার প্রধান লক্ষ্য উন্নত গবেষণা প্রশিক্ষণের মাধ্যমে পদার্থবিজ্ঞান ও ন্যানোটেকনোলজিতে দীর্ঘমেয়াদি ক্যারিয়ার গঠন করা। পাশাপাশি খণ্ডকালীন উদ্যোগ হিসেবে Education &amp; Research Hub গড়ে তোলার পরিকল্পনা রয়েছে।
                </p>
              </>
            ) : (
              <>
                <p>
                  I am Md Mobashir Reza, a chemical engineering graduate with a primary research focus on nanomaterials synthesis, catalyst development for hydrogen production, and advanced battery materials for sustainable energy and environmental technologies.
                </p>
                <p>
                  I completed my B.Sc. in Applied Chemistry and Chemical Engineering at Islamic University in Kushtia, Bangladesh, achieving a CGPA of 3.69/4.00 and ranking second among 40 international students.
                </p>
                <p>
                  My academic training developed my interest in chemistry, chemical engineering, materials science, electrochemistry, polymer chemistry, and nanotechnology. During my research experience at the Bangladesh Council of Scientific and Industrial Research (BCSIR), I gained hands-on experience supporting wet-chemical synthesis, nanomaterial preparation, laboratory operations, materials characterization, and scientific documentation.
                </p>
                <p>
                  Working across diverse nanostructures—including TiO₂-, Cu₂O-, CuS-, γ-Al₂O₃-, ZnO-, CuO-, and GO/ZnO-based nanomaterials alongside my undergraduate photocatalyst thesis—further strengthened my interest in understanding relationships between material structure, optical properties, and functional performance.
                </p>
                <p>
                  Alongside research, teaching has remained an important part of my journey. I have supported school students through voluntary teaching, private tutoring, and formal science teaching. These experiences have strengthened my communication skills and reinforced my belief in the importance of accessible education.
                </p>
                <p>
                  My primary ambition is to pursue advanced research training and build a long-term career in materials science and nanotechnology. I also plan to develop Education &amp; Research Hub as a part-time educational initiative to share knowledge about IELTS preparation, scholarship opportunities, academic planning, and research fundamentals.
                </p>
              </>
            )}

            <div className="pt-4 flex flex-wrap gap-3">
              <Link
                to="/academic-profile"
                className="px-4 py-2 text-sm font-medium text-white bg-[#0B1F3A] hover:bg-[#132D52] rounded-md transition-colors"
              >
                {t.nav.academicProfile}
              </Link>
              <Link
                to="/research-vision"
                className="px-4 py-2 text-sm font-medium text-[#0B1F3A] bg-white border border-[#CBD5E1] hover:border-[#0B1F3A] rounded-md transition-colors"
              >
                {t.nav.researchVision}
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-16">
        <SectionHeader title={t.about.valuesTitle} subtitle={t.about.valuesSubtitle} />
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {coreValues.map((val, idx) => {
            const Icon = val.icon;
            const accents = [
              { bar: 'bg-[#0D7A7A]', wrap: 'bg-[#E3F5F4] text-[#0D7A7A]' },
              { bar: 'bg-[#1D4E89]', wrap: 'bg-[#EBF2FA] text-[#1D4E89]' },
              { bar: 'bg-[#C89732]', wrap: 'bg-[#FBF3DF] text-[#9A6E18]' },
              { bar: 'bg-[#0F766E]', wrap: 'bg-[#E2F5F1] text-[#0F766E]' },
              { bar: 'bg-[#334E9B]', wrap: 'bg-[#EEF1FA] text-[#334E9B]' },
              { bar: 'bg-[#B45309]', wrap: 'bg-[#FEF3E6] text-[#B45309]' },
            ];
            const accent = accents[idx % accents.length];
            return (
              <div key={val.title} className="bg-white border border-[#D6E0EB] rounded-lg overflow-hidden card-lift">
                <div className={`h-1 w-full ${accent.bar}`} aria-hidden="true" />
                <div className="p-6">
                  <div className={`w-10 h-10 rounded-md flex items-center justify-center ${accent.wrap}`}>
                    <Icon className="w-5 h-5" strokeWidth={1.8} />
                  </div>
                  <h3 className="mt-3.5 text-base font-bold text-[#0B1F3A]">{val.title}</h3>
                  <p className="mt-2 text-sm text-[#475569] leading-relaxed">{val.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}
