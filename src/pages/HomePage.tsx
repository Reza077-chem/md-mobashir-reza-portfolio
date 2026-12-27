import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  BookOpen,
  Download,
  FileText,
  FlaskConical,
  GraduationCap,
  MessageCircle,
  ShieldCheck,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { usePortfolioManager } from '../context/PortfolioManagerContext';
import { UI_COPY } from '../data/translations';
import { ASSETS } from '../data/assets';
import { PROFILE, RECENT_UPDATES } from '../data/portfolioData';
import { PageMeta } from '../components/PageMeta';
import { SectionHeader } from '../components/SectionHeader';
import { AcademicImage } from '../components/AcademicImage';
import { PortraitFrame } from '../components/PortraitFrame';
import { ConnectForm } from '../components/ConnectForm';

export function HomePage() {
  const { language, isBn, isNe, pickText } = useLanguage();
  const { files } = usePortfolioManager();
  const t = UI_COPY[language];
  const cvDoc = files['academic-cv'];

  const achievementCards = [
    {
      icon: GraduationCap,
      topBar: 'bg-[#1E3A8A]',
      iconWrap: 'bg-[#EFF6FF] text-[#1E3A8A]',
      labelColor: 'text-[#1E3A8A]',
      label: pickText('Academic Excellence', 'একাডেমিক উৎকর্ষ', 'शैक्षिक उत्कृष्टता'),
      primary: '3.69 / 4.00',
      lines: isNe
        ? ['४० अन्तर्राष्ट्रिय विद्यार्थीमध्ये दोस्रो स्थान', 'शैक्षिक उत्कृष्टता पुरस्कार']
        : isBn
          ? ['৪০ জন আন্তর্জাতিক শিক্ষার্থীর মধ্যে ২য়', 'একাডেমিক এক্সেলেন্স অ্যাওয়ার্ড']
          : ['Ranked 2nd among 40 international students', 'Academic Excellence Award'],
    },
    {
      icon: FlaskConical,
      topBar: 'bg-[#0D9488]',
      iconWrap: 'bg-[#CCFBF1] text-[#0F766E]',
      labelColor: 'text-[#0F766E]',
      label: pickText('Research Experience', 'গবেষণা অভিজ্ঞতা', 'अनुसन्धान अनुभव'),
      primary: 'BCSIR',
      lines: isNe
        ? ['अनुसन्धान सहायक, राजशाही', 'वेट-केमिकल संश्लेषण र विश्लेषण']
        : isBn
          ? ['গবেষণা সহকারী, রাজশাহী', 'ন্যানোম্যাটেরিয়ালস ও ক্যারেক্টারাইজেশন']
          : ['Research Assistant, Rajshahi', 'Wet-chemical synthesis & characterization'],
    },
    {
      icon: Award,
      topBar: 'bg-[#0284C7]',
      iconWrap: 'bg-[#E0F2FE] text-[#0369A1]',
      labelColor: 'text-[#0369A1]',
      label: pickText('Research Outputs', 'গবেষণা আউটপুট', 'अनुसन्धान प्रकाशन'),
      primary: '4 Works',
      lines: isNe
        ? ['प्रकाशित लेख र समीक्षाधीन पाण्डुलिपि', 'स्नातक शोधपत्र र पोस्टर प्रस्तुति']
        : isBn
          ? ['প্রকাশিত ও পর্যালোচনাধীন গবেষণাপত্র', 'স্নাতক থিসিস ও পোস্টার উপস্থাপনা']
          : ['Published paper & manuscript under review', 'Undergraduate thesis & poster presentation'],
    },
    {
      icon: ShieldCheck,
      topBar: 'bg-[#0F766E]',
      iconWrap: 'bg-[#CCFBF1] text-[#0F766E]',
      labelColor: 'text-[#0F766E]',
      label: pickText('Professional License', 'পেশাগত নিবন্ধন', 'व्यावसायिक इजाजतपत्र'),
      primary: `NEC ${PROFILE.necNumber}`,
      lines: isNe
        ? ['दर्ता प्राप्त केमिकल इन्जिनियर', 'नेपाल इन्जिनियरिङ परिषद्']
        : isBn
          ? ['নিবন্ধিত প্রকৌশলী (কেমিক্যাল)', 'নেপাল ইঞ্জিনিয়ারিং কাউন্সিল']
          : ['Registered Chemical Engineer', 'Nepal Engineering Council'],
    },
    {
      icon: BookOpen,
      topBar: 'bg-[#0F172A]',
      iconWrap: 'bg-[#F1F5F9] text-[#0F172A]',
      labelColor: 'text-[#0F172A]',
      label: pickText('Teaching & Service', 'শিক্ষাদান ও সেবা', 'शिक्षण र सेवा'),
      primary: pickText('Educator', 'বিজ্ঞান শিক্ষক', 'शिक्षक'),
      lines: isNe
        ? ['स्वयंसेवी र निजी ट्युशन', 'औपचारिक विज्ञान शिक्षण अनुभव']
        : isBn
          ? ['স্বেচ্ছাসেবী ও ব্যক্তিগত শিক্ষাদান', 'আনুষ্ঠানিক বিজ্ঞান শিক্ষাদান']
          : ['Voluntary community & private tutoring', 'Formal secondary science teaching'],
    },
  ];

  // Ordered strictly: 1st Battery Materials -> 2nd Hydrogen Production -> 3rd Environmental Water Treatment
  const focusCards = [
    {
      accentBar: 'from-[#1E3A8A] to-[#0284C7]',
      linkColor: 'text-[#0369A1]',
      title: pickText(
        'Battery Materials & Electrochemical Energy Storage',
        'ব্যাটারি ম্যাটেরিয়ালস ও শক্তি সঞ্চয়',
        'ब्याट्री सामग्री र विद्युत-रासायनिक ऊर्जा भण्डारण'
      ),
      desc: pickText(
        'Nanostructured electrode architectures, oxide/sulfide/carbon composites, and stable interfaces for next-generation Li-ion and Na-ion batteries.',
        'পরবর্তী প্রজন্মের লিথিয়াম-আয়ন ও সোডিয়াম-আয়ন ব্যাটারির জন্য ন্যানোস্ট্রাকচার্ড ইলেকট্রোড, অক্সাইড/সালফাইড/কার্বন কম্পোজিট এবং স্থিতিশীল ইন্টারফেস উন্নয়ন।',
        'आगामी पुस्ताका Li-ion र Na-ion ब्याट्रीका लागि न्यानोसंरचित इलेक्ट्रोड, अक्साइड/सल्फाइड/कार्बन कम्पोजिट र स्थिर इन्टरफेस विकास।'
      ),
      img: ASSETS.energyMaterials,
      alt: 'Layered electrode sheets and crystalline thin-film functional energy storage materials.',
      to: '/research-vision#energy',
    },
    {
      accentBar: 'from-[#0D9488] to-[#0F766E]',
      linkColor: 'text-[#0F766E]',
      title: pickText(
        'Catalyst Development for Hydrogen Production',
        'হাইড্রোজেন উৎপাদনের ক্যাটালিস্ট',
        'हाइड्रोजन उत्पादनका लागि उत्प्रेरक विकास'
      ),
      desc: pickText(
        'Heterojunction photocatalysts and electrocatalysts for solar and electrochemical hydrogen production (water splitting, HER, and OER).',
        'TiO₂, Cu₂O, CuS, γ-Al₂O₃, ZnO ও GO/ZnO ন্যানোস্ট্রাকচারের অভিজ্ঞতা থেকে সবুজ হাইড্রোজেন উৎপাদনের (HER / OER / ওয়াটার স্প্লিটিং) ক্যাটালিস্ট উন্নয়ন।',
        'हरित हाइड्रोजन उत्पादन (वाटर स्प्लिटिङ, HER र OER) का लागि हेटेरो जङ्क्सन फोटोक्याटालिस्ट तथा इलेक्ट्रोक्स्याटालिस्ट विकास।'
      ),
      img: ASSETS.photocatalysisConcept,
      alt: 'Photocatalytic semiconductor nanoparticles illuminated in aqueous medium.',
      to: '/research-vision#catalysis',
    },
    {
      accentBar: 'from-[#0284C7] to-[#0D9488]',
      linkColor: 'text-[#0284C7]',
      title: pickText(
        'Environmental Materials & Water Treatment',
        'পরিবেশগত পদার্থ ও পানি পরিশোধন',
        'वातावरणीय सामग्री र पानी शुद्धीकरण'
      ),
      desc: pickText(
        'Extending metal oxide, sulfide, and composite nanomaterials toward pollutant degradation, adsorbents, and membrane technologies.',
        'TiO₂, Cu₂O, CuS, ZnO ও GO/ZnO ন্যানোকম্পোজিটকে দূষক বিয়োজন, অ্যাডজরবেন্ট ও সৌর-চালিত পানি পরিশোধন মেমব্রেনে সম্প্রসারণ।',
        'प्रदूषक विघटन, एड्जर्बेन्ट र मेम्ब्रेन प्रविधिहरूका लागि मेटल अक्साइड, सल्फाइड र कम्पोजिट न्यानोम्याटेरियल्सको विस्तार।'
      ),
      img: ASSETS.waterTreatment,
      alt: 'Microporous nanofiltration polymer membrane surface with purified water droplets.',
      to: '/research-vision#environmental-water',
    },
  ];

  const categoryColor: Record<string, string> = {
    Publication: 'text-[#0F766E]',
    Training: 'text-[#0369A1]',
    'Poster Presentation': 'text-[#1E3A8A]',
    Education: 'text-[#0F172A]',
  };

  return (
    <>
      <PageMeta
        title="Md Mobashir Reza | Portfolio"
        description="Academic portfolio of Md Mobashir Reza, Chemical Engineering graduate focusing on battery materials, catalysts for hydrogen production, and nanomaterials synthesis."
      />

      {/* Hero Section */}
      <section className="hero-backdrop border-b border-[#E2E8F0]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-center">
              <div className="flex items-center gap-2.5">
                <span aria-hidden="true" className="inline-block w-8 h-[3px] rounded-full bg-[#0D9488]" />
                <p className="text-xs font-semibold uppercase tracking-[0.06em] text-[#0D9488]">
                  {t.hero.kicker}
                </p>
              </div>
              <h1 className="mt-3.5 text-[clamp(2.375rem,4.4vw,3.25rem)] font-bold leading-[1.08] tracking-[-0.025em] text-[#0F172A] text-balance">
                {t.hero.headline}
              </h1>
              <p className="mt-3 text-base sm:text-[18px] font-semibold text-[#1E3A8A] leading-snug">
                {t.hero.subheadline}
              </p>
              <p className="mt-5 text-base leading-[1.65] text-[#334155] max-w-[62ch]">
                {t.hero.intro}
              </p>
              <p className="mt-4 text-sm text-[#475569] leading-relaxed">
                <span className="font-semibold text-[#0F172A]">{t.hero.interestsLabel}:</span>{' '}
                {t.hero.interests}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  to="/research-experience"
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#0F172A] hover:bg-[#1E3A8A] rounded-md shadow-xs transition-colors whitespace-nowrap"
                >
                  {t.hero.btnResearch}
                  <ArrowRight className="w-4 h-4" strokeWidth={2} />
                </Link>
                <Link
                  to="/academic-profile"
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#0F172A] bg-white border border-[#CBD5E1] hover:border-[#0D9488] hover:text-[#0F766E] rounded-md transition-colors whitespace-nowrap"
                >
                  {t.hero.btnProfile}
                </Link>
                {cvDoc ? (
                  <a
                    href={cvDoc.dataUrl}
                    download={cvDoc.name}
                    className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#0D9488] hover:bg-[#0F766E] rounded-md transition-colors whitespace-nowrap"
                  >
                    <Download className="w-4 h-4" strokeWidth={1.9} />
                    {pickText('Download Academic CV', 'সিভি ডাউনলোড', 'शैक्षिक सीभी डाउनलोड')}
                  </a>
                ) : (
                  <Link
                    to="/credentials#documents"
                    className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#0F766E] bg-[#CCFBF1] border border-[#99F6E4] hover:bg-[#99F6E4]/80 rounded-md transition-colors whitespace-nowrap"
                  >
                    <FileText className="w-4 h-4" strokeWidth={1.9} />
                    {t.hero.btnCV}
                  </Link>
                )}
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
                <Link to="/research-vision" className="text-[#0284C7] hover:text-[#0F172A] font-semibold underline underline-offset-4 decoration-[#0284C7]/40">
                  {t.hero.btnVision}
                </Link>
                <a
                  href={PROFILE.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#0F766E] hover:text-[#0F172A] font-semibold whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4" strokeWidth={1.9} />
                  <span>WhatsApp</span>
                </a>
                <Link to="/contact" className="text-[#334155] hover:text-[#0F172A] font-medium underline underline-offset-4 decoration-[#CBD5E1]">
                  {t.hero.btnContact}
                </Link>
              </div>
            </div>

            {/* Right Column Visual */}
            <div className="lg:col-span-5 flex flex-col justify-between">
              <div className="relative flex-1 min-h-[320px] rounded-xl overflow-hidden border border-[#E2E8F0] bg-[#0F172A] shadow-lg shadow-[#0F172A]/10">
                <img
                  src={ASSETS.heroLattice}
                  alt="Layered semiconductor heterojunction crystal lattice visualization."
                  className="w-full h-full object-cover"
                  loading="eager"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-slate-950/75 to-transparent" />
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#0D9488] via-[#0284C7] to-[#1E3A8A]" aria-hidden="true" />
                <div className="absolute bottom-0 left-0 right-0 p-5 pt-10 flex items-end gap-4 bg-gradient-to-t from-slate-950/95 via-slate-950/80 to-transparent">
                  <PortraitFrame compact showEditControls={false} />
                  <div className="pb-1 text-white drop-shadow-sm">
                    <p className="text-base font-bold leading-snug text-white">{t.hero.headline}</p>
                    <p className="mt-0.5 text-xs font-medium text-slate-100 leading-snug">
                      {pickText(
                        PROFILE.degreeShort,
                        'বি.এসসি. ইন অ্যাপ্লায়েড কেমিস্ট্রি অ্যান্ড কেমিক্যাল ইঞ্জিনিয়ারিং',
                        'बी.एससी. इन एप्लाइड केमिस्ट्री एण्ड केमिकल इन्जिनियरिङ',
                      )}
                    </p>
                    <p className="mt-1 text-xs font-semibold text-[#5EEAD4]">
                      NEC Reg. {PROFILE.necNumber} · {pickText('Bangladesh · Nepal', 'বাংলাদেশ · নেপাল', 'बङ्गलादेश · नेपाल')}
                    </p>
                  </div>
                </div>
              </div>
              <p className="mt-2.5 text-xs text-[#475569]">{t.hero.imageCaption}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Academic Snapshot Row */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-16 lg:pt-20">
        <SectionHeader
          kicker={pickText('Highlights', 'যোগ্যতা ও অর্জন', 'मुख्य उपलब्धिहरू')}
          title={t.home.achievementsTitle}
          subtitle={t.home.achievementsSubtitle}
        />
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {achievementCards.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.label}
                className="bg-white border border-[#E2E8F0] rounded-xl overflow-hidden card-lift flex flex-col"
              >
                <div className={`h-1 w-full ${card.topBar}`} aria-hidden="true" />
                <div className="p-6 flex-1 flex flex-col">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${card.iconWrap}`}>
                    <Icon className="w-5 h-5" strokeWidth={1.85} />
                  </div>
                  <p className={`mt-3.5 text-xs font-bold ${card.labelColor}`}>{card.label}</p>
                  <p className="mt-1.5 font-display text-xl font-bold text-[#0F172A] tabular-nums">
                    {card.primary}
                  </p>
                  <div className="mt-2 space-y-1 text-xs text-[#475569] leading-relaxed">
                    {card.lines.map((line) => (
                      <p key={line}>{line}</p>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Research Focus Areas — 1st Battery, 2nd Hydrogen, 3rd Water */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-16 lg:pt-20">
        <SectionHeader
          kicker={pickText('Research Interests', 'গবেষণার মূল ক্ষেত্র', 'अनुसन्धान क्षेत्रहरू')}
          title={t.home.focusTitle}
          subtitle={t.home.focusSubtitle}
        />
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          {focusCards.map((item) => (
            <article
              key={item.title}
              className="bg-white border border-[#E2E8F0] rounded-xl overflow-hidden card-lift flex flex-col"
            >
              <div className={`h-1 w-full bg-gradient-to-r ${item.accentBar}`} aria-hidden="true" />
              <div className="p-5 pb-0">
                <AcademicImage src={item.img} alt={item.alt} aspectClassName="aspect-[4/3]" />
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <h3 className="text-[19px] font-bold text-[#0F172A] leading-snug">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-base text-[#334155] leading-relaxed flex-1">
                  {item.desc}
                </p>
                <Link
                  to={item.to}
                  className={`mt-5 inline-flex items-center gap-1.5 text-sm font-semibold ${item.linkColor} hover:text-[#0F172A] transition-colors`}
                >
                  {t.home.exploreVision}
                  <ArrowRight className="w-4 h-4" strokeWidth={1.9} />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Personal Research Philosophy */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-16 lg:pt-20">
        <div className="relative overflow-hidden bg-gradient-to-br from-[#0F172A] via-[#1E3A8A] to-[#0F766E] text-white rounded-xl px-7 py-12 sm:px-12 sm:py-16 shadow-lg shadow-[#0F172A]/15">
          <div aria-hidden="true" className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#0D9488] via-[#38BDF8] to-[#1E3A8A]" />
          <p className="text-xs font-bold uppercase tracking-[0.06em] text-[#5EEAD4]">
            {t.home.philosophyLabel}
          </p>
          <blockquote className="mt-4 font-display text-xl sm:text-2xl lg:text-[28px] font-semibold leading-[1.42] max-w-4xl text-balance text-white">
            {t.home.philosophyQuote}
          </blockquote>
          <p className="mt-5 text-sm font-medium text-slate-200">
            — {isNe ? PROFILE.fullNameNe : isBn ? PROFILE.fullNameBn : PROFILE.fullName},{' '}
            {pickText(
              'B.Sc. in Applied Chemistry & Chemical Engineering',
              'কেমিক্যাল ইঞ্জিনিয়ারিং স্নাতক',
              'एप्लाइड केमिस्ट्री एण्ड केमिकल इन्जिनियरिङ स्नातक'
            )}
          </p>
        </div>
      </section>

      {/* Recent Academic Updates */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-16 lg:pt-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <SectionHeader
            kicker={pickText('Milestones', 'সাম্প্রতিক কার্যক্রম', 'प्रमुख कोशेढुङ्गाहरू')}
            title={t.home.updatesTitle}
            subtitle={t.home.updatesSubtitle}
          />
          <Link
            to="/publications"
            className="text-sm font-semibold text-[#0284C7] hover:text-[#0F172A] whitespace-nowrap shrink-0 underline underline-offset-4"
          >
            {pickText('View all publications', 'সকল প্রকাশনা দেখুন', 'सबै प्रकाशन हेर्नुहोस्')}
          </Link>
        </div>

        <div className="mt-8 bg-white border border-[#E2E8F0] rounded-xl divide-y divide-[#F1F5F9] overflow-hidden">
          {RECENT_UPDATES.map((item) => (
            <Link
              key={item.id}
              to={item.link}
              className="group flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-6 py-5 hover:bg-[#F8FAFC] transition-colors"
            >
              <div>
                <p className="text-xs font-medium text-[#475569] tabular-nums">
                  <span className={`font-semibold ${categoryColor[item.category] ?? 'text-[#0F766E]'}`}>
                    {item.category}
                  </span>
                  <span className="mx-2" aria-hidden="true">·</span>
                  <span>{item.date}</span>
                </p>
                <p className="mt-1 text-base font-semibold text-[#0F172A] group-hover:text-[#0D9488] transition-colors">
                  {isBn ? item.titleBn : item.title}
                </p>
              </div>
              <ArrowRight className="w-4 h-4 text-[#334155] group-hover:text-[#0D9488] shrink-0" />
            </Link>
          ))}
        </div>
      </section>

      {/* Education & Research Hub Teaser */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-16 lg:pt-20">
        <div className="bg-white border border-[#E2E8F0] rounded-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch card-lift">
          <div className="lg:col-span-7 p-7 sm:p-10 flex flex-col justify-center">
            <p className="text-xs font-bold uppercase tracking-wider text-[#0284C7]">
              {t.home.hubTeaserLabel}
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-[28px] font-bold text-[#0F172A]">
              {t.home.hubTeaserTitle}
            </h2>
            <p className="mt-3 text-base leading-[1.65] text-[#334155] max-w-[60ch]">
              {t.home.hubTeaserDesc}
            </p>
            <p className="mt-3 text-sm text-[#475569]">
              {pickText(
                'Serving Bangladeshi, Nepali, and international learners · English, বাংলা & नेपाली',
                'বাংলাদেশি ও নেপালি শিক্ষার্থীদের জন্য · বাংলা, ইংরেজি ও নেপালি',
                'नेपाली, बङ्गलादेशी र अन्तर्राष्ट्रिय विद्यार्थीहरूका लागि · नेपाली, বাংলা र English'
              )}
            </p>
            <div className="mt-6">
              <Link
                to="/education-hub"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#1E3A8A] hover:bg-[#0F172A] rounded-md transition-colors"
              >
                {t.home.hubTeaserBtn}
                <ArrowRight className="w-4 h-4" strokeWidth={1.9} />
              </Link>
            </div>
          </div>
          <div className="lg:col-span-5 min-h-[240px] relative">
            <img
              src={ASSETS.eduHubDesk}
              alt="Academic study desk with open scientific notebook and textbook."
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* Connect With Me Section */}
      <section id="connect" className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-16 lg:pt-20 scroll-mt-24">
        <div className="bg-white border border-[#E2E8F0] rounded-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch shadow-xs">
          <div className="lg:col-span-5 bg-gradient-to-br from-[#0F172A] via-[#1E3A8A] to-[#0D9488] text-white p-7 sm:p-10 flex flex-col justify-between gap-6">
            <SectionHeader
              tone="dark"
              kicker={pickText('Connect With Me', 'সরাসরি যোগাযোগ', 'प्रत्यक्ष सम्पर्क')}
              title={pickText(
                'Start a Conversation',
                'গবেষণা বা শিক্ষামূলক আলোচনার জন্য যোগাযোগ করুন',
                'कुराकानी सुरु गर्नुहोस्'
              )}
              subtitle={pickText(
                'Fill out the form to send your enquiry directly via Email or WhatsApp regarding MS/PhD opportunities, research collaboration, or Education & Research Hub.',
                'MS/PhD তত্ত্বাবধান, গবেষণা সহযোগিতা, অথবা Education & Research Hub সম্পর্কে জানতে ফর্মটি পূরণ করে ইমেইল বা WhatsApp-এ পাঠান।',
                'MS/PhD अवसर, अनुसन्धान सहकार्य वा Education & Research Hub सम्बन्धी जानकारीका लागि फारम भरेर सिधै इमेल वा WhatsApp मा पठाउनुहोस्।'
              )}
            />

            <figure className="rounded-xl overflow-hidden border border-white/15 shadow-md bg-[#0F172A]/40">
              <div className="aspect-[16/9] w-full overflow-hidden">
                <img
                  src="/assets/aistudio/Research_Guidance_in_Action_1ca22a00.png"
                  alt="Md Mobashir Reza providing research and academic guidance during a mentoring session."
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </figure>

            <div className="space-y-4 pt-5 border-t border-white/15">
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={PROFILE.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#15803D] hover:bg-[#166534] rounded-md transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4" strokeWidth={1.9} />
                  {pickText('Chat on WhatsApp', 'WhatsApp-এ চ্যাট করুন', 'WhatsApp मा सन्देश पठाउनुहोस्')}
                </a>
                <span className="text-xs font-mono text-slate-200 tabular-nums">
                  {PROFILE.whatsappNumber}
                </span>
              </div>
              <p className="text-xs text-slate-200 leading-relaxed">
                Email:{' '}
                <a href={`mailto:${PROFILE.email}`} className="text-[#5EEAD4] hover:underline underline-offset-2">
                  {PROFILE.email}
                </a>
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 p-7 sm:p-10 bg-white">
            <ConnectForm compact />
          </div>
        </div>
      </section>

      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-14 text-center">
        <p className="font-display text-lg sm:text-xl font-bold text-[#0F172A] max-w-3xl mx-auto text-balance">
          “{t.home.centralMessage}”
        </p>
      </section>
    </>
  );
}
