import type { Language } from '../context/LanguageContext';

export const UI_COPY: Record<
  Language,
  {
    nav: {
      about: string;
      academic: string;
      research: string;
      publications: string;
      hub: string;
      contact: string;
      home: string;
      academicProfile: string;
      technicalSkills: string;
      credentials: string;
      researchExp: string;
      thesis: string;
      researchVision: string;
      teaching: string;
      blog: string;
      gallery: string;
    };
    hero: {
      kicker: string;
      headline: string;
      subheadline: string;
      intro: string;
      interestsLabel: string;
      interests: string;
      btnResearch: string;
      btnProfile: string;
      btnCV: string;
      btnVision: string;
      btnContact: string;
      imageCaption: string;
    };
    home: {
      achievementsTitle: string;
      achievementsSubtitle: string;
      focusTitle: string;
      focusSubtitle: string;
      philosophyLabel: string;
      philosophyQuote: string;
      updatesTitle: string;
      updatesSubtitle: string;
      hubTeaserLabel: string;
      hubTeaserTitle: string;
      hubTeaserDesc: string;
      hubTeaserBtn: string;
      exploreVision: string;
      centralMessage: string;
    };
    about: {
      kicker: string;
      title: string;
      subtitle: string;
      valuesTitle: string;
      valuesSubtitle: string;
    };
    academic: {
      kicker: string;
      title: string;
      subtitle: string;
      educationTitle: string;
      courseworkTitle: string;
      scholarshipTitle: string;
      quickLinksTitle: string;
    };
    research: {
      kicker: string;
      title: string;
      subtitle: string;
      respTitle: string;
      materialsTitle: string;
      materialsNote: string;
      charTitle: string;
      charNote: string;
      docTitle: string;
    };
    thesis: {
      kicker: string;
      title: string;
      subtitle: string;
      overviewTitle: string;
      activitiesTitle: string;
      resultsTitle: string;
      workflowTitle: string;
      galleryTitle: string;
    };
    publications: {
      kicker: string;
      title: string;
      subtitle: string;
      filterAll: string;
      filterPublished: string;
      filterReview: string;
      filterPoster: string;
    };
    vision: {
      kicker: string;
      title: string;
      subtitle: string;
      primaryTitle: string;
      interTitle: string;
      roadmapTitle: string;
      roadmapNote: string;
    };
    hub: {
      kicker: string;
      title: string;
      tagline: string;
      mission: string;
      transparencyNotice: string;
      socialTitle: string;
    };
    contact: {
      kicker: string;
      title: string;
      subtitle: string;
      formTitle: string;
      privacyNotice: string;
      submitBtn: string;
    };
    footer: {
      role: string;
      academicHeading: string;
      researchHeading: string;
      resourcesHeading: string;
      rights: string;
      disclaimer: string;
    };
  }
> = {
  en: {
    nav: {
      home: 'Home',
      about: 'About',
      academic: 'Academic',
      research: 'Research',
      publications: 'Publications',
      hub: 'Edu Hub',
      contact: 'Contact',
      academicProfile: 'Academic Profile & Education',
      technicalSkills: 'Technical Skills',
      credentials: 'Credentials, Awards & CV',
      researchExp: 'BCSIR Research Experience',
      thesis: 'Undergraduate Thesis',
      researchVision: 'Future Research Vision',
      teaching: 'Teaching & Service',
      blog: 'Blog & Resources',
      gallery: 'Scientific Gallery',
    },
    hero: {
      kicker: 'Chemical Engineering Graduate · Aspiring Energy & Materials Researcher',
      headline: 'Md Mobashir Reza',
      subheadline: 'Nanomaterials Research | Catalysts for Hydrogen Production | Battery Materials',
      intro:
        'I am a chemical engineering graduate with a strong academic record and hands-on research experience across TiO₂-, Cu₂O-, CuS-, γ-Al₂O₃-, ZnO-, CuO-, and GO/ZnO-based nanomaterials synthesis, characterization, and photocatalytic applications. Building on my undergraduate thesis and research experience at BCSIR, my primary graduate research focus is developing functional catalysts for green hydrogen production and advanced materials for next-generation batteries.',
      interestsLabel: 'Core Research Focus',
      interests: 'Hydrogen Production Catalysts (HER / Water Splitting) · Battery Materials (Li-ion / Na-ion) · Semiconductor Heterojunctions · Nanomaterials Synthesis',
      btnResearch: 'Explore My Research',
      btnProfile: 'View Academic Profile',
      btnCV: 'Academic CV',
      btnVision: 'Read My Research Vision',
      btnContact: 'Contact Me',
      imageCaption: 'Conceptual Visualization · Layered Semiconductor Heterojunction (Not Experimental Data)',
    },
    home: {
      achievementsTitle: 'Academic & Professional Snapshot',
      achievementsSubtitle: 'Verified highlights supporting postgraduate research readiness.',
      focusTitle: 'Research Focus Areas',
      focusSubtitle: 'Primary themes guiding my postgraduate research goals in hydrogen catalysis, battery materials, and functional nanomaterials.',
      philosophyLabel: 'Personal Research Philosophy',
      philosophyQuote:
        '“My goal is to combine rigorous scientific research, continuous learning, and practical materials development to contribute to sustainable technologies and meaningful scientific progress.”',
      updatesTitle: 'Recent Academic Updates',
      updatesSubtitle: 'Documented milestones from published records and academic experience. Ready to update as new milestones are confirmed.',
      hubTeaserLabel: 'Secondary Planned Part-Time Initiative',
      hubTeaserTitle: 'Education & Research Hub',
      hubTeaserDesc:
        'A complementary, planned educational initiative designed to share IELTS learning guides, verified scholarship awareness, academic planning, and introductory research resources with Bangladeshi, Nepali, and international students.',
      hubTeaserBtn: 'Visit Education & Research Hub',
      exploreVision: 'Read Research Vision',
      centralMessage:
        'Advancing Materials Research Through Nanotechnology, Scientific Learning, and Sustainable Innovation.',
    },
    about: {
      kicker: 'Academic Biography',
      title: 'About Md Mobashir Reza',
      subtitle: 'Research-focused chemical engineering graduate committed to nanomaterials, experimental discipline, and accessible science education.',
      valuesTitle: 'Core Values',
      valuesSubtitle: 'Principles guiding my scientific training, collaboration, and teaching.',
    },
    academic: {
      kicker: 'Academic Profile & Education',
      title: 'Formal Education & Coursework',
      subtitle: 'Undergraduate engineering foundation in Applied Chemistry and Chemical Engineering, organized coursework, and academic distinctions.',
      educationTitle: 'Educational Timeline',
      courseworkTitle: 'Relevant Undergraduate Coursework',
      scholarshipTitle: 'Academic Scholarship',
      quickLinksTitle: 'Related Academic Sections',
    },
    research: {
      kicker: 'Research Experience',
      title: 'Research Assistantship at BCSIR',
      subtitle: 'Bangladesh Council of Scientific and Industrial Research (BCSIR), Rajshahi — nanomaterials synthesis, wet-chemical processing, and characterization support.',
      respTitle: 'Documented Research Responsibilities',
      materialsTitle: 'Materials Studied',
      materialsNote: 'Included where documented across CV, thesis, or publication records.',
      charTitle: 'Characterization Techniques & Scope',
      charNote: 'Direct analytical support is clearly distinguished from collaborative characterization.',
      docTitle: 'Research Documentation & Communication',
    },
    thesis: {
      kicker: 'Undergraduate Thesis & Project',
      title: 'TiO₂-Based Photocatalyst Nanocomposites for Photocatalytic Applications',
      subtitle: 'Exploring synthesis parameters, material composition, optical properties, and photocatalytic dye degradation performance.',
      overviewTitle: 'Research Overview',
      activitiesTitle: 'Documented Research Activities',
      resultsTitle: 'Verified Results (Per CV Record)',
      workflowTitle: 'Research Workflow Schematic',
      galleryTitle: 'Thesis & Experimental Figure Slots',
    },
    publications: {
      kicker: 'Scientific Outputs',
      title: 'Publications & Conference Presentations',
      subtitle: 'Academic citations presented accurately by status. No unverified DOIs, impact factors, or citation counts are displayed.',
      filterAll: 'All Outputs',
      filterPublished: 'Published',
      filterReview: 'Under Review',
      filterPoster: 'Poster Presentations',
    },
    vision: {
      kicker: 'Long-Term Scientific Direction',
      title: 'Building a Career in Advanced Materials Science and Nanotechnology',
      subtitle: 'Connecting undergraduate photocatalysis and BCSIR training to focused postgraduate research and sustainable technologies.',
      primaryTitle: 'Primary Research Directions',
      interTitle: 'Future Interdisciplinary Interests',
      roadmapTitle: 'Five-Stage Research Development Roadmap',
      roadmapNote: 'This timeline is an aspirational career roadmap — not a list of completed milestones.',
    },
    hub: {
      kicker: 'Planned Part-Time Initiative · Coming Soon',
      title: 'Education & Research Hub',
      tagline: 'Learn Better. Discover Opportunities. Build Your Future.',
      mission:
        'To share accessible educational resources, scholarship information, academic guidance, and introductory research knowledge with students, particularly in Bangladesh and Nepal.',
      transparencyNotice:
        'Transparency Notice: Education & Research Hub is currently a planned, part-time initiative. Services, courses, and community channels are labeled “Coming Soon” until formally launched. No enrollment fees, student counts, or guaranteed outcomes are claimed.',
      socialTitle: 'Planned Social Media Presence',
    },
    contact: {
      kicker: 'Academic & Professional Contact',
      title: 'Connect & Collaborate',
      subtitle: 'Open to discussions regarding MS/PhD supervision, research assistantships, academic collaborations, and professional networking.',
      formTitle: 'Prepare an Enquiry',
      privacyNotice:
        'Privacy Notice: This portfolio does not store form submissions on a third-party database or track visitors. Submitting validates your message locally and opens your default email client addressed to mdreza.iu.01@gmail.com (or lets you copy the formatted draft directly).',
      submitBtn: 'Open in Email Client',
    },
    footer: {
      role: 'B.Sc. in Applied Chemistry & Chemical Engineering · Registered Chemical Engineer (NEC Reg. 99473)',
      academicHeading: 'Academic Portfolio',
      researchHeading: 'Research & Outputs',
      resourcesHeading: 'Community & Resources',
      rights: 'Md Mobashir Reza. Academic Portfolio.',
      disclaimer:
        'Scientific illustrations on this website are conceptual visual aids and not experimental data. Replaceable placeholders mark documents and personal photographs pending upload.',
    },
  },
  bn: {
    nav: {
      home: 'হোম',
      about: 'আমার সম্পর্কে',
      academic: 'একাডেমিক',
      research: 'গবেষণা',
      publications: 'প্রকাশনা',
      hub: 'এডুকেশন হাব',
      contact: 'যোগাযোগ',
      academicProfile: 'একাডেমিক প্রোফাইল ও শিক্ষা',
      technicalSkills: 'কারিগরি দক্ষতা',
      credentials: 'সনদ, পুরস্কার ও সিভি',
      researchExp: 'বিসিএসআইআর গবেষণা অভিজ্ঞতা',
      thesis: 'স্নাতক থিসিস',
      researchVision: 'ভবিষ্যৎ গবেষণা রূপকল্প',
      teaching: 'শিক্ষাদান ও সেবা',
      blog: 'ব্লগ ও রিসোর্স',
      gallery: 'বৈজ্ঞানিক গ্যালারি',
    },
    hero: {
      kicker: 'কেমিক্যাল ইঞ্জিনিয়ারিং স্নাতক · উদীয়মান জ্বালানি ও পদার্থবিজ্ঞান গবেষক',
      headline: 'মোঃ মোবাশ্বির রেজা',
      subheadline: 'ন্যানোম্যাটেরিয়ালস গবেষণা | হাইড্রোজেন উৎপাদনের ক্যাটালিস্ট | ব্যাটারি ম্যাটেরিয়ালস',
      intro:
        'আমি একজন কেমিক্যাল ইঞ্জিনিয়ারিং স্নাতক, যার TiO₂, Cu₂O, CuS, γ-Al₂O₃, ZnO, CuO এবং GO/ZnO-ভিত্তিক ন্যানোম্যাটেরিয়ালস সংশ্লেষণ, ক্যারেক্টারাইজেশন এবং ফটোক্যাটালিটিক প্রয়োগে হাতে-কলমে অভিজ্ঞতা রয়েছে। আমার স্নাতক থিসিস ও বিসিএসআইআর গবেষণা অভিজ্ঞতার ভিত্তিতে ভবিষ্যৎ স্নাতকোত্তর গবেষণার প্রধান লক্ষ্য হলো সবুজ হাইড্রোজেন উৎপাদনের ক্যাটালিস্ট এবং পরবর্তী প্রজন্মের ব্যাটারি ম্যাটেরিয়ালস উন্নয়ন।',
      interestsLabel: 'মূল গবেষণার আগ্রহ',
      interests: 'হাইড্রোজেন উৎপাদন ক্যাটালিস্ট (HER / ওয়াটার স্প্লিটিং) · ব্যাটারি ম্যাটেরিয়ালস (Li-ion / Na-ion) · হেটারোজাংশন · ন্যানোম্যাটেরিয়ালস সংশ্লেষণ',
      btnResearch: 'গবেষণা দেখুন',
      btnProfile: 'একাডেমিক প্রোফাইল',
      btnCV: 'একাডেমিক সিভি',
      btnVision: 'গবেষণা রূপকল্প',
      btnContact: 'যোগাযোগ করুন',
      imageCaption: 'ধারণাগত চিত্র · স্তরযুক্ত সেমিকন্ডাক্টর হেটারোজাংশন (পরীক্ষামূলক ডেটা নয়)',
    },
    home: {
      achievementsTitle: 'একাডেমিক ও পেশাগত সংক্ষিপ্তসার',
      achievementsSubtitle: 'স্নাতকোত্তর গবেষণার প্রস্তুতির সমর্থনে যাচাইকৃত অর্জনসমূহ।',
      focusTitle: 'গবেষণার প্রধান ক্ষেত্রসমূহ',
      focusSubtitle: 'হাইড্রোজেন ক্যাটালিস্ট, ব্যাটারি ম্যাটেরিয়ালস ও কার্যকরী ন্যানোম্যাটেরিয়ালসে আমার স্নাতকোত্তর গবেষণার মূল দিকসমূহ।',
      philosophyLabel: 'ব্যক্তিগত গবেষণা দর্শন',
      philosophyQuote:
        '“আমার লক্ষ্য হলো নিখুঁত বৈজ্ঞানিক গবেষণা, নিরবচ্ছিন্ন শিক্ষা এবং ব্যবহারিক পদার্থ উন্নয়নের সমন্বয় ঘটিয়ে টেকসই প্রযুক্তি ও অর্থবহ বৈজ্ঞানিক অগ্রগতিতে অবদান রাখা।”',
      updatesTitle: 'সাম্প্রতিক একাডেমিক আপডেট',
      updatesSubtitle: 'প্রকাশিত রেকর্ড ও একাডেমিক অভিজ্ঞতা থেকে নথিভুক্ত মাইলফলক।',
      hubTeaserLabel: 'পরিকল্পিত খণ্ডকালীন উদ্যোগ',
      hubTeaserTitle: 'এডুকেশন অ্যান্ড রিসার্চ হাব',
      hubTeaserDesc:
        'বাংলাদেশি, নেপালি এবং আন্তর্জাতিক শিক্ষার্থীদের জন্য আইইএলটিএস নির্দেশিকা, যাচাইকৃত বৃত্তি তথ্য, একাডেমিক পরিকল্পনা ও প্রাথমিক গবেষণা রিসোর্স ভাগাভাগির একটি পরিকল্পিত শিক্ষামূলক উদ্যোগ।',
      hubTeaserBtn: 'এডুকেশন অ্যান্ড রিসার্চ হাব দেখুন',
      exploreVision: 'গবেষণা রূপকল্প পড়ুন',
      centralMessage:
        'ন্যানোটেকনোলজি, বৈজ্ঞানিক শিক্ষা এবং টেকসই উদ্ভাবনের মাধ্যমে পদার্থ গবেষণাকে এগিয়ে নেওয়া।',
    },
    about: {
      kicker: 'একাডেমিক জীবনবৃত্তান্ত',
      title: 'মোঃ মোবাশ্বির রেজা সম্পর্কে',
      subtitle: 'ন্যানোম্যাটেরিয়ালস, পরীক্ষামূলক শৃঙ্খলা ও সহজলভ্য বিজ্ঞান শিক্ষায় প্রতিশ্রুতিবদ্ধ কেমিক্যাল ইঞ্জিনিয়ারিং স্নাতক।',
      valuesTitle: 'মূল মূল্যবোধ',
      valuesSubtitle: 'আমার বৈজ্ঞানিক প্রশিক্ষণ, সহযোগিতা ও শিক্ষাদানের নির্দেশক নীতিমালা।',
    },
    academic: {
      kicker: 'একাডেমিক প্রোফাইল ও শিক্ষা',
      title: 'আনুষ্ঠানিক শিক্ষা ও পাঠ্যক্রম',
      subtitle: 'ফলিত রসায়ন ও কেমিক্যাল ইঞ্জিনিয়ারিংয়ে স্নাতক ভিত্তি, শ্রেণিবদ্ধ পাঠ্যক্রম ও একাডেমিক সম্মাননা।',
      educationTitle: 'শিক্ষাগত টাইমলাইন',
      courseworkTitle: 'প্রাসঙ্গিক স্নাতক পাঠ্যক্রম',
      scholarshipTitle: 'একাডেমিক বৃত্তি',
      quickLinksTitle: 'সম্পর্কিত একাডেমিক বিভাগ',
    },
    research: {
      kicker: 'গবেষণা অভিজ্ঞতা',
      title: 'বিসিএসআইআর-এ গবেষণা সহকারীর অভিজ্ঞতা',
      subtitle: 'বাংলাদেশ বিজ্ঞান ও শিল্প গবেষণা পরিষদ (BCSIR), রাজশাহী — ন্যানোম্যাটেরিয়ালস সংশ্লেষণ, ওয়েট-কেমিক্যাল প্রসেসিং ও ক্যারেক্টারাইজেশন সহায়তা।',
      respTitle: 'নথিভুক্ত গবেষণা দায়িত্বসমূহ',
      materialsTitle: 'অধ্যয়নকৃত পদার্থসমূহ',
      materialsNote: 'সিভি, থিসিস বা প্রকাশনা রেকর্ডে নথিভুক্ত পদার্থসমূহ অন্তর্ভুক্ত করা হয়েছে।',
      charTitle: 'ক্যারেক্টারাইজেশন কৌশল ও পরিধি',
      charNote: 'সরাসরি বিশ্লেষণমূলক সহায়তা ও যৌথ ক্যারেক্টারাইজেশনের পার্থক্য স্পষ্টভাবে উল্লেখ করা হয়েছে।',
      docTitle: 'গবেষণা ডকুমেন্টেশন ও যোগাযোগ',
    },
    thesis: {
      kicker: 'স্নাতক থিসিস ও প্রকল্প',
      title: 'TiO₂-ভিত্তিক ফটোক্যাটালিস্ট ন্যানোকম্পোজিট: ফটোক্যাটালিটিক প্রয়োগ',
      subtitle: 'সংশ্লেষণ প্যারামিটার, পদার্থের গঠন, অপটিক্যাল বৈশিষ্ট্য ও ফটোক্যাটালিটিক রঞ্জক বিয়োজন দক্ষতার অনুসন্ধান।',
      overviewTitle: 'গবেষণার সংক্ষিপ্ত বিবরণ',
      activitiesTitle: 'নথিভুক্ত গবেষণা কার্যক্রম',
      resultsTitle: 'যাচাইকৃত ফলাফল (সিভি রেকর্ড অনুযায়ী)',
      workflowTitle: 'গবেষণা কর্মপ্রবাহের ডায়াগ্রাম',
      galleryTitle: 'থিসিস ও পরীক্ষামূলক চিত্রের স্থান',
    },
    publications: {
      kicker: 'বৈজ্ঞানিক প্রকাশনা',
      title: 'প্রকাশনা ও সম্মেলন পোস্টার',
      subtitle: 'প্রকৃত অবস্থা অনুযায়ী সঠিকভাবে উপস্থাপিত একাডেমিক উদ্ধৃতি। কোনো অযাচাইকৃত DOI বা ইমপ্যাক্ট ফ্যাক্টর প্রদর্শন করা হয়নি।',
      filterAll: 'সকল প্রকাশনা',
      filterPublished: 'প্রকাশিত',
      filterReview: 'পর্যালোচনাধীন',
      filterPoster: 'পোস্টার উপস্থাপনা',
    },
    vision: {
      kicker: 'দীর্ঘমেয়াদি বৈজ্ঞানিক দিকনির্দেশনা',
      title: 'উন্নত পদার্থবিজ্ঞান ও ন্যানোটেকনোলজিতে ক্যারিয়ার গঠন',
      subtitle: 'স্নাতক পর্যায়ের ফটোক্যাটালিসিস ও বিসিএসআইআর প্রশিক্ষণকে স্নাতকোত্তর গবেষণা ও টেকসই প্রযুক্তির সাথে সংযুক্ত করা।',
      primaryTitle: 'প্রধান গবেষণার দিকসমূহ',
      interTitle: 'ভবিষ্যৎ আন্তঃবিভাগীয় আগ্রহ',
      roadmapTitle: 'পাঁচ-স্তরের গবেষণা উন্নয়ন রোডম্যাপ',
      roadmapNote: 'এই টাইমলাইনটি একটি প্রত্যাশিত ক্যারিয়ার রোডম্যাপ — সম্পন্ন অর্জনের তালিকা নয়।',
    },
    hub: {
      kicker: 'পরিকল্পিত খণ্ডকালীন উদ্যোগ · শীঘ্রই আসছে',
      title: 'এডুকেশন অ্যান্ড রিসার্চ হাব',
      tagline: 'ভালোভাবে শিখুন। সুযোগ আবিষ্কার করুন। ভবিষ্যৎ গড়ুন।',
      mission:
        'বিশেষত বাংলাদেশ ও নেপালের শিক্ষার্থীদের মাঝে সহজলভ্য শিক্ষামূলক রিসোর্স, বৃত্তির তথ্য, একাডেমিক নির্দেশনা ও প্রাথমিক গবেষণা জ্ঞান ছড়িয়ে দেওয়া।',
      transparencyNotice:
        'স্বচ্ছতা বিজ্ঞপ্তি: এডুকেশন অ্যান্ড রিসার্চ হাব বর্তমানে একটি পরিকল্পিত খণ্ডকালীন উদ্যোগ। আনুষ্ঠানিকভাবে চালু না হওয়া পর্যন্ত সেবা ও কমিউনিটি চ্যানেলগুলো “শীঘ্রই আসছে” হিসেবে চিহ্নিত থাকবে।',
      socialTitle: 'পরিকল্পিত সামাজিক যোগাযোগ মাধ্যম',
    },
    contact: {
      kicker: 'একাডেমিক ও পেশাগত যোগাযোগ',
      title: 'সংযুক্ত হন ও সহযোগিতা করুন',
      subtitle: 'MS/PhD তত্ত্বাবধান, গবেষণা সহকারীর সুযোগ, একাডেমিক সহযোগিতা এবং পেশাগত নেটওয়ার্কিং নিয়ে আলোচনার জন্য উন্মুক্ত।',
      formTitle: 'বার্তা প্রস্তুত করুন',
      privacyNotice:
        'গোপনীয়তা বিজ্ঞপ্তি: এই ওয়েবসাইট কোনো তৃতীয় পক্ষের ডেটাবেসে আপনার তথ্য সংরক্ষণ করে না। বার্তাটি যাচাই করে সরাসরি আপনার ইমেইল ক্লায়েন্টে (mdreza.iu.01@gmail.com) খুলে দেবে অথবা আপনি খসড়া কপি করতে পারবেন।',
      submitBtn: 'ইমেইল ক্লায়েন্টে খুলুন',
    },
    footer: {
      role: 'বি.এসসি. ইন অ্যাপ্লাইড কেমিস্ট্রি অ্যান্ড কেমিক্যাল ইঞ্জিনিয়ারিং · নিবন্ধিত প্রকৌশলী (NEC Reg. 99473)',
      academicHeading: 'একাডেমিক পোর্টফোলিও',
      researchHeading: 'গবেষণা ও প্রকাশনা',
      resourcesHeading: 'কমিউনিটি ও রিসোর্স',
      rights: 'মোঃ মোবাশ্বির রেজা। একাডেমিক পোর্টফোলিও।',
      disclaimer:
        'এই ওয়েবসাইটের বৈজ্ঞানিক চিত্রগুলো ধারণাগত ভিজ্যুয়াল এইড এবং পরীক্ষামূলক ডেটা নয়। আপলোড না হওয়া পর্যন্ত ব্যক্তিগত ছবি ও নথির জন্য প্রতিস্থাপনযোগ্য প্লেসহোল্ডার রাখা হয়েছে।',
    },
  },
};
