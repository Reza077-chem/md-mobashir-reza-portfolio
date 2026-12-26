import { useMemo, useState } from 'react';
import { ChevronDown, Search } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { BLOG_RESOURCES, type BlogResourceItem } from '../data/portfolioData';
import { PageMeta } from '../components/PageMeta';
import { SectionHeader } from '../components/SectionHeader';

type CategoryFilter = 'All' | BlogResourceItem['category'];

const CATEGORIES: CategoryFilter[] = [
  'All',
  'Materials Science',
  'Scholarships & PG',
  'IELTS',
  'Academic Planning',
  'School Science',
];

export function BlogResourcesPage() {
  const { isBn } = useLanguage();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<CategoryFilter>('All');
  const [expandedId, setExpandedId] = useState<string | null>(BLOG_RESOURCES[0].id);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return BLOG_RESOURCES.filter((item) => {
      const catOk = category === 'All' || item.category === category;
      if (!catOk) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.titleBn.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
      );
    });
  }, [query, category]);

  return (
    <>
      <PageMeta
        title="Blog & Learning Resources — Md Mobashir Reza"
        description="Searchable library of structured guides covering battery materials, green hydrogen catalysts, nanomaterials, scholarships, IELTS fundamentals, and academic planning."
      />

      <section className="page-banner">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <SectionHeader
            as="h1"
            kicker={isBn ? 'রিসোর্স লাইব্রেরি' : 'Learning Resource Library'}
            title={isBn ? 'ব্লগ ও শিক্ষামূলক রিসোর্স' : 'Blog & Educational Resources'}
            subtitle={
              isBn
                ? 'ব্যাটারি ম্যাটেরিয়ালস, সবুজ হাইড্রোজেন, ন্যানোম্যাটেরিয়ালস, বৃত্তি, আইইএলটিএস ও একাডেমিক পরিকল্পনার ওপর গোছানো নির্দেশিকা।'
                : 'Searchable guides covering energy nanomaterials, characterization basics, global scholarships, IELTS preparation, and academic planning.'
            }
          />
        </div>
      </section>

      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        {/* Search + Filter Controls */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-[#475569] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={isBn ? 'বিষয় বা কীওয়ার্ড অনুসন্ধান করুন…' : 'Search topics & keywords…'}
              aria-label="Search learning resources"
              className="w-full pl-10 pr-4 py-2.5 text-sm bg-white border border-[#CBD5E1] rounded-lg text-[#0F172A] placeholder:text-[#475569]"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-lg border transition-all whitespace-nowrap ${
                    active
                      ? 'bg-[#0F172A] text-white border-[#0F172A]'
                      : 'bg-white text-[#334155] border-[#E2E8F0] hover:border-[#0D9488] hover:text-[#0F172A]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Resource Cards */}
        {filtered.length === 0 ? (
          <div className="mt-10 bg-white border border-[#E2E8F0] rounded-xl p-10 text-center text-base text-[#475569]">
            {isBn
              ? 'কোনো মিল পাওয়া যায়নি। অন্য কীওয়ার্ড চেষ্টা করুন।'
              : 'No topics match your search. Try another keyword or category.'}
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
            {filtered.map((item) => {
              const isOpen = expandedId === item.id;
              return (
                <article
                  key={item.id}
                  className="bg-white border border-[#E2E8F0] rounded-xl p-6 sm:p-7 flex flex-col shadow-xs hover:shadow-md transition-all"
                >
                  <p className="text-xs font-semibold uppercase tracking-wide text-[#0D9488]">
                    {item.category}
                  </p>
                  <h2 className="mt-2 text-lg sm:text-[20px] font-semibold text-[#0F172A] leading-snug">
                    {isBn ? item.titleBn : item.title}
                  </h2>
                  <p className="mt-2.5 text-[15px] leading-[1.65] text-[#334155] flex-1">
                    {isBn ? item.summaryBn : item.summary}
                  </p>

                  <div className="mt-5 pt-4 border-t border-[#E2E8F0]">
                    <button
                      type="button"
                      onClick={() => setExpandedId(isOpen ? null : item.id)}
                      aria-expanded={isOpen}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1E3A8A] hover:text-[#0D9488] transition-colors"
                    >
                      <span>
                        {isOpen
                          ? isBn
                            ? 'রূপরেখা লুকান'
                            : 'Hide topic outline'
                          : isBn
                            ? 'বিষয়বস্তুর রূপরেখা দেখুন'
                            : 'View topic outline'}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                      />
                    </button>
                    {isOpen && (
                      <ul className="mt-3 space-y-1.5 text-sm text-[#334155] list-disc pl-5">
                        {item.outline.map((point) => (
                          <li key={point}>{point}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </>
  );
}
