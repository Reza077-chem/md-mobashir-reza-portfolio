import { useState } from 'react';
import { Check, Copy, ExternalLink, Mail, MapPin, MessageCircle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useToast } from '../components/Toast';
import { UI_COPY } from '../data/translations';
import { PROFILE } from '../data/portfolioData';
import { PageMeta } from '../components/PageMeta';
import { SectionHeader } from '../components/SectionHeader';
import { ConnectForm } from '../components/ConnectForm';

export function ContactPage() {
  const { language, pickText } = useLanguage();
  const { showToast } = useToast();
  const t = UI_COPY[language];

  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      showToast('Copied email address!', 'success');
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Ignore sandbox clipboard failure
    }
  };

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.whatsappNumber);
      setCopiedPhone(true);
      showToast('Copied WhatsApp number!', 'success');
      setTimeout(() => setCopiedPhone(false), 2000);
    } catch {
      // Ignore sandbox clipboard failure
    }
  };

  return (
    <>
      <PageMeta
        title="Contact & Academic Enquiries — Md Mobashir Reza"
        description="Connect with Md Mobashir Reza via email, WhatsApp (+9779801772666), LinkedIn, or the enquiry form regarding MS/PhD supervision and research collaboration."
      />

      <section className="page-banner">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <SectionHeader
            as="h1"
            kicker={t.contact.kicker}
            title={t.contact.title}
            subtitle={t.contact.subtitle}
          />
        </div>
      </section>

      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left: Direct Contact Channels */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white border border-[#E2E8F0] rounded-xl p-6 sm:p-8 space-y-6 shadow-xs">
              <h2 className="text-xl font-bold text-[#0F172A]">
                {pickText('Direct Contact Channels', 'সরাসরি যোগাযোগের মাধ্যম', 'प्रत्यक्ष सम्पर्क माध्यमहरू')}
              </h2>

              <div className="space-y-5 text-[15px] text-[#334155]">
                {/* WhatsApp */}
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-[#475569]">
                    WhatsApp
                  </p>
                  <div className="mt-2 flex flex-wrap items-center gap-3">
                    <a
                      href={PROFILE.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#15803D] hover:bg-[#166534] rounded-lg transition-colors whitespace-nowrap"
                    >
                      <MessageCircle className="w-4 h-4" strokeWidth={2} />
                      <span>{pickText('Chat on WhatsApp', 'WhatsApp-এ বার্তা দিন', 'WhatsApp मा सन्देश पठाउनुहोस्')}</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyPhone}
                      className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-[#334155] hover:text-[#0F172A] tabular-nums"
                    >
                      {copiedPhone ? (
                        <Check className="w-3.5 h-3.5 text-[#0D9488]" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                      {copiedPhone ? 'Copied!' : PROFILE.whatsappNumber}
                    </button>
                  </div>
                </div>

                {/* Email */}
                <div className="pt-5 border-t border-[#E2E8F0]">
                  <p className="text-xs font-semibold uppercase tracking-wide text-[#475569]">
                    Academic Email
                  </p>
                  <div className="mt-2 flex items-center gap-2.5 flex-wrap">
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="inline-flex items-center gap-2 font-semibold text-[#0F172A] hover:text-[#0D9488]"
                    >
                      <Mail className="w-4 h-4 text-[#0D9488]" />
                      {PROFILE.email}
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#0284C7] hover:underline"
                    >
                      {copiedEmail ? (
                        <Check className="w-3.5 h-3.5 text-[#0D9488]" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                      {copiedEmail ? 'Copied!' : 'Copy'}
                    </button>
                  </div>
                </div>

                {/* LinkedIn */}
                <div className="pt-5 border-t border-[#E2E8F0]">
                  <p className="text-xs font-semibold uppercase tracking-wide text-[#475569]">
                    LinkedIn
                  </p>
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1.5 font-semibold text-[#1E3A8A] hover:text-[#0D9488] break-all"
                  >
                    linkedin.com/in/mdreza11b98
                    <ExternalLink className="w-4 h-4 shrink-0" />
                  </a>
                </div>

                {/* Google Scholar */}
                <div className="pt-5 border-t border-[#E2E8F0]">
                  <p className="text-xs font-semibold uppercase tracking-wide text-[#475569]">
                    Google Scholar
                  </p>
                  <a
                    href={PROFILE.googleScholar}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1.5 font-semibold text-[#1E3A8A] hover:text-[#0D9488] break-all"
                  >
                    scholar.google.com (qNWFqfIAAAAJ)
                    <ExternalLink className="w-4 h-4 shrink-0" />
                  </a>
                </div>

                {/* ResearchGate */}
                <div className="pt-5 border-t border-[#E2E8F0]">
                  <p className="text-xs font-semibold uppercase tracking-wide text-[#475569]">
                    ResearchGate
                  </p>
                  <a
                    href={PROFILE.researchGate}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1.5 font-semibold text-[#0F766E] hover:text-[#1E3A8A] break-all"
                  >
                    researchgate.net/profile/Md-Mobashir-Reza
                    <ExternalLink className="w-4 h-4 shrink-0" />
                  </a>
                </div>

                {/* Location */}
                <div className="pt-5 border-t border-[#E2E8F0]">
                  <p className="text-xs font-semibold uppercase tracking-wide text-[#475569]">
                    Academic Base
                  </p>
                  <p className="mt-2 inline-flex items-center gap-2 text-sm text-[#334155]">
                    <MapPin className="w-4 h-4 text-[#0D9488] shrink-0" />
                    {PROFILE.locationNote}
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-[#F0FDFA] border border-[#CCFBF1] rounded-xl p-6 text-sm text-[#1E293B] leading-relaxed">
              <h3 className="text-base font-bold text-[#0F172A]">
                {pickText(
                  'Prospective Supervisors & Committees',
                  'গবেষণা ও বৃত্তি বিষয়ক যোগাযোগ',
                  'सुपरिवेक्षक तथा छात्रवृत्ति समितिहरूका लागि'
                )}
              </h3>
              <p className="mt-2 text-[#334155]">
                {pickText(
                  'Feel free to reach out for MS/PhD supervision inquiries, research assistantships, academic collaborations, or to request official transcripts, CV, and thesis copies.',
                  'MS/PhD তত্ত্বাবধান, গবেষণা সহকারীর পদ, যৌথ গবেষণাপত্র কিংবা আনুষ্ঠানিক একাডেমিক নথিপত্র (সিভি, ট্রান্সক্রিপ্ট, থিসিস কপি) অনুরোধের জন্য সরাসরি যোগাযোগ করতে পারেন।',
                  'MS/PhD सुपरिवेक्षण, अनुसन्धान सहायक पद, शैक्षिक सहकार्य वा आधिकारिक ट्रान्सक्रिप्ट, सिभी र शोधपत्र प्रति अनुरोध गर्न सिधै सम्पर्क गर्न सक्नुहुन्छ।'
                )}
              </p>
            </div>
          </div>

          {/* Right: Enquiry Form */}
          <div className="lg:col-span-7 bg-white border border-[#E2E8F0] rounded-xl p-6 sm:p-8 shadow-xs">
            <h2 className="text-xl font-bold text-[#0F172A]">{t.contact.formTitle}</h2>
            <p className="mt-2 mb-6 text-sm leading-relaxed text-[#475569]">
              {pickText(
                'Complete the form below to send your enquiry directly via Email or WhatsApp.',
                'নিচের ফর্মটি পূরণ করে সরাসরি ইমেইল অথবা WhatsApp-এর মাধ্যমে বার্তা পাঠান।',
                'इमेल वा WhatsApp मार्फत सिधै सन्देश पठाउन तलको फारम भर्नुहोस्।'
              )}
            </p>
            <ConnectForm />
          </div>
        </div>
      </section>
    </>
  );
}
