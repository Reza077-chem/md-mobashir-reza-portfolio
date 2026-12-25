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
        title="Blog & Learning Resources"
        description="Searchable library of planned articles covering nanomaterials, photocatalysis, scholarships, IELTS fundamentals, academic planning, and school science."
      />

      <section className="page-banner">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <SectionHeader
            as="h1"
            kicker={isBn ? 'রিসোর্স লাইব্রেরি · শীঘ্রই আসছে' : 'Learning Resource Library · Planned Topics'}
            title={isBn ? 'ব্লগ ও শিক্ষামূলক রিসোর্স' : 'Blog & Educational Resources'}
            subtitle={
              isBn
                ? 'প্রকাশিত তারিখ বা অযাচাইকৃত উদ্ধৃতি ছাড়াই পরিকল্পিত বিষয়গুলোর রূপরেখা প্রদর্শিত। প্রতিটি পূর্ণাঙ্গ নিবন্ধ প্রস্তুত হলে যুক্ত করা হবে।'
                : 'Searchable catalog of planned topics labeled “Coming Soon” — no fabricated publication dates, citations, or placeholder filler articles.'
            }
          />
        </div>
      </section>

      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        {/* Search + Filter Controls */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={isBn ? 'বিষয় বা কীওয়ার্ড অনুসন্ধান করুন…' : 'Search planned topics…'}
              aria-label="Search learning resources"
              className="w-full pl-9 pr-4 py-2 text-sm bg-white border border-[#DCE3EB] rounded-md text-[#0F172A] placeholder:text-[#94A3B8]"
            />
          </div>
          <div className="flex flex-wrap gap-1.5">
            {CATEGORIES.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap ${
                    active
                      ? 'bg-[#0B1F3A] text-white border-[#0B1F3A]'
                      : 'bg-white text-[#475569] border-[#DCE3EB] hover:border-[#0B1F3A]'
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
          <div className="mt-10 bg-white border border-[#DCE3EB] rounded-lg p-10 text-center text-sm text-[#475569]">
            {isBn ? 'কোনো মিল পাওয়া যায়নি। অন্য কীওয়ার্ড চেষ্টা করুন।' : 'No planned topics match your search. Try another keyword or category.'}
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-5">
            {filtered.map((item) => {
              const isOpen = expandedId === item.id;
              return (
                <article key={item.id} className="bg-white border border-[#DCE3EB] rounded-lg p-6 flex flex-col">
                  <p className="text-xs font-medium text-[#64748B]">
                    <span className="text-[#0D6E6E]">{item.category}</span>
                    <span className="mx-2" aria-hidden="true">·</span>
                    <span className="text-[#8A6520]">{isBn ? 'শীঘ্রই আসছে' : 'Coming Soon'}</span>
                  </p>
                  <h2 className="mt-2 text-lg font-bold text-[#0B1F3A] leading-snug">
                    {isBn ? item.titleBn : item.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#475569] flex-1">
                    {isBn ? item.summaryBn : item.summary}
                  </p>

                  <div className="mt-4 pt-3 border-t border-[#EEF2F6]">
                    <button
                      type="button"
                      onClick={() => setExpandedId(isOpen ? null : item.id)}
                      aria-expanded={isOpen}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[#0B1F3A] hover:text-[#0D6E6E] transition-colors"
                    >
                      <span>{isOpen ? (isBn ? 'রূপরেখা লুকান' : 'Hide planned outline') : isBn ? 'পরিকল্পিত রূপরেখা দেখুন' : 'View planned outline'}</span>
                      <ChevronDown className={`w-3.5 h-3.5 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                    </button>
                    {isOpen && (
                      <ul className="mt-3 space-y-1.5 text-xs text-[#475569] list-disc pl-5">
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
