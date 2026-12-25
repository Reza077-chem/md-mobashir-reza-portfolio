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
import { usePortfolioAssets } from '../context/PortfolioAssetsContext';
import { UI_COPY } from '../data/translations';
import { ASSETS } from '../data/assets';
import { PROFILE, RECENT_UPDATES } from '../data/portfolioData';
import { PageMeta } from '../components/PageMeta';
import { SectionHeader } from '../components/SectionHeader';
import { AcademicImage } from '../components/AcademicImage';
import { PortraitFrame } from '../components/PortraitFrame';
import { ConnectForm } from '../components/ConnectForm';

export function HomePage() {
  const { language, isBn } = useLanguage();
  const { documents } = usePortfolioAssets();
  const t = UI_COPY[language];
  const cvDoc = documents['academic-cv'];

  const achievementCards = [
    {
      icon: GraduationCap,
      topBar: 'bg-[#1D4E89]',
      iconWrap: 'bg-[#EBF2FA] text-[#1D4E89]',
      labelColor: 'text-[#1D4E89]',
      label: isBn ? 'একাডেমিক উৎকর্ষ' : 'Academic Excellence',
      primary: '3.69 / 4.00',
      lines: isBn
        ? ['৪০ জন আন্তর্জাতিক শিক্ষার্থীর মধ্যে ২য়', 'একাডেমিক এক্সেলেন্স অ্যাওয়ার্ড']
        : ['Ranked 2nd among 40 international students', 'Academic Excellence Award'],
    },
    {
      icon: FlaskConical,
      topBar: 'bg-[#0D7A7A]',
      iconWrap: 'bg-[#E3F5F4] text-[#0D7A7A]',
      labelColor: 'text-[#0D7A7A]',
      label: isBn ? 'গবেষণা অভিজ্ঞতা' : 'Research Experience',
      primary: 'BCSIR',
      lines: isBn
        ? ['গবেষণা সহকারী (সিভি অনুযায়ী)', 'ন্যানোম্যাটেরিয়ালস ও ক্যারেক্টারাইজেশন']
        : ['Research Assistant (Rajshahi)', 'Wet-chemical synthesis & characterization'],
    },
    {
      icon: Award,
      topBar: 'bg-[#C89732]',
      iconWrap: 'bg-[#FBF3DF] text-[#9A6E18]',
      labelColor: 'text-[#9A6E18]',
      label: isBn ? 'গবেষণা আউটপুট' : 'Research Outputs',
      primary: '4 Items',
      lines: isBn
        ? ['প্রকাশিত ও পর্যালোচনাধীন গবেষণাপত্র', 'স্নাতক থিসিস ও পোস্টার উপস্থাপনা']
        : ['Published paper & manuscript under review', 'Undergraduate thesis & poster presentation'],
    },
    {
      icon: ShieldCheck,
      topBar: 'bg-[#0F766E]',
      iconWrap: 'bg-[#E2F5F1] text-[#0F766E]',
      labelColor: 'text-[#0F766E]',
      label: isBn ? 'পেশাগত নিবন্ধন' : 'Professional Registration',
      primary: `NEC ${PROFILE.necNumber}`,
      lines: isBn
        ? ['নিবন্ধিত প্রকৌশলী (কেমিক্যাল)', 'নেপাল ইঞ্জিনিয়ারিং কাউন্সিল']
        : ['Registered Chemical Engineer', 'Nepal Engineering Council'],
    },
    {
      icon: BookOpen,
      topBar: 'bg-[#334E9B]',
      iconWrap: 'bg-[#EEF1FA] text-[#334E9B]',
      labelColor: 'text-[#334E9B]',
      label: isBn ? 'শিক্ষাদান ও সেবা' : 'Teaching & Service',
      primary: isBn ? 'বিজ্ঞান শিক্ষক' : 'Educator',
      lines: isBn
        ? ['স্বেচ্ছাসেবী ও ব্যক্তিগত শিক্ষাদান', 'আনুষ্ঠানিক বিজ্ঞান শিক্ষাদান']
        : ['Voluntary community & private tutoring', 'Formal secondary science teaching'],
    },
  ];

  const focusCards = [
    {
      accentBar: 'from-[#0D7A7A] to-[#1D4E89]',
      linkColor: 'text-[#0D7A7A]',
      surface: 'bg-gradient-to-b from-white to-[#F2FAF9]',
      title: isBn ? 'হাইড্রোজেন উৎপাদনের ক্যাটালিস্ট' : 'Catalysts for Hydrogen Production',
      desc: isBn
        ? 'TiO₂, Cu₂O, CuS, γ-Al₂O₃, ZnO, CuO ও GO/ZnO ন্যানোস্ট্রাকচারের অভিজ্ঞতা থেকে সবুজ হাইড্রোজেন উৎপাদনের (HER / ওয়াটার স্প্লিটিং) ক্যাটালিস্ট উন্নয়ন।'
        : 'Designing heterojunction photocatalysts and electrocatalysts for solar and electrochemical hydrogen production (water splitting, HER, and OER).',
      img: ASSETS.photocatalysisConcept,
      alt: 'Conceptual illustration of photocatalytic semiconductor nanoparticles in aqueous solution under light.',
      caption: isBn ? 'ধারণাগত বৈজ্ঞানিক চিত্র' : 'Conceptual illustration',
      to: '/research-vision#catalysis',
    },
    {
      accentBar: 'from-[#C89732] to-[#B45309]',
      linkColor: 'text-[#9A6E18]',
      surface: 'bg-gradient-to-b from-white to-[#FCF8EE]',
      title: isBn ? 'ব্যাটারি ম্যাটেরিয়ালস ও শক্তি সঞ্চয়' : 'Battery Materials & Energy Storage',
      desc: isBn
        ? 'পরবর্তী প্রজন্মের লিথিয়াম-আয়ন ও সোডিয়াম-আয়ন ব্যাটারির জন্য ন্যানোস্ট্রাকচার্ড ইলেকট্রোড, অক্সাইড/সালফাইড/কার্বন কম্পোজিট ও ইন্টারফেস।'
        : 'Targeted graduate focus on nanostructured electrode materials, oxide/sulfide/carbon composites, and interfaces for Li-ion and Na-ion batteries.',
      img: ASSETS.energyMaterials,
      alt: 'Conceptual macro rendering of layered electrode sheets and crystalline thin-film material.',
      caption: isBn ? 'ধারণাগত বৈজ্ঞানিক চিত্র' : 'Conceptual illustration',
      to: '/research-vision#energy',
    },
    {
      accentBar: 'from-[#1D4E89] to-[#0F766E]',
      linkColor: 'text-[#1D4E89]',
      surface: 'bg-gradient-to-b from-white to-[#F1F6FC]',
      title: isBn ? 'পরিবেশগত পদার্থ ও পানি পরিশোধন' : 'Environmental Materials & Water Treatment',
      desc: isBn
        ? 'স্নাতক পর্যায়ের ফটোক্যাটালিসিস কাজের ধারাবাহিকতায় দূষক বিয়োজন, অ্যাডজরবেন্ট ও পানি পরিশোধন মেমব্রেন।'
        : 'Extending undergraduate photocatalysis toward pollutant degradation, nanomaterial adsorbents, and membrane technologies.',
      img: ASSETS.waterTreatment,
      alt: 'Conceptual rendering of a microporous nanofiltration polymer membrane surface with water droplets.',
      caption: isBn ? 'ধারণাগত বৈজ্ঞানিক চিত্র' : 'Conceptual illustration',
      to: '/research-vision#environmental-water',
    },
  ];

  const categoryColor: Record<string, string> = {
    Publication: 'text-[#0D7A7A]',
    Training: 'text-[#9A6E18]',
    'Poster Presentation': 'text-[#334E9B]',
    Education: 'text-[#1D4E89]',
  };

  return (
    <>
      <PageMeta
        title="Academic Portfolio & Materials Research"
        description="Academic portfolio of Md Mobashir Reza, Chemical Engineering graduate working with TiO₂-, Cu₂O-, CuS-, γ-Al₂O₃-, ZnO-, CuO-, and GO/ZnO-based nanomaterials, targeting hydrogen catalysts and battery materials."
      />

      {/* Luminous Academic Hero Section */}
      <section className="hero-backdrop border-b border-[#D6E0EB]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Left Column */}
            <div className="lg:col-span-7 flex flex-col justify-center">
              <div className="flex items-center gap-2.5">
                <span aria-hidden="true" className="inline-block w-7 h-[2.5px] rounded-full bg-gradient-to-r from-[#0D7A7A] to-[#C89732]" />
                <p className="text-xs font-semibold tracking-[0.04em] text-[#0D7A7A]">
                  {t.hero.kicker}
                </p>
              </div>
              <h1 className="mt-3 text-[clamp(2.25rem,4.3vw,3.6rem)] font-extrabold leading-[1.07] tracking-[-0.03em] text-[#0B1F3A] text-balance">
                {t.hero.headline}
              </h1>
              <p className="mt-3 text-base sm:text-[17px] font-semibold text-[#1D4E89] leading-snug">
                {t.hero.subheadline}
              </p>
              <p className="mt-5 text-[15px] sm:text-base leading-[1.72] text-[#334155] max-w-[62ch]">
                {t.hero.intro}
              </p>
              <p className="mt-4 text-xs sm:text-[13px] text-[#475569] leading-relaxed">
                <span className="font-semibold text-[#0B1F3A]">{t.hero.interestsLabel}:</span>{' '}
                {t.hero.interests}
              </p>

              {/* Action Buttons */}
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  to="/research-experience"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-[#0B1F3A] to-[#1D4E89] hover:from-[#102B50] hover:to-[#163F70] rounded-md shadow-sm transition-all whitespace-nowrap"
                >
                  {t.hero.btnResearch}
                  <ArrowRight className="w-4 h-4" strokeWidth={1.85} />
                </Link>
                <Link
                  to="/academic-profile"
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#0B1F3A] bg-white border border-[#C6D3E1] hover:border-[#0D7A7A] hover:text-[#0D7A7A] rounded-md transition-colors whitespace-nowrap"
                >
                  {t.hero.btnProfile}
                </Link>
                {cvDoc ? (
                  <a
                    href={cvDoc.url}
                    download={cvDoc.name}
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#0D7A7A] hover:bg-[#095454] rounded-md transition-colors whitespace-nowrap"
                  >
                    <Download className="w-4 h-4" strokeWidth={1.8} />
                    {isBn ? 'সিভি ডাউনলোড' : 'Download Academic CV'}
                  </a>
                ) : (
                  <Link
                    to="/credentials#documents"
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#0D7A7A] bg-[#E3F5F4] border border-[#B5DFDC] hover:bg-[#d3efed] rounded-md transition-colors whitespace-nowrap"
                  >
                    <FileText className="w-4 h-4" strokeWidth={1.8} />
                    {t.hero.btnCV}
                  </Link>
                )}
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
                <Link to="/research-vision" className="text-[#0D7A7A] hover:text-[#0B1F3A] font-medium underline underline-offset-4 decoration-[#0D7A7A]/50">
                  {t.hero.btnVision}
                </Link>
                <a
                  href={PROFILE.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#15803D] hover:text-[#166534] font-semibold whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4" strokeWidth={1.9} />
                  <span>{isBn ? 'WhatsApp' : 'WhatsApp'}</span>
                </a>
                <Link to="/contact" className="text-[#475569] hover:text-[#0B1F3A] font-medium underline underline-offset-4 decoration-[#CBD5E1]">
                  {t.hero.btnContact}
                </Link>
              </div>
            </div>

            {/* Right Column: Nanomaterials Visual + Replaceable Portrait Inset */}
            <div className="lg:col-span-5 flex flex-col justify-between">
              <div className="relative flex-1 min-h-[300px] rounded-xl overflow-hidden border border-[#C6D6E4] bg-[#0B1F3A] shadow-lg shadow-[#0B1F3A]/10">
                <img
                  src={ASSETS.heroLattice}
                  alt="Conceptual scientific 3D visualization of a layered semiconductor heterojunction crystal lattice."
                  className="w-full h-full object-cover"
                  loading="eager"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#081930]/90 via-[#0B1F3A]/20 to-transparent" />
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#14A3A3] via-[#C89732] to-[#1D4E89]" aria-hidden="true" />
                <div className="absolute bottom-4 left-4 right-4 flex items-end gap-4">
                  <PortraitFrame compact showUploadHint={false} />
                  <div className="pb-1 text-white">
                    <p className="text-sm font-bold leading-snug">{t.hero.headline}</p>
                    <p className="mt-0.5 text-xs text-slate-200 leading-snug">
                      {PROFILE.degreeShort}
                    </p>
                    <p className="mt-1 text-[11px] font-medium text-[#F5D993]">
                      NEC Reg. {PROFILE.necNumber} · {isBn ? 'বাংলাদেশ / নেপাল' : 'Bangladesh · Nepal'}
                    </p>
                  </div>
                </div>
              </div>
              <div className="mt-2.5 flex items-center justify-between gap-3 text-xs text-[#475569]">
                <span>{t.hero.imageCaption}</span>
                <Link to="/about#portrait" className="text-[#0D7A7A] font-medium hover:underline whitespace-nowrap shrink-0">
                  {isBn ? 'ছবি যুক্ত করুন' : 'Attach portrait'}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Academic Achievement Cards Row */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-14">
        <SectionHeader
          kicker={isBn ? 'যোগ্যতা ও অর্জন' : 'Highlights'}
          title={t.home.achievementsTitle}
          subtitle={t.home.achievementsSubtitle}
        />
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {achievementCards.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.label}
                className="bg-white border border-[#D6E0EB] rounded-lg overflow-hidden card-lift flex flex-col"
              >
                <div className={`h-1 w-full ${card.topBar}`} aria-hidden="true" />
                <div className="p-5 flex-1 flex flex-col">
                  <div className={`w-9 h-9 rounded-md flex items-center justify-center ${card.iconWrap}`}>
                    <Icon className="w-[18px] h-[18px]" strokeWidth={1.85} />
                  </div>
                  <p className={`mt-3 text-xs font-semibold ${card.labelColor}`}>{card.label}</p>
                  <p className="mt-1.5 font-display text-xl font-extrabold text-[#0B1F3A] tabular-nums">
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

      {/* Research Focus Areas */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-16">
        <SectionHeader
          kicker={isBn ? 'গবেষণার মূল ক্ষেত্র' : 'Scientific Themes'}
          title={t.home.focusTitle}
          subtitle={t.home.focusSubtitle}
        />
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          {focusCards.map((item) => (
            <article
              key={item.title}
              className={`${item.surface} border border-[#D6E0EB] rounded-lg overflow-hidden card-lift flex flex-col`}
            >
              <div className={`h-1 w-full bg-gradient-to-r ${item.accentBar}`} aria-hidden="true" />
              <div className="p-4 pb-0">
                <AcademicImage
                  src={item.img}
                  alt={item.alt}
                  aspectClassName="aspect-[4/3]"
                />
              </div>
              <div className="p-5 flex-1 flex flex-col">
                <p className="text-[11px] font-medium text-[#64748B]">{item.caption}</p>
                <h3 className="mt-1.5 text-lg font-bold text-[#0B1F3A] leading-snug">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm text-[#475569] leading-relaxed flex-1">
                  {item.desc}
                </p>
                <Link
                  to={item.to}
                  className={`mt-5 inline-flex items-center gap-1.5 text-sm font-semibold ${item.linkColor} hover:text-[#0B1F3A] transition-colors`}
                >
                  {t.home.exploreVision}
                  <ArrowRight className="w-4 h-4" strokeWidth={1.85} />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Personal Research Philosophy */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-16">
        <div className="relative overflow-hidden bg-gradient-to-br from-[#0B1F3A] via-[#133A63] to-[#0B6666] text-white rounded-xl px-6 py-10 sm:px-12 sm:py-14 shadow-lg shadow-[#0B1F3A]/15">
          <div aria-hidden="true" className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#C89732] via-[#2BB5AE] to-[#60A5FA]" />
          <p className="text-xs font-semibold tracking-[0.06em] text-[#F5D993]">
            {t.home.philosophyLabel}
          </p>
          <blockquote className="mt-4 font-display text-xl sm:text-2xl lg:text-[27px] font-semibold leading-[1.45] max-w-4xl text-balance">
            {t.home.philosophyQuote}
          </blockquote>
          <p className="mt-5 text-sm text-[#CFE9E7]">
            — {PROFILE.fullName}, {isBn ? 'কেমিক্যাল ইঞ্জিনিয়ারিং স্নাতক' : 'B.Sc. in Applied Chemistry & Chemical Engineering'}
          </p>
        </div>
      </section>

      {/* Recent Academic Updates */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <SectionHeader
            kicker={isBn ? 'সাম্প্রতিক কার্যক্রম' : 'Milestones'}
            title={t.home.updatesTitle}
            subtitle={t.home.updatesSubtitle}
          />
          <Link
            to="/publications"
            className="text-sm font-semibold text-[#0D7A7A] hover:text-[#0B1F3A] whitespace-nowrap shrink-0 underline underline-offset-4"
          >
            {isBn ? 'সকল প্রকাশনা দেখুন' : 'View all publications'}
          </Link>
        </div>

        <div className="mt-8 bg-white border border-[#D6E0EB] rounded-lg divide-y divide-[#EAF1F6] overflow-hidden">
          {RECENT_UPDATES.map((item) => (
            <Link
              key={item.title}
              to={item.link}
              className="group flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-5 py-4 hover:bg-[#F1F7FA] transition-colors"
            >
              <div>
                <p className="text-xs text-[#64748B] tabular-nums">
                  <span className={`font-semibold ${categoryColor[item.category] ?? 'text-[#0D7A7A]'}`}>
                    {item.category}
                  </span>
                  <span className="mx-2" aria-hidden="true">·</span>
                  <span>{item.date}</span>
                </p>
                <p className="mt-1 text-sm sm:text-[15px] font-medium text-[#0B1F3A] group-hover:text-[#0D7A7A] transition-colors">
                  {isBn ? item.titleBn : item.title}
                </p>
              </div>
              <ArrowRight className="w-4 h-4 text-[#94A3B8] group-hover:text-[#0D7A7A] shrink-0" />
            </Link>
          ))}
        </div>
      </section>

      {/* Secondary Initiative Teaser: Education & Research Hub */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-16">
        <div className="bg-gradient-to-br from-[#FBF4E4] via-[#F2F8F8] to-[#ECF3FB] border border-[#D6E0EB] rounded-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch card-lift">
          <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-center">
            <p className="text-xs font-semibold text-[#9A6E18]">{t.home.hubTeaserLabel}</p>
            <h2 className="mt-2 font-display text-2xl font-bold text-[#0B1F3A]">
              {t.home.hubTeaserTitle}
            </h2>
            <p className="mt-3 text-sm sm:text-[15px] leading-[1.68] text-[#334155] max-w-[60ch]">
              {t.home.hubTeaserDesc}
            </p>
            <p className="mt-3 text-xs text-[#475569]">
              {isBn
                ? 'বাংলাদেশি ও নেপালি শিক্ষার্থীদের জন্য · বাংলা ও ইংরেজি · শীঘ্রই আসছে'
                : 'Primary audience: Bangladeshi & Nepali learners · English & বাংলা · Coming Soon'}
            </p>
            <div className="mt-6">
              <Link
                to="/education-hub"
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#9A6E18] hover:bg-[#7E5911] rounded-md transition-colors"
              >
                {t.home.hubTeaserBtn}
                <ArrowRight className="w-4 h-4" strokeWidth={1.85} />
              </Link>
            </div>
          </div>
          <div className="lg:col-span-5 min-h-[220px] relative">
            <img
              src={ASSETS.eduHubDesk}
              alt="Calm academic study desk with open scientific notebook and hardcover book."
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* Connect With Me Section */}
      <section id="connect" className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-16 scroll-mt-24">
        <div className="bg-white border border-[#D6E0EB] rounded-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch shadow-sm">
          <div className="lg:col-span-5 bg-gradient-to-br from-[#0B1F3A] via-[#12355E] to-[#0D6B6B] text-white p-6 sm:p-10 flex flex-col justify-between space-y-6">
            <div>
              <SectionHeader
                tone="dark"
                kicker={isBn ? 'সরাসরি যোগাযোগ' : 'Connect With Me'}
                title={isBn ? 'গবেষণা বা শিক্ষামূলক আলোচনার জন্য যোগাযোগ করুন' : 'Start a Conversation'}
                subtitle={
                  isBn
                    ? 'MS/PhD তত্ত্বাবধান, গবেষণা সহযোগিতা, অথবা Education & Research Hub সম্পর্কে জানতে ফর্মটি পূরণ করে ইমেইল বা WhatsApp-এ পাঠান।'
                    : 'Fill out the form to send your enquiry directly via Email or WhatsApp regarding MS/PhD opportunities, research collaboration, or Education & Research Hub.'
                }
              />
            </div>

            <div className="space-y-4 pt-4 border-t border-white/15">
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={PROFILE.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#15803D] hover:bg-[#166534] rounded-md transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4" strokeWidth={1.9} />
                  {isBn ? 'WhatsApp-এ চ্যাট করুন' : 'Chat on WhatsApp'}
                </a>
                <span className="text-xs font-mono text-[#CFE9E7] tabular-nums">
                  {PROFILE.whatsappNumber}
                </span>
              </div>
              <p className="text-xs text-slate-200 leading-relaxed">
                Email:{' '}
                <a href={`mailto:${PROFILE.email}`} className="text-[#F5D993] hover:underline underline-offset-2">
                  {PROFILE.email}
                </a>
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 p-6 sm:p-10 bg-white">
            <ConnectForm compact />
          </div>
        </div>
      </section>

      {/* Central Message Band */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-14 text-center">
        <p className="font-display text-lg sm:text-xl font-bold text-[#0B1F3A] max-w-3xl mx-auto text-balance">
          “{t.home.centralMessage}”
        </p>
      </section>
    </>
  );
}
