import { useEffect, useState } from 'react';
import { FileImage, X } from 'lucide-react';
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

  const pendingPersonalSlots = [
    { title: 'Undergraduate Thesis Experimental Figures', note: 'XRD, UV–Vis, and photodegradation plots once approved.' },
    { title: 'Conference Poster (CuS, Dec 2025)', note: 'High-resolution poster image from Islamic University.' },
    { title: 'Verified Academic & Training Certificates', note: 'Redacted copies approved for public display.' },
    { title: 'Teaching & Community Outreach Photos', note: 'Authentic photos with student privacy respected.' },
  ];

  return (
    <>
      <PageMeta
        title="Scientific Image Gallery"
        description="Conceptual scientific visualizations, laboratory illustrations, and technical diagrams accompanying Md Mobashir Reza's academic portfolio."
      />

      <section className="page-banner">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <SectionHeader
            as="h1"
            kicker={isBn ? 'বৈজ্ঞানিক চিত্র ও ডায়াগ্রাম' : 'Visual Documentation & Conceptual Illustrations'}
            title={isBn ? 'বৈজ্ঞানিক ইমেজ গ্যালারি' : 'Scientific Image Gallery'}
            subtitle={
              isBn
                ? 'সমস্ত জেনারেটেড বৈজ্ঞানিক চিত্র স্পষ্টভাবে ধারণাগত বা প্রতিনিধিত্বমূলক হিসেবে চিহ্নিত — এগুলো ব্যক্তিগত পরীক্ষার প্রকৃত আলোকচিত্র নয়।'
                : 'Conceptual visualizations and representative illustrations are explicitly labeled and attributed. None are misrepresented as personal laboratory photographs or experimental evidence.'
            }
          />
        </div>
      </section>

      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        <div className="inline-flex flex-wrap gap-1 p-1 bg-[#EEF2F6] border border-[#DCE3EB] rounded-lg">
          {GALLERY_FILTERS.map((cat) => {
            const active = filter === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`px-3 py-1.5 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap ${
                  active ? 'bg-white text-[#0B1F3A] shadow-xs' : 'text-[#475569] hover:text-[#0B1F3A]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((item) => (
            <article key={item.id} className="bg-white border border-[#DCE3EB] rounded-lg p-4 flex flex-col">
              <AcademicImage
                src={item.src}
                alt={isBn ? item.altBn : item.alt}
                aspectClassName="aspect-[4/3]"
                onClick={() => setLightboxItem(item)}
              />
              <div className="mt-3 flex-1 flex flex-col">
                <p className="text-[11px] font-medium text-[#0D6E6E]">
                  {item.category}
                  <span className="mx-1.5 text-[#94A3B8]">·</span>
                  <span className="text-[#64748B]">Illustrative</span>
                </p>
                <h2 className="mt-1 text-sm font-semibold text-[#0B1F3A] leading-snug">
                  {isBn ? item.captionBn : item.caption}
                </h2>
                <p className="mt-1.5 text-xs text-[#64748B] leading-relaxed flex-1">
                  {item.sourceNote}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Inline Scientific Diagrams */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-16 space-y-8">
        <SectionHeader
          title={isBn ? 'বৈজ্ঞানিক স্কিম্যাটিক ডায়াগ্রাম' : 'Technical Scientific Schematics'}
          subtitle={isBn ? 'প্রকাশনা-মানের ভেক্টর ডায়াগ্রামসমূহ।' : 'Inline vector schematics generated for conceptual clarity across research topics.'}
        />
        <SynthesisWorkflowDiagram isBn={isBn} />
        <HeterojunctionBandDiagram />
      </section>

      {/* Placeholders for future authentic uploads */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-16">
        <SectionHeader
          title={isBn ? 'ভবিষ্যৎ প্রকৃত আলোকচিত্র ও নথির স্থান' : 'Reserved Slots for Authentic Uploads'}
          subtitle={
            isBn
              ? 'অনুমোদিত ও যাচাইকৃত ফাইল যুক্ত করার পর এখানে প্রদর্শিত হবে।'
              : 'Replaceable placeholders waiting for approved, authentic photographs and experimental figures.'
          }
        />
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {pendingPersonalSlots.map((slot) => (
            <div key={slot.title} className="bg-white border border-dashed border-[#CBD5E1] rounded-lg p-5">
              <FileImage className="w-5 h-5 text-[#64748B]" strokeWidth={1.6} />
              <h3 className="mt-3 text-sm font-semibold text-[#0B1F3A] leading-snug">{slot.title}</h3>
              <p className="mt-1.5 text-xs text-[#64748B] leading-relaxed">{slot.note}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Fullscreen Lightbox */}
      {lightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.caption}
          className="fixed inset-0 z-50 bg-[#071426]/90 backdrop-blur-xs flex items-center justify-center p-4 sm:p-8"
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="max-w-4xl w-full bg-white rounded-xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#DCE3EB]">
              <p className="text-sm font-semibold text-[#0B1F3A] truncate pr-4">
                {isBn ? lightboxItem.captionBn : lightboxItem.caption}
              </p>
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                aria-label="Close image viewer"
                className="w-8 h-8 inline-flex items-center justify-center rounded-md hover:bg-[#EEF2F6] text-[#0B1F3A]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="bg-[#0B1F3A] max-h-[70vh] overflow-hidden flex items-center justify-center">
              <img
                src={lightboxItem.src}
                alt={isBn ? lightboxItem.altBn : lightboxItem.alt}
                className="w-full h-full max-h-[70vh] object-contain"
              />
            </div>
            <div className="px-5 py-3.5 text-xs text-[#475569]">
              {lightboxItem.sourceNote}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
