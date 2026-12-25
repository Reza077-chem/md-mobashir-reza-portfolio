import { useState } from 'react';
import { Check, Copy, ExternalLink, Mail, MessageCircle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { UI_COPY } from '../data/translations';
import { PROFILE } from '../data/portfolioData';
import { PageMeta } from '../components/PageMeta';
import { SectionHeader } from '../components/SectionHeader';
import { ConnectForm } from '../components/ConnectForm';

export function ContactPage() {
  const { language, isBn } = useLanguage();
  const t = UI_COPY[language];

  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Ignore sandbox clipboard failure
    }
  };

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.whatsappNumber);
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2000);
    } catch {
      // Ignore sandbox clipboard failure
    }
  };

  return (
    <>
      <PageMeta
        title="Contact & Academic Enquiries"
        description="Connect with Md Mobashir Reza via email, WhatsApp (+9779801772666), LinkedIn, or the enquiry form regarding MS/PhD supervision, research collaboration, and Education & Research Hub."
      />

      <section className="page-banner">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <SectionHeader
            as="h1"
            kicker={t.contact.kicker}
            title={t.contact.title}
            subtitle={t.contact.subtitle}
          />
        </div>
      </section>

      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left: Verified Direct Contact Details */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white border border-[#DCE3EB] rounded-lg p-6 space-y-5">
              <h2 className="text-base font-bold text-[#0B1F3A]">
                {isBn ? 'যাচাইকৃত যোগাযোগের তথ্য' : 'Direct Contact Channels'}
              </h2>

              <div className="space-y-4 text-sm text-[#334155]">
                {/* WhatsApp */}
                <div>
                  <p className="text-xs text-[#64748B]">WhatsApp</p>
                  <div className="mt-1.5 flex flex-wrap items-center gap-2.5">
                    <a
                      href={PROFILE.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-[#15803D] hover:bg-[#166534] rounded-md transition-colors whitespace-nowrap"
                    >
                      <MessageCircle className="w-4 h-4" strokeWidth={1.85} />
                      <span>{isBn ? 'WhatsApp-এ বার্তা দিন' : 'Chat on WhatsApp'}</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyPhone}
                      className="inline-flex items-center gap-1 text-xs font-mono text-[#475569] hover:text-[#0B1F3A] tabular-nums"
                    >
                      {copiedPhone ? <Check className="w-3.5 h-3.5 text-[#0D6E6E]" /> : <Copy className="w-3.5 h-3.5" />}
                      {copiedPhone ? 'Copied' : PROFILE.whatsappNumber}
                    </button>
                  </div>
                </div>

                {/* Email */}
                <div className="pt-4 border-t border-[#EEF2F6]">
                  <p className="text-xs text-[#64748B]">Professional Email</p>
                  <div className="mt-1 flex items-center gap-2 flex-wrap">
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="inline-flex items-center gap-1.5 font-medium text-[#0B1F3A] hover:text-[#0D6E6E]"
                    >
                      <Mail className="w-4 h-4 text-[#0D6E6E]" />
                      {PROFILE.email}
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex items-center gap-1 text-xs text-[#0D6E6E] hover:underline"
                    >
                      {copiedEmail ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                      {copiedEmail ? 'Copied' : 'Copy'}
                    </button>
                  </div>
                </div>

                {/* LinkedIn */}
                <div className="pt-4 border-t border-[#EEF2F6]">
                  <p className="text-xs text-[#64748B]">LinkedIn Profile</p>
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-flex items-center gap-1.5 font-medium text-[#0B1F3A] hover:text-[#0D6E6E] break-all"
                  >
                    linkedin.com/in/mdreza11b98
                    <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                  </a>
                </div>

                <div className="pt-4 border-t border-[#EEF2F6]">
                  <p className="text-xs text-[#64748B]">ResearchGate</p>
                  <p className="mt-1 text-xs text-[#64748B]">
                    Will be added only after verifying the official profile URL.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-[#EEF2F6] border border-[#DCE3EB] rounded-lg p-6 text-xs text-[#475569] leading-relaxed space-y-2.5">
              <h3 className="text-sm font-semibold text-[#0B1F3A]">
                Free Hosting &amp; Asset Setup Notes
              </h3>
              <p>
                This website is a lightweight client-side React SPA with zero mandatory backend costs. You can export the source and host it on compatible free tiers such as Firebase Hosting, Vercel, Netlify, or GitHub Pages (check each platform’s current plan limits before deploying).
              </p>
              <p>
                To permanently replace assets before deploying: save your verified headshot photo inside <span className="font-mono text-[#0B1F3A]">src/assets/</span> and update <span className="font-mono text-[#0B1F3A]">PortraitFrame</span>; place approved PDFs inside <span className="font-mono text-[#0B1F3A]">public/documents/</span>. To receive form submissions silently without opening an email or WhatsApp app, connect a free endpoint such as Formspree or Web3Forms.
              </p>
            </div>
          </div>

          {/* Right: Validated Connect Form */}
          <div className="lg:col-span-7 bg-white border border-[#DCE3EB] rounded-lg p-6 sm:p-8">
            <h2 className="text-xl font-bold text-[#0B1F3A]">{t.contact.formTitle}</h2>
            <p className="mt-2 mb-6 text-xs leading-relaxed text-[#475569]">
              {isBn
                ? 'নিচের ফর্মটি পূরণ করে সরাসরি ইমেইল (mdreza.iu.01@gmail.com) অথবা WhatsApp (+9779801772666)-এর মাধ্যমে যুক্ত হতে পারবেন। এই ওয়েবসাইট কোনো তৃতীয় পক্ষের ডেটাবেসে আপনার তথ্য সংরক্ষণ করে না।'
                : 'Fill out the form below to connect directly via Email (mdreza.iu.01@gmail.com) or WhatsApp (+9779801772666). No submissions are stored on a third-party database.'}
            </p>
            <ConnectForm />
          </div>
        </div>
      </section>
    </>
  );
}
