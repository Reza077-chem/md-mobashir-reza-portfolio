import { Link } from 'react-router-dom';
import {
  BookOpen,
  Compass,
  ExternalLink,
  FlaskConical,
  Handshake,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { UI_COPY } from '../data/translations';
import { PROFILE } from '../data/portfolioData';
import { PageMeta } from '../components/PageMeta';
import { SectionHeader } from '../components/SectionHeader';
import { PortraitFrame } from '../components/PortraitFrame';

export function AboutPage() {
  const { language, isBn, isNe, pickText } = useLanguage();
  const t = UI_COPY[language];

  const coreValues = [
    {
      icon: Sparkles,
      image: '/images/value-scientific-curiosity.jpg',
      alt: 'Close-up nanomaterials crystal structure investigation representing scientific curiosity',
      title: pickText('Scientific Curiosity', 'বৈজ্ঞানিক কৌতূহল', 'वैज्ञानिक जिज्ञासा'),
      desc: pickText(
        'Investigating how atomic structure, surface chemistry, and interfaces govern real-world material performance.',
        'পারমাণবিক গঠন, পৃষ্ঠতল রসায়ন এবং ইন্টারফেস কীভাবে পদার্থের বাস্তব কার্যকারিতা নিয়ন্ত্রণ করে তা অনুসন্ধান করা।',
        'परमाणविक संरचना, सतह रसायन र इन्टरफेसले वास्तविक पदार्थको कार्यक्षमतालाई कसरी निर्धारण गर्छ भन्ने अनुसन्धान।',
      ),
      accentBar: 'bg-[#0D9488]',
      iconWrap: 'bg-[#F0FDFA] text-[#0F766E] border-[#99F6E4]',
    },
    {
      icon: ShieldCheck,
      image: '/images/value-academic-integrity.jpg',
      alt: 'Transparent laboratory notebook and verified data sheets representing academic integrity',
      title: pickText('Academic Integrity', 'একাডেমিক সততা', 'शैक्षिक इमानदारी'),
      desc: pickText(
        'Transparent data reporting, proper attribution, and clear boundaries between validated results and ongoing hypotheses.',
        'স্বচ্ছ তথ্য উপস্থাপন, সঠিক তথ্যসূত্র প্রদান এবং যাচাইকৃত ফলাফল ও চলমান অনুমানের মধ্যে স্পষ্ট পার্থক্য বজায় রাখা।',
        'पारदर्शी तथ्याङ्क प्रस्तुति, उचित सन्दर्भ र प्रमाणित नतिजा तथा जारी परिकल्पनाबीच स्पष्ट सीमा।',
      ),
      accentBar: 'bg-[#1E3A8A]',
      iconWrap: 'bg-[#EFF6FF] text-[#1E3A8A] border-[#BFDBFE]',
    },
    {
      icon: BookOpen,
      image: '/images/value-continuous-learning.jpg',
      alt: 'Researcher desk with materials science literature and analytical software representing continuous learning',
      title: pickText('Continuous Learning', 'নিরবচ্ছিন্ন শিক্ষা', 'निरन्तर सिकाइ'),
      desc: pickText(
        'Commitment to expanding experimental, analytical, and computational skills to tackle complex material questions.',
        'জটিল পদার্থবিজ্ঞান ও রসায়ন বিষয়ক সমস্যা সমাধানে পরীক্ষামূলক, বিশ্লেষণাত্মক এবং কম্পিউটেশনাল দক্ষতা সম্প্রসারণের অঙ্গীকার।',
        'जटिल पदार्थ विज्ञानका प्रश्न समाधान गर्न प्रयोगात्मक, विश्लेषणात्मक र कम्प्युटेसनल सीप विस्तार गर्ने प्रतिबद्धता।',
      ),
      accentBar: 'bg-[#0369A1]',
      iconWrap: 'bg-[#E0F2FE] text-[#0369A1] border-[#BAE6FD]',
    },
    {
      icon: FlaskConical,
      image: '/images/value-experimental-discipline.jpg',
      alt: 'Clean wet-chemistry laboratory preparation bench with safety equipment representing experimental discipline',
      title: pickText('Experimental Discipline', 'পরীক্ষামূলক শৃঙ্খলা', 'प्रयोगात्मक अनुशासन'),
      desc: pickText(
        'Careful wet-laboratory preparation, chemical safety, reproducible documentation, and methodological rigor.',
        'সতর্ক ওয়েট-ল্যাব প্রস্তুতি, রাসায়নিক নিরাপত্তা, পুনরাবৃত্তিযোগ্য ডকুমেন্টেশন এবং পদ্ধতিগত শৃঙ্খলা।',
        'सावधानीपूर्वक वेट-ल्याब तयारी, रासायनिक सुरक्षा, पुनःउत्पादनयोग्य अभिलेख र पद्धतिगत कडाइ।',
      ),
      accentBar: 'bg-[#0F766E]',
      iconWrap: 'bg-[#CCFBF1]/60 text-[#0F766E] border-[#99F6E4]',
    },
    {
      icon: Handshake,
      image: '/images/value-collaboration.jpg',
      alt: 'Cross-disciplinary researchers discussing results together representing collaboration',
      title: pickText('Collaboration', 'সহযোগিতা', 'सहकार्य'),
      desc: pickText(
        'Working constructively with supervisors, co-authors, and cross-disciplinary research groups.',
        'তত্ত্বাবধায়ক, সহ-লেখক এবং আন্তঃবিভাগীয় গবেষণা দলের সঙ্গে গঠনমূলকভাবে কাজ করা।',
        'पर्यवेक्षक, सह-लेखक र अन्तर-विषयक अनुसन्धान समूहहरूसँग रचनात्मक रूपमा सहकार्य गर्नु।',
      ),
      accentBar: 'bg-[#1D4ED8]',
      iconWrap: 'bg-[#EFF6FF] text-[#1D4ED8] border-[#BFDBFE]',
    },
    {
      icon: Compass,
      image: '/images/value-educational-accessibility.jpg',
      alt: 'Educator guiding students with clear diagrams and study materials representing educational accessibility',
      title: pickText('Educational Accessibility', 'শিক্ষার সহজলভ্যতা', 'शैक्षिक पहुँच'),
      desc: pickText(
        'Supporting learners through clear explanations, community teaching, and accessible educational guidance.',
        'স্পষ্ট ব্যাখ্যা, স্বেচ্ছাসেবী শিক্ষাদান এবং সহজলভ্য একাডেমিক দিকনির্দেশনার মাধ্যমে শিক্ষার্থীদের সহায়তা করা।',
        'स्पष्ट व्याख्या, सामुदायिक शिक्षण र सहज शैक्षिक मार्गदर्शनमार्फत विद्यार्थीहरूलाई सहयोग गर्नु।',
      ),
      accentBar: 'bg-[#B45309]',
      iconWrap: 'bg-[#FEF3C7] text-[#92400E] border-[#FDE68A]',
    },
  ];

  return (
    <>
      <PageMeta
        title="About Md Mobashir Reza"
        description="Academic biography, research values, and scholarly profiles of Md Mobashir Reza, chemical engineering graduate and aspiring nanomaterials researcher."
      />

      <section className="page-banner">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <SectionHeader
            as="h1"
            kicker={t.about.kicker}
            title={t.about.title}
            subtitle={t.about.subtitle}
          />
        </div>
      </section>

      <section id="portrait" className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-14 lg:pt-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-4">
            <PortraitFrame />
            <div className="mt-6 pt-6 border-t border-[#CBD5E1] space-y-2.5 text-sm text-[#334155]">
              <p>
                <span className="font-bold text-[#0F172A]">
                  {pickText('Degree:', 'ডিগ্রি:', 'उपाधि:')}
                </span>{' '}
                {PROFILE.degreeShort}
              </p>
              <p>
                <span className="font-bold text-[#0F172A]">
                  {pickText('University:', 'বিশ্ববিদ্যালয়:', 'विश्वविद्यालय:')}
                </span>{' '}
                {PROFILE.university}
              </p>
              <p>
                <span className="font-bold text-[#0F172A]">
                  {pickText('Registration:', 'নিবন্ধন:', 'दर्ता:')}
                </span>{' '}
                {PROFILE.necOrg}, Reg. No.{' '}
                <span className="font-mono font-semibold tabular-nums text-[#0F172A]">
                  {PROFILE.necNumber}
                </span>
              </p>
              <p className="pt-2 flex flex-wrap gap-2">
                <a
                  href={PROFILE.googleScholar}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#1E3A8A] bg-[#EFF6FF] hover:bg-[#DBEAFE] border border-[#BFDBFE] rounded-md transition-colors whitespace-nowrap"
                >
                  Google Scholar
                  <ExternalLink className="w-3 h-3" />
                </a>
                <a
                  href={PROFILE.researchGate}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#0F766E] bg-[#F0FDFA] hover:bg-[#CCFBF1] border border-[#99F6E4] rounded-md transition-colors whitespace-nowrap"
                >
                  ResearchGate
                  <ExternalLink className="w-3 h-3" />
                </a>
              </p>
            </div>
          </div>

          <div className="lg:col-span-8 space-y-5 text-[15px] sm:text-base leading-[1.78] text-[#1E293B]">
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
            ) : isNe ? (
              <>
                <p>
                  म मो. मोबशिर रेजा हुँ, एक केमिकल इन्जिनियरिङ स्नातक। मेरो मुख्य अनुसन्धान रुचि न्यानोमटेरियल्स संश्लेषण, हाइड्रोजन उत्पादनका लागि उत्प्रेरक (क्याटालिस्ट) विकास, ब्याट्री सामग्री तथा दिगो ऊर्जा र वातावरणीय प्रविधिमा केन्द्रित छ।
                </p>
                <p>
                  मैले बंगलादेशको इस्लामिक युनिभर्सिटी (कुष्टिया) बाट एप्लाइड केमिस्ट्री तथा केमिकल इन्जिनियरिङमा बी.एससी. सम्पन्न गरेको छु, जसमा मेरो CGPA ३.६९/४.०० रहेको छ र ४० जना अन्तर्राष्ट्रिय विद्यार्थीमध्ये म द्वितीय स्थानमा रहेँ।
                </p>
                <p>
                  मेरो शैक्षिक प्रशिक्षणले रसायन विज्ञान, केमिकल इन्जिनियरिङ, पदार्थ विज्ञान, इलेक्ट्रोकेमिस्ट्री, पोलिमर रसायन र न्यानोटेक्नोलोजीप्रतिको रुचिलाई बलियो बनायो। बंगलादेश विज्ञान तथा औद्योगिक अनुसन्धान परिषद् (BCSIR) मा अनुसन्धान सहायताको अनुभवले मलाई वेट-केमिकल संश्लेषण, न्यानोमटेरियल तयारी, प्रयोगशाला सञ्चालन, पदार्थ विश्लेषण र वैज्ञानिक अभिलेखनमा व्यावहारिक दक्षता प्रदान गर्यो।
                </p>
                <p>
                  TiO₂, Cu₂O, CuS, γ-Al₂O₃, ZnO, CuO र GO/ZnO-आधारित न्यानोसंरचनाहरू (मेरो स्नातक फोटोक्याटालिस्ट शोधपत्र सहित) मा काम गर्दा पदार्थको संरचना, अप्टिकल गुण र कार्यक्षमताबीचको सम्बन्ध बुझ्ने मेरो रुचि अझ गहिरियो।
                </p>
                <p>
                  अनुसन्धानसँगै शिक्षण मेरो यात्राको महत्वपूर्ण हिस्सा रहेको छ। स्वयंसेवी शिक्षण, निजी ट्यूटोरिङ र औपचारिक विज्ञान शिक्षणले मेरो संवाद सीप सुदृढ बनाएको छ। मेरो प्रमुख लक्ष्य उच्च अनुसन्धान तालिममार्फत पदार्थ विज्ञान र न्यानोटेक्नोलोजीमा दीर्घकालीन करियर निर्माण गर्नु हो, साथै अंशकालीन पहलका रूपमा Education &amp; Research Hub विकास गर्नु हो।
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
                className="px-4 py-2.5 text-sm font-semibold text-white bg-[#0F172A] hover:bg-[#1E3A8A] rounded-md transition-colors shadow-xs"
              >
                {t.nav.academicProfile}
              </Link>
              <Link
                to="/research-vision"
                className="px-4 py-2.5 text-sm font-semibold text-[#0F172A] bg-white border border-[#CBD5E1] hover:border-[#0D9488] rounded-md transition-colors"
              >
                {t.nav.researchVision}
              </Link>
              <Link
                to="/credentials"
                className="px-4 py-2.5 text-sm font-semibold text-[#0F766E] bg-[#F0FDFA] border border-[#99F6E4] hover:bg-[#CCFBF1] rounded-md transition-colors"
              >
                {t.nav.credentials}
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-16 lg:pt-20 pb-4">
        <SectionHeader
          kicker={pickText('Guiding Principles', 'মূল নীতিসমূহ', 'मार्गदर्शक सिद्धान्तहरू')}
          title={t.about.valuesTitle}
          subtitle={t.about.valuesSubtitle}
        />
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {coreValues.map((val) => {
            const Icon = val.icon;
            return (
              <article
                key={val.image}
                className="bg-white border border-[#E2E8F0] rounded-xl overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col card-lift"
              >
                <div className={`h-1 w-full ${val.accentBar}`} aria-hidden="true" />
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F1F5F9] border-b border-[#E2E8F0]">
                  <img
                    src={val.image}
                    alt={val.alt}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-9 h-9 rounded-lg border flex items-center justify-center shrink-0 ${val.iconWrap}`}
                    >
                      <Icon className="w-4 h-4" strokeWidth={2} />
                    </div>
                    <h3 className="text-base sm:text-lg font-bold text-[#0F172A] leading-snug">
                      {val.title}
                    </h3>
                  </div>
                  <p className="mt-3 text-sm sm:text-[15px] text-[#334155] leading-relaxed">
                    {val.desc}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </>
  );
}
