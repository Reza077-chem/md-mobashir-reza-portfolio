import { useLanguage } from '../context/LanguageContext';
import { UI_COPY } from '../data/translations';
import { ASSETS } from '../data/assets';
import { RESEARCH_DIRECTIONS, ROADMAP_STAGES } from '../data/portfolioData';
import { PageMeta } from '../components/PageMeta';
import { SectionHeader } from '../components/SectionHeader';
import { AcademicImage } from '../components/AcademicImage';

export function ResearchVisionPage() {
  const { language, isBn } = useLanguage();
  const t = UI_COPY[language];

  const primaryDirs = RESEARCH_DIRECTIONS.filter((d) => d.tier === 'primary');
  const interDirs = RESEARCH_DIRECTIONS.filter((d) => d.tier === 'interdisciplinary');

  const dirImageMap: Record<string, { src: string; alt: string }> = {
    catalysis: {
      src: ASSETS.photocatalysisConcept,
      alt: 'Conceptual illustration of photocatalytic semiconductor nanoparticles suspended in water under sunlight.',
    },
    energy: {
      src: ASSETS.energyMaterials,
      alt: 'Conceptual macro rendering of layered electrode sheets and crystalline perovskite-style thin film.',
    },
    'environmental-water': {
      src: ASSETS.waterTreatment,
      alt: 'Conceptual rendering of microporous nanofiltration polymer membrane surface with water droplets.',
    },
  };

  return (
    <>
      <PageMeta
        title="Research Vision — Advanced Materials & Nanotechnology"
        description="Long-term research vision of Md Mobashir Reza spanning nanomaterials, advanced catalysis, sustainable energy materials, water treatment, and interdisciplinary engineering."
      />

      <section className="page-banner">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <SectionHeader
            as="h1"
            kicker={t.vision.kicker}
            title={t.vision.title}
            subtitle={t.vision.subtitle}
          />
        </div>
      </section>

      {/* Core Vision Narrative */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-12">
        <div className="bg-white border border-[#D6E0EB] rounded-lg p-6 sm:p-10 space-y-4 text-[15px] sm:text-base leading-[1.75] text-[#334155]">
          <p>
            My long-term ambition is to become a skilled and independent researcher through advanced postgraduate education (MS or PhD), focusing primarily on <strong className="font-semibold text-[#0B1F3A]">catalyst development for green hydrogen production</strong> and <strong className="font-semibold text-[#0B1F3A]">advanced battery materials for electrochemical energy storage</strong>.
          </p>
          <p>
            My academic training in Applied Chemistry and Chemical Engineering, undergraduate thesis, and wet-chemical nanomaterials experience at BCSIR—spanning TiO₂-, Cu₂O-, CuS-, γ-Al₂O₃-, ZnO-, CuO-, and GO/ZnO-based nanostructures—provide a broad practical foundation for investigating how crystal structure, morphology, defect chemistry, and interfacial charge transfer control catalytic and electrochemical performance.
          </p>
          <p>
            While my past experimental experience centers on nanomaterials synthesis and photocatalytic evaluation, I am eager to build deep hands-on expertise in hydrogen-evolution catalysis (photocatalytic and electrocatalytic water splitting) and battery electrode fabrication/testing through structured graduate supervision and collaborative laboratory training.
          </p>
        </div>
      </section>

      {/* Primary Research Directions A, B, C */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-16">
        <SectionHeader title={t.vision.primaryTitle} />
        <div className="mt-8 space-y-8">
          {primaryDirs.map((dir) => {
            const media = dirImageMap[dir.id];
            return (
              <article
                key={dir.id}
                id={dir.id}
                className="bg-white border border-[#DCE3EB] rounded-lg overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch scroll-mt-24"
              >
                <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-center">
                  <p className="text-xs font-medium text-[#0D6E6E]">
                    Direction {dir.code}
                    <span className="mx-2 text-[#94A3B8]">·</span>
                    <span>{isBn ? dir.subtitleBn : dir.subtitle}</span>
                  </p>
                  <h3 className="mt-2 text-xl sm:text-2xl font-bold text-[#0B1F3A]">
                    {isBn ? dir.titleBn : dir.title}
                  </h3>
                  <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#334155]">
                    {isBn ? dir.descriptionBn : dir.description}
                  </p>
                  <ul className="mt-5 pt-4 border-t border-[#EEF2F6] grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-xs sm:text-[13px] text-[#475569] list-disc pl-4">
                    {dir.topics.map((topic) => (
                      <li key={topic}>{topic}</li>
                    ))}
                  </ul>
                </div>
                {media && (
                  <div className="lg:col-span-5 p-4 lg:p-6 bg-[#F6F8FA] flex items-center">
                    <AcademicImage
                      src={media.src}
                      alt={media.alt}
                      caption={
                        isBn
                          ? 'ধারণাগত বৈজ্ঞানিক চিত্র — পরীক্ষামূলক ফলাফল নয়।'
                          : 'Conceptual scientific illustration — not experimental evidence.'
                      }
                      aspectClassName="aspect-[4/3]"
                    />
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </section>

      {/* Interdisciplinary Interests D - G */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-16">
        <SectionHeader
          title={t.vision.interTitle}
          subtitle={
            isBn
              ? 'এগুলো দীর্ঘমেয়াদি আন্তঃবিভাগীয় গবেষণার আগ্রহ হিসেবে উপস্থাপিত; প্রতিষ্ঠিত দক্ষতা বা বর্তমান প্রাতিষ্ঠানিক সংযুক্তি হিসেবে নয়।'
              : 'Presented strictly as future interdisciplinary research interests aligned with materials engineering — not established expertise or existing institutional affiliations.'
          }
        />
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          {interDirs.map((dir) => (
            <article key={dir.id} className="bg-white border border-[#DCE3EB] rounded-lg p-6 flex flex-col">
              <p className="text-xs font-medium text-[#8A6520]">
                Direction {dir.code}
                <span className="mx-2 text-[#94A3B8]">·</span>
                <span>{isBn ? dir.subtitleBn : dir.subtitle}</span>
              </p>
              <h3 className="mt-2 text-lg font-bold text-[#0B1F3A]">
                {isBn ? dir.titleBn : dir.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#334155]">
                {isBn ? dir.descriptionBn : dir.description}
              </p>
              <ul className="mt-4 space-y-1.5 text-xs sm:text-[13px] text-[#475569] list-disc pl-4 flex-1">
                {dir.topics.map((topic) => (
                  <li key={topic}>{topic}</li>
                ))}
              </ul>
              {dir.contextNote && (
                <p className="mt-4 pt-3 border-t border-[#EEF2F6] text-[11px] leading-relaxed text-[#64748B]">
                  {dir.contextNote}
                </p>
              )}
            </article>
          ))}
        </div>
      </section>

      {/* Five-Stage Aspirational Roadmap */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-16">
        <SectionHeader title={t.vision.roadmapTitle} subtitle={t.vision.roadmapNote} />
        <div className="mt-8 grid grid-cols-1 md:grid-cols-5 gap-4">
          {ROADMAP_STAGES.map((stage) => (
            <div key={stage.stage} className="bg-white border border-[#DCE3EB] rounded-lg p-5 flex flex-col">
              <p className="font-mono text-xs font-semibold text-[#0D6E6E] tabular-nums">
                Stage {stage.stage}
              </p>
              <h3 className="mt-2 text-sm font-bold text-[#0B1F3A] leading-snug">
                {isBn ? stage.titleBn : stage.title}
              </h3>
              <p className="mt-1 text-[11px] text-[#8A6520]">{stage.status}</p>
              <p className="mt-3 text-xs leading-relaxed text-[#475569] flex-1">
                {isBn ? stage.descriptionBn : stage.description}
              </p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
