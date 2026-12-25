import { useState } from 'react';
import { Check, Copy, Mail, MessageCircle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { PROFILE } from '../data/portfolioData';

const CATEGORIES = [
  'Graduate Research Opportunities',
  'Research Collaboration',
  'Academic Networking',
  'Educational Initiative',
  'General Professional Enquiries',
];

const CATEGORIES_BN: Record<string, string> = {
  'Graduate Research Opportunities': 'স্নাতকোত্তর গবেষণার সুযোগ (MS/PhD)',
  'Research Collaboration': 'গবেষণা সহযোগিতা',
  'Academic Networking': 'একাডেমিক নেটওয়ার্কিং',
  'Educational Initiative': 'শিক্ষামূলক উদ্যোগ (Edu Hub)',
  'General Professional Enquiries': 'সাধারণ পেশাগত জিজ্ঞাসা',
};

interface ConnectFormProps {
  compact?: boolean;
}

export function ConnectForm({ compact = false }: ConnectFormProps) {
  const { isBn } = useLanguage();

  const [category, setCategory] = useState(CATEGORIES[0]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [organization, setOrganization] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [spamCheck, setSpamCheck] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [copiedDraft, setCopiedDraft] = useState(false);

  const validate = (): boolean => {
    if (honeypot.trim() !== '') return false;
    if (!name.trim() || !email.trim() || !subject.trim() || !message.trim()) {
      setError(
        isBn
          ? 'অনুগ্রহ করে সকল প্রয়োজনীয় (*) ঘর পূরণ করুন।'
          : 'Please complete all required (*) fields before sending.'
      );
      return false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError(
        isBn
          ? 'অনুগ্রহ করে একটি সঠিক ইমেইল ঠিকানা লিখুন।'
          : 'Please enter a valid email address.'
      );
      return false;
    }
    if (spamCheck.trim() !== '7') {
      setError(
        isBn
          ? 'যাচাইকরণ প্রশ্নের সঠিক উত্তর লিখুন (৩ + ৪ = ৭)।'
          : 'Please answer the verification question correctly (3 + 4 = 7).'
      );
      return false;
    }
    return true;
  };

  const buildPlainDraft = () => {
    const orgLine = organization.trim() ? `Affiliation: ${organization.trim()}\n` : '';
    return [
      `Hello Md Mobashir Reza,`,
      ``,
      `Category: ${category}`,
      `Name: ${name.trim()}`,
      `Email: ${email.trim()}`,
      orgLine ? orgLine.trim() : null,
      `Subject: ${subject.trim()}`,
      ``,
      message.trim(),
    ]
      .filter((line) => line !== null)
      .join('\n');
  };

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setFeedback(null);
    if (!validate()) return;

    const encodedSubject = encodeURIComponent(`[${category}] ${subject.trim()}`);
    const encodedBody = encodeURIComponent(buildPlainDraft());
    setFeedback(
      isBn
        ? `আপনার ডিফল্ট ইমেইল অ্যাপ খোলা হয়েছে (${PROFILE.email})। ব্রাউজার বাধা দিলে নিচে "বার্তা কপি করুন" ব্যবহার করুন অথবা সরাসরি WhatsApp বাটনে ক্লিক করুন।`
        : `Your default email app has been opened with this message addressed to ${PROFILE.email}. If your browser blocks mailto links, use “Send via WhatsApp” or “Copy Draft”.`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${encodedSubject}&body=${encodedBody}`;
  };

  const handleWhatsAppConnect = () => {
    setError(null);
    setFeedback(null);
    if (!validate()) return;

    const encodedText = encodeURIComponent(buildPlainDraft());
    const url = `${PROFILE.whatsappUrl}?text=${encodedText}`;
    setFeedback(
      isBn
        ? `WhatsApp (${PROFILE.whatsappDisplay})-এ আপনার পূরণকৃত বার্তাটি পাঠাতে নিচের লিংকে ক্লিক করুন।`
        : `Your message is ready for WhatsApp (${PROFILE.whatsappDisplay}). Click the link below to open WhatsApp with your filled details.`
    );
    setReadyWhatsAppUrl(url);
  };

  const [readyWhatsAppUrl, setReadyWhatsAppUrl] = useState<string | null>(null);

  const handleCopyDraft = async () => {
    try {
      await navigator.clipboard.writeText(buildPlainDraft());
      setCopiedDraft(true);
      setTimeout(() => setCopiedDraft(false), 2000);
    } catch {
      setError(
        isBn
          ? 'কপি করা সম্ভব হয়নি। অনুগ্রহ করে হাতে টেক্সটটি নির্বাচন করে কপি করুন।'
          : 'Could not copy automatically. Please select and copy your message manually.'
      );
    }
  };

  return (
    <form onSubmit={handleEmailSubmit} className="space-y-4" noValidate>
      {/* Hidden honeypot field */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor={compact ? 'home-company-url' : 'contact-company-url'}>Leave blank</label>
        <input
          id={compact ? 'home-company-url' : 'contact-company-url'}
          type="text"
          tabIndex={-1}
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor={compact ? 'home-category' : 'contact-category'}
            className="block text-xs font-semibold text-[#0B1F3A] mb-1.5"
          >
            {isBn ? 'যোগাযোগের ধরন' : 'Enquiry Category'}
          </label>
          <select
            id={compact ? 'home-category' : 'contact-category'}
            value={category}
            onChange={(e) => {
              setCategory(e.target.value);
              setReadyWhatsAppUrl(null);
            }}
            className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#CBD5E1] rounded-md text-[#0F172A]"
          >
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {isBn ? CATEGORIES_BN[cat] : cat}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label
            htmlFor={compact ? 'home-org' : 'contact-org'}
            className="block text-xs font-semibold text-[#0B1F3A] mb-1.5"
          >
            {isBn ? 'প্রতিষ্ঠান / বিশ্ববিদ্যালয় (ঐচ্ছিক)' : 'Institution / Organization (Optional)'}
          </label>
          <input
            id={compact ? 'home-org' : 'contact-org'}
            type="text"
            value={organization}
            onChange={(e) => {
              setOrganization(e.target.value);
              setReadyWhatsAppUrl(null);
            }}
            placeholder={isBn ? 'যেমন: বিশ্ববিদ্যালয় বা প্রতিষ্ঠান' : 'University, lab, or school'}
            className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#CBD5E1] rounded-md text-[#0F172A]"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor={compact ? 'home-name' : 'contact-name'}
            className="block text-xs font-semibold text-[#0B1F3A] mb-1.5"
          >
            {isBn ? 'নাম *' : 'Full Name *'}
          </label>
          <input
            id={compact ? 'home-name' : 'contact-name'}
            type="text"
            required
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              setReadyWhatsAppUrl(null);
            }}
            placeholder={isBn ? 'আপনার পূর্ণ নাম' : 'Your full name'}
            className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#CBD5E1] rounded-md text-[#0F172A]"
          />
        </div>
        <div>
          <label
            htmlFor={compact ? 'home-email' : 'contact-email'}
            className="block text-xs font-semibold text-[#0B1F3A] mb-1.5"
          >
            {isBn ? 'ইমেইল *' : 'Email Address *'}
          </label>
          <input
            id={compact ? 'home-email' : 'contact-email'}
            type="email"
            required
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setReadyWhatsAppUrl(null);
            }}
            placeholder="you@institution.edu"
            className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#CBD5E1] rounded-md text-[#0F172A]"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor={compact ? 'home-subject' : 'contact-subject'}
          className="block text-xs font-semibold text-[#0B1F3A] mb-1.5"
        >
          {isBn ? 'বিষয় *' : 'Subject *'}
        </label>
        <input
          id={compact ? 'home-subject' : 'contact-subject'}
          type="text"
          required
          value={subject}
          onChange={(e) => {
            setSubject(e.target.value);
            setReadyWhatsAppUrl(null);
          }}
          placeholder={isBn ? 'সংক্ষিপ্ত বিষয়' : 'Brief subject line'}
          className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#CBD5E1] rounded-md text-[#0F172A]"
        />
      </div>

      <div>
        <label
          htmlFor={compact ? 'home-message' : 'contact-message'}
          className="block text-xs font-semibold text-[#0B1F3A] mb-1.5"
        >
          {isBn ? 'বার্তা *' : 'Message *'}
        </label>
        <textarea
          id={compact ? 'home-message' : 'contact-message'}
          rows={compact ? 4 : 5}
          required
          value={message}
          onChange={(e) => {
            setMessage(e.target.value);
            setReadyWhatsAppUrl(null);
          }}
          placeholder={
            isBn
              ? 'সুযোগ, গবেষণা সহযোগিতা বা আপনার প্রশ্ন লিখুন…'
              : 'Share details about the opportunity, project, or question…'
          }
          className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#CBD5E1] rounded-md text-[#0F172A] resize-y"
        />
      </div>

      <div className="max-w-xs">
        <label
          htmlFor={compact ? 'home-spam' : 'contact-spam'}
          className="block text-xs font-semibold text-[#0B1F3A] mb-1.5"
        >
          {isBn ? 'যাচাইকরণ: ৩ + ৪ কত? *' : 'Quick Verification: What is 3 + 4? *'}
        </label>
        <input
          id={compact ? 'home-spam' : 'contact-spam'}
          type="text"
          inputMode="numeric"
          required
          value={spamCheck}
          onChange={(e) => {
            setSpamCheck(e.target.value);
            setReadyWhatsAppUrl(null);
          }}
          placeholder={isBn ? 'সংখ্যা লিখুন' : 'Enter number'}
          className="w-full px-3.5 py-2 text-sm bg-white border border-[#CBD5E1] rounded-md text-[#0F172A] font-mono tabular-nums"
        />
      </div>

      {error && (
        <p role="alert" className="text-xs font-medium text-red-700 bg-red-50 border border-red-200 rounded-md px-3.5 py-2.5">
          {error}
        </p>
      )}

      {feedback && (
        <div role="status" className="text-xs font-medium text-[#0A5353] bg-[#E6F4F4] border border-[#B5DADA] rounded-md px-3.5 py-3 space-y-2">
          <p>{feedback}</p>
          {readyWhatsAppUrl && (
            <a
              href={readyWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#15803D] hover:bg-[#166534] rounded-md transition-colors"
            >
              <MessageCircle className="w-4 h-4" strokeWidth={1.9} />
              {isBn ? 'এখনই WhatsApp খুলুন' : 'Open WhatsApp with Message'}
            </a>
          )}
        </div>
      )}

      <div className="flex flex-wrap items-center gap-3 pt-1">
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#0B1F3A] hover:bg-[#132D52] rounded-md transition-colors whitespace-nowrap"
        >
          <Mail className="w-4 h-4" strokeWidth={1.8} />
          {isBn ? 'ইমেইলে পাঠান' : 'Send via Email'}
        </button>

        <button
          type="button"
          onClick={handleWhatsAppConnect}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-[#15803D] hover:bg-[#166534] rounded-md transition-colors whitespace-nowrap"
        >
          <MessageCircle className="w-4 h-4" strokeWidth={1.8} />
          {isBn ? 'WhatsApp-এ পাঠান' : 'Send via WhatsApp'}
        </button>

        <button
          type="button"
          onClick={handleCopyDraft}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium text-[#0B1F3A] bg-white border border-[#CBD5E1] hover:border-[#0B1F3A] rounded-md transition-colors whitespace-nowrap"
        >
          {copiedDraft ? <Check className="w-4 h-4 text-[#0D6E6E]" /> : <Copy className="w-4 h-4" />}
          {copiedDraft ? (isBn ? 'কপি হয়েছে' : 'Draft Copied') : isBn ? 'খসড়া কপি' : 'Copy Draft'}
        </button>
      </div>
    </form>
  );
}
