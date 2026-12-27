import { useLanguage } from '../context/LanguageContext';
import { UI_COPY } from '../data/translations';
import { ASSETS } from '../data/assets';
import { RESEARCH_DIRECTIONS, ROADMAP_STAGES } from '../data/portfolioData';
import { PageMeta } from '../components/PageMeta';
import { SectionHeader } from '../components/SectionHeader';
import { AcademicImage } from '../components/AcademicImage';

export function ResearchVisionPage() {
  const { language, isBn, isNe, pickText } = useLanguage();
  const t = UI_COPY[language];

  const primaryDirs = RESEARCH_DIRECTIONS.filter((d) => d.tier === 'primary');
  const interDirs = RESEARCH_DIRECTIONS.filter((d) => d.tier === 'interdisciplinary');

  const dirImageMap: Record<
    string,
    { src: string; alt: string; caption: string; captionBn: string; captionNe: string }
  > = {
    energy: {
      src: '/images/battery-architecture.png',
      alt: 'Layered cathode and anode architecture with solid-state electrolyte interface for Li⁺/Na⁺ ion transport.',
      caption: 'Layered cathode/anode architecture and solid-state electrolyte interface for Li⁺/Na⁺ ion transport.',
      captionBn: 'Li⁺/Na⁺ আয়ন পরিবহনের জন্য স্তরযুক্ত ক্যাথোড/অ্যানোড কাঠামো ও সলিড-স্টেট ইলেকট্রোলাইট ইন্টারফেস।',
      captionNe: 'Li⁺/Na⁺ आयन प्रवाहका लागि स्तरीय क्याथोड/एनोड संरचना र सोलिड-स्टेट इलेक्ट्रोलाइट इन्टरफेस।',
    },
    catalysis: {
      src: ASSETS.photocatalysisConcept,
      alt: 'Photocatalytic semiconductor nanoparticles dispersed in aqueous media under solar illumination.',
      caption: 'Semiconductor photocatalyst nanostructures for hydrogen evolution.',
      captionBn: 'হাইড্রোজেন উৎপাদনের জন্য সেমিকন্ডাক্টর ফটোক্যাটালিস্ট ন্যানোস্ট্রাকচার।',
      captionNe: 'हाइड्रोजन उत्पादनका लागि सेमिकन्डक्टर फोटोक्याटालिस्ट न्यानोसंरचनाहरू।',
    },
    'environmental-water': {
      src: ASSETS.waterTreatment,
      alt: 'Microporous nanofiltration membrane surface interacting with clean water droplets.',
      caption: 'Microporous nanocomposite membrane surface for water purification.',
      captionBn: 'পানি পরিশোধনের জন্য মাইক্রোপোরাস ন্যানোকম্পোজিট মেমব্রেন পৃষ্ঠ।',
      captionNe: 'पानी शुद्धीकरणका लागि माइक्रोपोरस न्यानोकम्पोजिट मेम्ब्रेन सतह।',
    },
  };

  return (
    <>
      <PageMeta
        title="Research Vision — Battery Materials, Hydrogen Catalysis & Nanotechnology"
        description="Long-term research vision of Md Mobashir Reza leading with battery materials, green hydrogen production catalysts, and sustainable environmental nanomaterials."
      />

      <section className="page-banner">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <SectionHeader
            as="h1"
            kicker={t.vision.kicker}
            title={t.vision.title}
            subtitle={t.vision.subtitle}
          />
        </div>
      </section>

      {/* Core Vision Narrative — Battery Materials FIRST, then Green Hydrogen Catalysts */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-14 lg:pt-16">
        <div className="bg-white border border-[#E2E8F0] rounded-xl p-7 sm:p-10 space-y-5 text-base leading-[1.7] text-[#334155] shadow-xs">
          <p>
            My long-term ambition is to become a skilled and independent researcher through advanced postgraduate education (MS or PhD), focusing primarily on{' '}
            <strong className="font-semibold text-[#0F172A]">
              next-generation battery materials for electrochemical energy storage
            </strong>{' '}
            and{' '}
            <strong className="font-semibold text-[#0F172A]">
              functional catalysts for green hydrogen production
            </strong>
            .
          </p>
          <p>
            My academic training in Applied Chemistry and Chemical Engineering, undergraduate thesis, and wet-chemical nanomaterials experience at BCSIR—spanning TiO₂-, Cu₂O-, CuS-, γ-Al₂O₃-, ZnO-, and GO/ZnO-based nanostructures—provide a solid practical foundation for investigating how crystal structure, morphology, defect chemistry, and interfacial charge transfer govern electrochemical and catalytic performance.
          </p>
          <p>
            Building directly on this synthesis and characterization background, I aim to advance my experimental capabilities in lithium-ion and sodium-ion battery electrode architectures, stable electrode–electrolyte interfaces, and photocatalytic/electrocatalytic water splitting (HER and OER) through structured graduate supervision and interdisciplinary laboratory collaboration.
          </p>
        </div>
      </section>

      {/* Primary Research Directions: Battery, Hydrogen, Environmental */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-16 lg:pt-20">
        <SectionHeader
          kicker={pickText('Core Research Areas', 'মূল গবেষণার ক্ষেত্রসমূহ', 'मुख्य अनुसन्धान क्षेत्रहरू')}
          title={t.vision.primaryTitle}
        />
        <div className="mt-10 space-y-8">
          {primaryDirs.map((dir) => {
            const media = dirImageMap[dir.id];
            return (
              <article
                key={dir.id}
                id={dir.id}
                className="bg-white border border-[#E2E8F0] rounded-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch shadow-xs hover:shadow-md transition-all scroll-mt-24"
              >
                <div className="lg:col-span-7 p-7 sm:p-9 flex flex-col justify-center">
                  <h3 className="text-2xl font-bold text-[#0F172A] leading-snug">
                    {isNe ? (dir.titleNe ?? dir.title) : isBn ? dir.titleBn : dir.title}
                  </h3>
                  <p className="mt-3.5 text-base leading-[1.65] text-[#334155]">
                    {isNe ? (dir.descriptionNe ?? dir.description) : isBn ? dir.descriptionBn : dir.description}
                  </p>
                  <ul className="mt-6 pt-5 border-t border-[#E2E8F0] grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 text-sm text-[#334155] list-disc pl-5">
                    {dir.topics.map((topic) => (
                      <li key={topic}>{topic}</li>
                    ))}
                  </ul>
                </div>
                {media && (
                  <div className="lg:col-span-5 p-5 lg:p-7 bg-[#F8FAFC] border-t lg:border-t-0 lg:border-l border-[#E2E8F0] flex items-center">
                    <AcademicImage
                      src={media.src}
                      alt={media.alt}
                      caption={pickText(media.caption, media.captionBn, media.captionNe)}
                      aspectClassName="aspect-[4/3]"
                      className="rounded-xl border border-slate-200 shadow-sm overflow-hidden bg-[#0F172A]"
                    />
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </section>

      {/* Interdisciplinary Interests D - G */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-16 lg:pt-20">
        <SectionHeader
          kicker={isBn ? 'সম্পূরক গবেষণার ক্ষেত্র' : 'Cross-Disciplinary Scope'}
          title={t.vision.interTitle}
          subtitle={
            isBn
              ? 'উন্নত পদার্থবিজ্ঞান ও প্রকৌশলের সাথে সামঞ্জস্যপূর্ণ ভবিষ্যৎ আন্তঃবিভাগীয় গবেষণার আগ্রহসমূহ।'
              : 'Additional interdisciplinary areas connected to advanced functional materials and chemical engineering.'
          }
        />
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
          {interDirs.map((dir) => (
            <article
              key={dir.id}
              className="bg-white border border-[#E2E8F0] rounded-xl p-6 sm:p-7 flex flex-col shadow-xs hover:shadow-md transition-all"
            >
              <p className="text-xs font-semibold uppercase tracking-wide text-[#0284C7]">
                Direction {dir.code}
                <span className="mx-2 text-[#475569]">·</span>
                <span className="text-[#475569]">
                  {isBn ? dir.subtitleBn : dir.subtitle}
                </span>
              </p>
              <h3 className="mt-2 text-lg sm:text-[20px] font-semibold text-[#0F172A]">
                {isBn ? dir.titleBn : dir.title}
              </h3>
              <p className="mt-2.5 text-base leading-[1.65] text-[#334155]">
                {isBn ? dir.descriptionBn : dir.description}
              </p>
              <ul className="mt-5 pt-4 border-t border-[#E2E8F0] space-y-1.5 text-sm text-[#334155] list-disc pl-5 flex-1">
                {dir.topics.map((topic) => (
                  <li key={topic}>{topic}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      {/* Five-Stage Roadmap */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <SectionHeader
          kicker={isBn ? 'একাডেমিক ও গবেষণা পরিকল্পনা' : 'Strategic Progression'}
          title={t.vision.roadmapTitle}
          subtitle={t.vision.roadmapNote}
        />
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-5">
          {ROADMAP_STAGES.map((stage) => (
            <div
              key={stage.stage}
              className="bg-white border border-[#E2E8F0] rounded-xl p-6 flex flex-col shadow-xs hover:shadow-md transition-all"
            >
              <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#0D9488] tabular-nums">
                Stage {stage.stage}
              </p>
              <h3 className="mt-2 text-base font-bold text-[#0F172A] leading-snug">
                {isBn ? stage.titleBn : stage.title}
              </h3>
              <p className="mt-1 text-xs font-semibold text-[#0284C7]">{stage.status}</p>
              <p className="mt-3 text-sm leading-relaxed text-[#334155] flex-1">
                {isBn ? stage.descriptionBn : stage.description}
              </p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
