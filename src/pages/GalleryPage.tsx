import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { GENERATED_ASSETS_LIST, type ScientificAsset } from '../data/assets';
import { PageMeta } from '../components/PageMeta';
import { SectionHeader } from '../components/SectionHeader';
import { AcademicImage } from '../components/AcademicImage';
import { HeterojunctionBandDiagram, SynthesisWorkflowDiagram } from '../components/ScientificSvg';

type GalleryCategory = 'All' | ScientificAsset['category'];

const GALLERY_FILTERS: GalleryCategory[] = ['All', 'Nanomaterials', 'Laboratory', 'Energy', 'Water', 'Education'];

export function GalleryPage() {
  const { isBn } = useLanguage();
  const [filter, setFilter] = useState<GalleryCategory>('All');
  const [lightboxItem, setLightboxItem] = useState<ScientificAsset | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxItem(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const filtered =
    filter === 'All'
      ? GENERATED_ASSETS_LIST
      : GENERATED_ASSETS_LIST.filter((item) => item.category === filter);

  return (
    <>
      <PageMeta
        title="Scientific Image Gallery — Md Mobashir Reza"
        description="Scientific visualizations, laboratory imagery, and technical schematic diagrams accompanying Md Mobashir Reza's academic portfolio."
      />

      <section className="page-banner">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <SectionHeader
            as="h1"
            kicker={isBn ? 'বৈজ্ঞানিক চিত্র ও ডায়াগ্রাম' : 'Visual Documentation & Schematics'}
            title={isBn ? 'বৈজ্ঞানিক ইমেজ গ্যালারি' : 'Scientific Image Gallery'}
            subtitle={
              isBn
                ? 'ন্যানোম্যাটেরিয়ালস, জ্বালানি সঞ্চয়, ফটোক্যাটালিসিস ও পানি পরিশোধন বিষয়ক ভিজ্যুয়ালাইজেশন ও প্রযুক্তিগত ডায়াগ্রাম।'
                : 'Curated visualizations and vector schematics illustrating nanomaterials, energy storage, catalysis, and chemical engineering workflows.'
            }
          />
        </div>
      </section>

      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-14 lg:pt-16">
        <div className="inline-flex flex-wrap gap-1.5 p-1.5 bg-[#F1F5F9] border border-[#E2E8F0] rounded-lg">
          {GALLERY_FILTERS.map((cat) => {
            const active = filter === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-md transition-all whitespace-nowrap ${
                  active
                    ? 'bg-[#0F172A] text-white shadow-xs'
                    : 'text-[#334155] hover:text-[#0F172A] hover:bg-white/70'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((item) => (
            <article
              key={item.id}
              className="bg-white border border-[#E2E8F0] rounded-xl p-4 flex flex-col shadow-xs hover:shadow-md transition-all"
            >
              <AcademicImage
                src={item.src}
                alt={isBn ? item.altBn : item.alt}
                aspectClassName="aspect-[4/3]"
                onClick={() => setLightboxItem(item)}
              />
              <div className="mt-4 flex-1 flex flex-col">
                <p className="text-xs font-semibold uppercase tracking-wide text-[#0D9488]">
                  {item.category}
                </p>
                <h2 className="mt-1.5 text-base font-semibold text-[#0F172A] leading-snug">
                  {isBn ? item.captionBn : item.caption}
                </h2>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Inline Scientific Diagrams */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20 space-y-8">
        <SectionHeader
          kicker={isBn ? 'ভেক্টর ডায়াগ্রাম' : 'Technical Figures'}
          title={isBn ? 'বৈজ্ঞানিক স্কিম্যাটিক ডায়াগ্রাম' : 'Technical Scientific Schematics'}
          subtitle={
            isBn
              ? 'সংশ্লেষণ কর্মপ্রবাহ ও হেটারোজাংশন চার্জ ট্রান্সফারের পরিষ্কার চিত্র।'
              : 'High-clarity vector schematics outlining synthesis methodology and semiconductor band alignment.'
          }
        />
        <SynthesisWorkflowDiagram isBn={isBn} />
        <HeterojunctionBandDiagram />
      </section>

      {/* Fullscreen Lightbox */}
      {lightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.caption}
          className="fixed inset-0 z-50 bg-[#0F172A]/90 backdrop-blur-xs flex items-center justify-center p-4 sm:p-8"
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="max-w-4xl w-full bg-white rounded-xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-[#E2E8F0]">
              <p className="text-base font-semibold text-[#0F172A] truncate pr-4">
                {isBn ? lightboxItem.captionBn : lightboxItem.caption}
              </p>
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                aria-label="Close image viewer"
                className="w-8 h-8 inline-flex items-center justify-center rounded-md hover:bg-[#F1F5F9] text-[#0F172A]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="bg-[#0F172A] max-h-[75vh] overflow-hidden flex items-center justify-center">
              <img
                src={lightboxItem.src}
                alt={isBn ? lightboxItem.altBn : lightboxItem.alt}
                className="w-full h-full max-h-[75vh] object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
