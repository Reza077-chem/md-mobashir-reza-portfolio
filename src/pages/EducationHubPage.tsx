import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ExternalLink,
  Pencil,
  Play,
  Plus,
  Trash2,
  Video,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { usePortfolioManager } from '../context/PortfolioManagerContext';
import { useToast } from '../components/Toast';
import { UI_COPY } from '../data/translations';
import { ASSETS } from '../data/assets';
import type { SocialChannelItem, VideoItem } from '../data/portfolioData';
import { PageMeta } from '../components/PageMeta';
import { SectionHeader } from '../components/SectionHeader';
import { AcademicImage } from '../components/AcademicImage';
import { Modal } from '../components/Modal';

type HubTab = 'ielts' | 'scholarships' | 'planning' | 'research' | 'cv-sop';

function getYouTubeEmbedUrl(rawUrl: string): string | null {
  if (!rawUrl) return null;
  try {
    const u = new URL(rawUrl.trim());
    let videoId: string | null = null;
    if (u.hostname.includes('youtu.be')) {
      videoId = u.pathname.replace('/', '').split('/')[0] || null;
    } else if (u.hostname.includes('youtube.com')) {
      if (u.pathname.startsWith('/embed/')) {
        videoId = u.pathname.replace('/embed/', '').split('/')[0] || null;
      } else if (u.pathname.startsWith('/shorts/')) {
        videoId = u.pathname.replace('/shorts/', '').split('/')[0] || null;
      } else {
        videoId = u.searchParams.get('v');
      }
    }
    if (videoId && /^[a-zA-Z0-9_-]{6,15}$/.test(videoId)) {
      return `https://www.youtube-nocookie.com/embed/${videoId}`;
    }
    return null;
  } catch {
    return null;
  }
}

export function EducationHubPage() {
  const { language, isBn } = useLanguage();
  const { isEditMode, channels, updateChannel, videos, addVideo, updateVideo, removeVideo } =
    usePortfolioManager();
  const { showToast } = useToast();
  const t = UI_COPY[language];

  const [activeTab, setActiveTab] = useState<HubTab>('ielts');

  // Channel Edit Modal State
  const [editingChannel, setEditingChannel] = useState<SocialChannelItem | null>(null);
  const [chUrl, setChUrl] = useState('');
  const [chHandle, setChHandle] = useState('');
  const [chStatus, setChStatus] = useState<'Active' | 'Coming Soon'>('Active');

  // Video Edit / Add Modal State
  const [videoModalOpen, setVideoModalOpen] = useState(false);
  const [editingVideoId, setEditingVideoId] = useState<string | null>(null);
  const [vidTitle, setVidTitle] = useState('');
  const [vidCategory, setVidCategory] = useState<VideoItem['category']>('Research Showcase');
  const [vidUrl, setVidUrl] = useState('');
  const [vidSummary, setVidSummary] = useState('');

  const tabs: { id: HubTab; label: string; labelBn: string }[] = [
    { id: 'ielts', label: 'IELTS Education', labelBn: 'আইইএলটিএস শিক্ষা' },
    { id: 'scholarships', label: 'Scholarship Awareness', labelBn: 'বৃত্তি সচেতনতা' },
    { id: 'planning', label: 'Academic Planning', labelBn: 'একাডেমিক পরিকল্পনা' },
    { id: 'research', label: 'Research Awareness', labelBn: 'গবেষণা সচেতনতা' },
    { id: 'cv-sop', label: 'CV & SOP Guidance', labelBn: 'সিভি ও SOP নির্দেশনা' },
  ];

  const tabContent: Record<
    HubTab,
    { title: string; titleBn: string; desc: string; descBn: string; items: string[]; note: string }
  > = {
    ielts: {
      title: 'IELTS Education & Practice Guides',
      titleBn: 'আইইএলটিএস শিক্ষা ও অনুশীলন নির্দেশিকা',
      desc: 'Accessible Bangla and English guidance designed to help self-learners build writing clarity, vocabulary, and balanced exam readiness.',
      descBn: 'স্ব-শিক্ষার্থীদের রাইটিং দক্ষতা, শব্দভান্ডার ও ভারসাম্যপূর্ণ প্রস্তুতির জন্য সহজবোধ্য বাংলা ও ইংরেজি নির্দেশিকা।',
      items: [
        'IELTS Writing Task 1 & Task 2 structure',
        'Grammar fundamentals and targeted vocabulary',
        'Speaking practice routines and fluency tips',
        'Reading & Listening time-management strategies',
        'Understanding official writing assessment criteria',
        'Structured practice questions and weekly study plans',
      ],
      note: 'Independent educational guidance and practice frameworks prepared for students.',
    },
    scholarships: {
      title: 'Scholarship Awareness',
      titleBn: 'বৃত্তি সচেতনতা',
      desc: 'Helping Bangladeshi, Nepali, and international students locate authentic opportunities through official university and government portals (Fulbright, DAAD, MEXT, Erasmus Mundus, CSC, and Commonwealth).',
      descBn: 'বাংলাদেশি, নেপালি ও আন্তর্জাতিক শিক্ষার্থীদের সরকারি ও বিশ্ববিদ্যালয়ের নির্ভরযোগ্য বৃত্তির উৎস খুঁজে পেতে সহায়তা।',
      items: [
        'Finding legitimate official scholarship portals',
        'Reading eligibility requirements carefully',
        'Preparing academic CVs and recommendation requests',
        'Locating funded MS and PhD positions',
        'Contacting prospective professors professionally',
        'Identifying and avoiding scholarship scams',
      ],
      note: 'Always confirm current deadlines directly on official scholarship and university portals.',
    },
    planning: {
      title: 'Academic Planning & Pathways',
      titleBn: 'একাডেমিক পরিকল্পনা ও দিকনির্দেশনা',
      desc: 'Clear comparisons of study streams, undergraduate disciplines, internships, and postgraduate preparation tailored to student strengths.',
      descBn: 'শিক্ষার্থীর আগ্রহ ও দক্ষতার ভিত্তিতে বিভাগ নির্বাচন, স্নাতক বিষয় ও স্নাতকোত্তর প্রস্তুতির নিরপেক্ষ আলোচনা।',
      items: [
        'Choosing subjects for Classes 11–12 (Science, Management, Humanities, and related pathways)',
        'Understanding degree prerequisites and career options',
        'Comparing science and engineering bachelor’s programmes',
        'Planning internships and early research exposure',
        'Distinguishing academic CVs from job-oriented résumés',
      ],
      note: 'Designed to help students make informed academic decisions aligned with their strengths.',
    },
    research: {
      title: 'Research Awareness for Students',
      titleBn: 'শিক্ষার্থীদের জন্য গবেষণা সচেতনতা',
      desc: 'Demystifying scientific inquiry so undergraduates can start reading literature responsibly and exploring laboratory opportunities.',
      descBn: 'স্নাতক শিক্ষার্থীদের জন্য বৈজ্ঞানিক গবেষণা, লিটারেচার রিভিউ ও নৈতিকতার প্রাথমিক ধারণা।',
      items: [
        'What scientific research actually involves',
        'Selecting realistic research topics and questions',
        'Reading scientific papers efficiently',
        'Identifying research gaps via literature search',
        'Research ethics, data integrity & plagiarism prevention',
        'Fundamentals of scientific writing',
      ],
      note: 'Introductory educational content shaped by undergraduate thesis and laboratory experience.',
    },
    'cv-sop': {
      title: 'Academic CV & SOP Guidance',
      titleBn: 'একাডেমিক সিভি ও SOP নির্দেশনা',
      desc: 'Practical frameworks for presenting academic histories, laboratory training, and statements of purpose clearly for global applications.',
      descBn: 'শিক্ষাগত যোগ্যতা, ল্যাব অভিজ্ঞতা ও স্টেটমেন্ট অব পারপাস স্পষ্টভাবে উপস্থাপনের সাধারণ কাঠামো।',
      items: [
        'Academic CV structure vs. industry résumé layout',
        'Presenting research assistantships accurately',
        'Formatting publications and manuscript statuses clearly',
        'Structuring Statements of Purpose & research statements',
        'Professional academic email etiquette',
      ],
      note: 'All guidance emphasizes authentic, concise, and committee-ready academic writing.',
    },
  };

  const current = tabContent[activeTab];

  const openEditChannel = (ch: SocialChannelItem) => {
    setEditingChannel(ch);
    setChUrl(ch.url);
    setChHandle(ch.handle);
    setChStatus(ch.status);
  };

  const handleSaveChannel = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingChannel) return;
    updateChannel(editingChannel.id, {
      url: chUrl.trim(),
      handle: chHandle.trim() || editingChannel.name,
      status: chUrl.trim() ? chStatus : 'Coming Soon',
    });
    setEditingChannel(null);
  };

  const openAddVideo = () => {
    setEditingVideoId(null);
    setVidTitle('');
    setVidCategory('Research Showcase');
    setVidUrl('');
    setVidSummary('');
    setVideoModalOpen(true);
  };

  const openEditVideo = (v: VideoItem) => {
    setEditingVideoId(v.id);
    setVidTitle(v.title);
    setVidCategory(v.category);
    setVidUrl(v.url);
    setVidSummary(v.summary);
    setVideoModalOpen(true);
  };

  const handleSaveVideo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!vidTitle.trim()) {
      showToast('Please enter a video title.', 'error');
      return;
    }
    if (editingVideoId) {
      updateVideo(editingVideoId, {
        title: vidTitle.trim(),
        category: vidCategory,
        url: vidUrl.trim(),
        summary: vidSummary.trim(),
      });
    } else {
      addVideo({
        id: `vid-${Date.now()}`,
        title: vidTitle.trim(),
        category: vidCategory,
        url: vidUrl.trim(),
        summary: vidSummary.trim(),
      });
    }
    setVideoModalOpen(false);
  };

  return (
    <>
      <PageMeta
        title="Education & Research Hub — Md Mobashir Reza"
        description="Education & Research Hub: a bilingual initiative by Md Mobashir Reza sharing IELTS guidance, scholarship awareness, academic planning, and research resources."
      />

      <section className="page-banner">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <SectionHeader
                as="h1"
                kicker={t.hub.kicker}
                title={t.hub.title}
                subtitle={t.hub.tagline}
              />
              <p className="mt-5 text-base leading-[1.7] text-[#334155] max-w-[62ch]">
                {t.hub.mission}
              </p>
              <p className="mt-4 text-sm font-medium text-[#475569]">
                {isBn
                  ? 'মূল দর্শক: বাংলাদেশি শিক্ষার্থী · সহায়ক দর্শক: নেপালি ও আন্তর্জাতিক শিক্ষার্থী · ভাষা: বাংলা ও ইংরেজি'
                  : 'Primary audience: Bangladeshi students · Additional: Nepali & international learners · Languages: English & বাংলা'}
              </p>
            </div>
            <div className="lg:col-span-5">
              <AcademicImage
                src={ASSETS.eduHubDesk}
                alt="Academic study desk with open grid notebook, hardcover book, and reading glasses."
                caption={isBn ? 'শিক্ষা ও মেন্টরশিপের সম্পাদকীয় চিত্র' : 'Study resources & bilingual academic mentoring'}
                aspectClassName="aspect-[16/10]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Program Modules */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-14 lg:pt-16">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Education Hub modules">
          {tabs.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2.5 text-xs sm:text-sm font-semibold rounded-lg border transition-all whitespace-nowrap ${
                  active
                    ? 'bg-[#0F172A] text-white border-[#0F172A] shadow-xs'
                    : 'bg-white text-[#334155] border-[#E2E8F0] hover:border-[#0D9488] hover:text-[#0F172A]'
                }`}
              >
                {isBn ? tab.labelBn : tab.label}
              </button>
            );
          })}
        </div>

        <div className="mt-6 bg-white border border-[#E2E8F0] rounded-xl p-7 sm:p-9 shadow-xs">
          <p className="text-xs font-semibold uppercase tracking-wide text-[#0D9488]">
            Education &amp; Research Hub
          </p>
          <h2 className="mt-2 text-2xl font-bold text-[#0F172A]">
            {isBn ? current.titleBn : current.title}
          </h2>
          <p className="mt-3 text-base leading-[1.65] text-[#334155] max-w-3xl">
            {isBn ? current.descBn : current.desc}
          </p>
          <ul className="mt-6 pt-5 border-t border-[#E2E8F0] grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2.5 text-[15px] text-[#334155] list-disc pl-5">
            {current.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className="mt-6 pt-4 border-t border-[#E2E8F0] text-sm text-[#475569]">{current.note}</p>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 bg-[#F0FDFA] border border-[#CCFBF1] rounded-xl px-6 py-4">
          <p className="text-sm sm:text-[15px] text-[#0F172A] font-medium">
            {isBn
              ? 'আর্টিকেল ও গাইডের সম্পূর্ণ তালিকা দেখতে রিসোর্স লাইব্রেরি ভিজিট করুন।'
              : 'Explore all structured article guides and outlines in the searchable Resource Library.'}
          </p>
          <Link
            to="/blog"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F766E] hover:text-[#0F172A] whitespace-nowrap"
          >
            {isBn ? 'রিসোর্স লাইব্রেরি' : 'Open Blog & Resources'}
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* Research & Educational Video Showcase */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-16 lg:pt-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <SectionHeader
            kicker={isBn ? 'ভিডিও উপস্থাপনা ও পাঠ' : 'Media & Lectures'}
            title={t.hub.videoTitle}
            subtitle={
              isBn
                ? 'ন্যানোম্যাটেরিয়ালস গবেষণা, ব্যাটারি ও হাইড্রোজেন ক্যাটালিসিস এবং বৃত্তি নির্দেশনা বিষয়ক ভিডিও।'
                : 'Walkthroughs covering nanomaterials research, energy storage & hydrogen catalysis, and bilingual scholarship guidance.'
            }
          />
          {isEditMode && (
            <button
              type="button"
              onClick={openAddVideo}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-white bg-[#0D9488] hover:bg-[#0F766E] rounded-lg transition-colors whitespace-nowrap self-start sm:self-auto"
            >
              <Plus className="w-4 h-4" />
              Add Video
            </button>
          )}
        </div>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {videos.map((vid) => {
            const embedUrl = getYouTubeEmbedUrl(vid.url);
            return (
              <article
                key={vid.id}
                className="bg-white border border-[#E2E8F0] rounded-xl overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col"
              >
                {embedUrl ? (
                  <div className="aspect-video bg-[#0F172A]">
                    <iframe
                      src={embedUrl}
                      title={vid.title}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="w-full h-full border-0"
                    />
                  </div>
                ) : (
                  <div className="aspect-video bg-gradient-to-br from-[#0F172A] via-[#1E3A8A] to-[#0D9488] flex flex-col items-center justify-center p-6 text-center text-white">
                    <div className="w-12 h-12 rounded-full bg-white/15 border border-white/25 flex items-center justify-center mb-3">
                      {vid.url ? <Play className="w-5 h-5" /> : <Video className="w-5 h-5" />}
                    </div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#99F6E4]">
                      {vid.url ? 'External Video Link' : 'Video Slot Ready'}
                    </p>
                    {vid.url && (
                      <a
                        href={vid.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-3 inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-white text-[#0F172A] rounded-md"
                      >
                        Watch Video <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                )}

                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-[#0284C7]">{vid.category}</span>
                    {isEditMode && (
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => openEditVideo(vid)}
                          aria-label={`Edit ${vid.title}`}
                          className="p-1.5 text-[#0F766E] hover:bg-[#F0FDFA] rounded-md"
                        >
                          <Pencil className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => removeVideo(vid.id)}
                          aria-label={`Delete ${vid.title}`}
                          className="p-1.5 text-red-700 hover:bg-red-50 rounded-md"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    )}
                  </div>
                  <h3 className="mt-2 text-lg font-semibold text-[#0F172A] leading-snug">
                    {vid.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#334155] leading-relaxed flex-1">
                    {vid.summary}
                  </p>
                  {isEditMode && (
                    <button
                      type="button"
                      onClick={() => openEditVideo(vid)}
                      className="mt-4 pt-3 border-t border-[#E2E8F0] inline-flex items-center gap-1.5 text-xs font-semibold text-[#0D9488] hover:text-[#0F766E]"
                    >
                      <Pencil className="w-3.5 h-3.5" />
                      {vid.url ? 'Edit Video URL' : 'Paste YouTube URL'}
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Connect & Educational Channels */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <SectionHeader
          kicker={isBn ? 'কমিউনিটি ও যোগাযোগ' : 'Community & Updates'}
          title={t.hub.socialTitle}
          subtitle={
            isBn
              ? 'সরাসরি যুক্ত হন অথবা শিক্ষামূলক চ্যানেলগুলোর মাধ্যমে আপডেট পান।'
              : 'Direct links for academic networking, student guidance, and upcoming educational channels.'
          }
        />
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {channels.map((ch) => (
            <div
              key={ch.id}
              className="bg-white border border-[#E2E8F0] rounded-xl p-6 flex flex-col shadow-xs hover:shadow-md transition-all"
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                    ch.status === 'Active' && ch.url
                      ? 'bg-[#CCFBF1] text-[#0F766E]'
                      : 'bg-[#F1F5F9] text-[#475569]'
                  }`}
                >
                  {ch.status === 'Active' && ch.url ? 'Active' : 'Coming Soon'}
                </span>
                {isEditMode && (
                  <button
                    type="button"
                    onClick={() => openEditChannel(ch)}
                    aria-label={`Edit ${ch.name}`}
                    className="inline-flex items-center gap-1 px-2 py-1 text-xs font-semibold text-[#0F766E] hover:bg-[#F0FDFA] rounded-md"
                  >
                    <Pencil className="w-3.5 h-3.5" />
                    Edit
                  </button>
                )}
              </div>
              <h3 className="mt-3 text-lg font-bold text-[#0F172A]">{ch.name}</h3>
              <p className="mt-0.5 text-xs font-medium text-[#0284C7]">{ch.handle}</p>
              <p className="mt-2.5 text-sm leading-relaxed text-[#334155] flex-1">
                {isBn ? ch.descriptionBn : ch.description}
              </p>

              {ch.url && (
                <a
                  href={ch.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 pt-4 border-t border-[#E2E8F0] inline-flex items-center gap-1.5 text-sm font-semibold text-[#1E3A8A] hover:text-[#0D9488] transition-colors"
                >
                  <span>Visit {ch.name}</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Edit Channel Modal */}
      <Modal
        open={editingChannel !== null}
        onClose={() => setEditingChannel(null)}
        title={`Edit ${editingChannel?.name ?? 'Channel'}`}
        subtitle="Add or update the channel link displayed to visitors."
      >
        <form onSubmit={handleSaveChannel} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-[#1E293B] mb-1">Display Handle</label>
            <input
              type="text"
              value={chHandle}
              onChange={(e) => setChHandle(e.target.value)}
              className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-lg text-[#0F172A]"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#1E293B] mb-1">Channel URL</label>
            <input
              type="url"
              value={chUrl}
              onChange={(e) => setChUrl(e.target.value)}
              placeholder="https://..."
              className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-lg text-[#0F172A]"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#1E293B] mb-1">Status</label>
            <select
              value={chStatus}
              onChange={(e) => setChStatus(e.target.value as 'Active' | 'Coming Soon')}
              className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-lg text-[#0F172A] bg-white"
            >
              <option value="Active">Active</option>
              <option value="Coming Soon">Coming Soon</option>
            </select>
          </div>
          <div className="pt-3 flex items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={() => setEditingChannel(null)}
              className="px-4 py-2 text-sm font-medium text-[#475569] border border-[#CBD5E1] rounded-lg"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 text-sm font-semibold text-white bg-[#0D9488] hover:bg-[#0F766E] rounded-lg"
            >
              Save Channel
            </button>
          </div>
        </form>
      </Modal>

      {/* Add / Edit Video Modal */}
      <Modal
        open={videoModalOpen}
        onClose={() => setVideoModalOpen(false)}
        title={editingVideoId ? 'Edit Video Showcase Card' : 'Add Video to Showcase'}
        subtitle="Paste a YouTube watch, share, or embed link to automatically embed it on this page."
      >
        <form onSubmit={handleSaveVideo} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-[#1E293B] mb-1">Video Title *</label>
            <input
              type="text"
              required
              value={vidTitle}
              onChange={(e) => setVidTitle(e.target.value)}
              placeholder="e.g., Green Hydrogen Catalyst Synthesis Walkthrough"
              className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-lg text-[#0F172A]"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#1E293B] mb-1">Category</label>
            <select
              value={vidCategory}
              onChange={(e) => setVidCategory(e.target.value as VideoItem['category'])}
              className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-lg text-[#0F172A] bg-white"
            >
              <option value="Research Showcase">Research Showcase</option>
              <option value="Hydrogen & Batteries">Hydrogen &amp; Batteries</option>
              <option value="IELTS & Scholarships">IELTS &amp; Scholarships</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#1E293B] mb-1">
              YouTube / Video URL
            </label>
            <input
              type="url"
              value={vidUrl}
              onChange={(e) => setVidUrl(e.target.value)}
              placeholder="https://www.youtube.com/watch?v=..."
              className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-lg text-[#0F172A]"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#1E293B] mb-1">Summary</label>
            <textarea
              rows={3}
              value={vidSummary}
              onChange={(e) => setVidSummary(e.target.value)}
              placeholder="Short description of the video"
              className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-lg text-[#0F172A]"
            />
          </div>
          <div className="pt-3 flex items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={() => setVideoModalOpen(false)}
              className="px-4 py-2 text-sm font-medium text-[#475569] border border-[#CBD5E1] rounded-lg"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 text-sm font-semibold text-white bg-[#0D9488] hover:bg-[#0F766E] rounded-lg"
            >
              Save Video
            </button>
          </div>
        </form>
      </Modal>
    </>
  );
}
