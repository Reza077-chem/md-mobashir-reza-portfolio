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
      filterPrep: string;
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
      socialTitle: string;
      videoTitle: string;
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
      kicker: 'Chemical Engineering Graduate · Aspiring Energy Materials Researcher',
      headline: 'Md Mobashir Reza',
      subheadline: 'Battery Materials | Catalysts for Hydrogen Production | Nanomaterials Research',
      intro:
        'I am a chemical engineering graduate with a strong academic record and hands-on research experience across TiO₂-, Cu₂O-, CuS-, γ-Al₂O₃-, ZnO-, and GO/ZnO-based nanomaterials synthesis, characterization, and photocatalytic applications. Building on my undergraduate thesis and research experience at BCSIR, my graduate research focuses on next-generation battery materials and functional catalysts for green hydrogen production.',
      interestsLabel: 'Core Research Focus',
      interests:
        'Battery Materials (Li-ion / Na-ion) · Hydrogen Production Catalysts (HER / OER / Water Splitting) · Semiconductor Heterojunctions · Nanomaterials Synthesis',
      btnResearch: 'Explore My Research',
      btnProfile: 'View Academic Profile',
      btnCV: 'Academic CV',
      btnVision: 'Read My Research Vision',
      btnContact: 'Contact Me',
      imageCaption: 'Layered Semiconductor Heterojunction Visualization',
    },
    home: {
      achievementsTitle: 'Academic & Professional Snapshot',
      achievementsSubtitle: 'Highlights demonstrating research preparation for international MS and PhD programs.',
      focusTitle: 'Research Focus Areas',
      focusSubtitle:
        'Primary research interests and focus: synthesis and development of advanced functional materials and nanomaterials for electrochemical energy storage (batteries and related systems), green hydrogen catalysts, and sustainable water treatment.',
      philosophyLabel: 'Personal Research Philosophy',
      philosophyQuote:
        '“My goal is to combine rigorous scientific research, continuous learning, and practical materials development to contribute to sustainable technologies and meaningful scientific progress.”',
      updatesTitle: 'Recent Academic Updates',
      updatesSubtitle: 'Selected milestones across peer-reviewed research, professional training, and academic presentations.',
      hubTeaserLabel: 'Educational Initiative',
      hubTeaserTitle: 'Education & Research Hub',
      hubTeaserDesc:
        'A complementary bilingual initiative sharing IELTS learning guides, verified scholarship awareness, academic planning, and introductory research resources for Bangladeshi, Nepali, and international learners.',
      hubTeaserBtn: 'Visit Education & Research Hub',
      exploreVision: 'Read Research Vision',
      centralMessage:
        'Advancing Materials Research Through Nanotechnology, Scientific Learning, and Sustainable Innovation.',
    },
    about: {
      kicker: 'Academic Biography',
      title: 'About Md Mobashir Reza',
      subtitle:
        'Research-focused chemical engineering graduate committed to energy nanomaterials, experimental discipline, and accessible science education.',
      valuesTitle: 'Core Values',
      valuesSubtitle: 'Principles guiding my scientific training, collaboration, and teaching.',
    },
    academic: {
      kicker: 'Academic Profile & Education',
      title: 'Formal Education & Coursework',
      subtitle:
        'Undergraduate engineering foundation in Applied Chemistry and Chemical Engineering, organized coursework, and academic distinctions.',
      educationTitle: 'Educational Timeline',
      courseworkTitle: 'Relevant Undergraduate Coursework',
      scholarshipTitle: 'Academic Scholarship',
      quickLinksTitle: 'Related Academic Sections',
    },
    research: {
      kicker: 'Research Experience',
      title: 'Research Assistantship at BCSIR',
      subtitle:
        'Bangladesh Council of Scientific and Industrial Research (BCSIR), Rajshahi — nanomaterials synthesis, wet-chemical processing, and characterization support.',
      respTitle: 'Research Responsibilities',
      materialsTitle: 'Materials Studied',
      materialsNote: 'Metal oxide, metal sulfide, ceramic, and carbon–oxide nanostructures investigated across laboratory and thesis work.',
      charTitle: 'Characterization Techniques & Scope',
      charNote: 'Analytical and microscopy methods applied directly and through collaborative laboratory facilities.',
      docTitle: 'Research Documentation & Communication',
    },
    thesis: {
      kicker: 'Undergraduate Thesis & Project',
      title: 'TiO₂-Based Photocatalyst Nanocomposites for Photocatalytic Applications',
      subtitle:
        'Exploring synthesis parameters, material composition, optical properties, and photocatalytic dye degradation performance.',
      overviewTitle: 'Research Overview',
      activitiesTitle: 'Key Research Activities',
      resultsTitle: 'Key Experimental Outcomes',
      workflowTitle: 'Research Workflow Schematic',
      galleryTitle: 'Thesis & Experimental Figures',
    },
    publications: {
      kicker: 'Scientific Outputs',
      title: 'Publications & Conference Presentations',
      subtitle:
        'Peer-reviewed research, manuscripts under review, and conference presentations documenting ongoing scientific contributions.',
      filterAll: 'All Outputs',
      filterPublished: 'Published',
      filterReview: 'Under Review',
      filterPrep: 'In Preparation',
      filterPoster: 'Presentations',
    },
    vision: {
      kicker: 'Long-Term Scientific Direction',
      title: 'Building a Career in Advanced Materials Science and Nanotechnology',
      subtitle:
        'Connecting broad nanomaterials synthesis experience with focused graduate research in battery materials and green hydrogen catalysis.',
      primaryTitle: 'Primary Research Directions',
      interTitle: 'Interdisciplinary Interests',
      roadmapTitle: 'Five-Stage Research Development Roadmap',
      roadmapNote: 'Strategic progression toward independent leadership in energy and functional materials research.',
    },
    hub: {
      kicker: 'Bilingual Educational Initiative',
      title: 'Education & Research Hub',
      tagline: 'Learn Better. Discover Opportunities. Build Your Future.',
      mission:
        'To share accessible educational resources, scholarship information, academic guidance, and introductory research knowledge with students, particularly in Bangladesh and Nepal.',
      socialTitle: 'Connect & Educational Channels',
      videoTitle: 'Research & Educational Video Showcase',
    },
    contact: {
      kicker: 'Academic & Professional Contact',
      title: 'Connect & Collaborate',
      subtitle:
        'Open to discussions regarding MS/PhD supervision, research assistantships, academic collaborations, and professional networking.',
      formTitle: 'Send an Enquiry',
      privacyNotice:
        'Your enquiry is validated locally and launched directly in Email or WhatsApp without storing personal data on third-party servers.',
      submitBtn: 'Send via Email',
    },
    footer: {
      role: 'B.Sc. in Applied Chemistry & Chemical Engineering · Registered Chemical Engineer (NEC Reg. 99473)',
      academicHeading: 'Academic Portfolio',
      researchHeading: 'Research & Outputs',
      resourcesHeading: 'Community & Resources',
      rights: 'Md Mobashir Reza. All rights reserved.',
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
      kicker: 'কেমিক্যাল ইঞ্জিনিয়ারিং স্নাতক · উদীয়মান জ্বালানি পদার্থবিজ্ঞান গবেষক',
      headline: 'মোঃ মোবাশ্বির রেজা',
      subheadline: 'ব্যাটারি ম্যাটেরিয়ালস | হাইড্রোজেন উৎপাদনের ক্যাটালিস্ট | ন্যানোম্যাটেরিয়ালস গবেষণা',
      intro:
        'আমি একজন কেমিক্যাল ইঞ্জিনিয়ারিং স্নাতক, যার TiO₂, Cu₂O, CuS, γ-Al₂O₃, ZnO এবং GO/ZnO-ভিত্তিক ন্যানোম্যাটেরিয়ালস সংশ্লেষণ, ক্যারেক্টারাইজেশন এবং ফটোক্যাটালিটিক প্রয়োগে হাতে-কলমে অভিজ্ঞতা রয়েছে। আমার স্নাতক থিসিস ও বিসিএসআইআর গবেষণা অভিজ্ঞতার ভিত্তিতে ভবিষ্যৎ স্নাতকোত্তর গবেষণার প্রধান লক্ষ্য হলো পরবর্তী প্রজন্মের ব্যাটারি ম্যাটেরিয়ালস এবং সবুজ হাইড্রোজেন উৎপাদনের ক্যাটালিস্ট উন্নয়ন।',
      interestsLabel: 'মূল গবেষণার আগ্রহ',
      interests:
        'ব্যাটারি ম্যাটেরিয়ালস (Li-ion / Na-ion) · হাইড্রোজেন উৎপাদন ক্যাটালিস্ট (HER / OER / ওয়াটার স্প্লিটিং) · হেটারোজাংশন · ন্যানোম্যাটেরিয়ালস সংশ্লেষণ',
      btnResearch: 'গবেষণা দেখুন',
      btnProfile: 'একাডেমিক প্রোফাইল',
      btnCV: 'একাডেমিক সিভি',
      btnVision: 'গবেষণা রূপকল্প',
      btnContact: 'যোগাযোগ করুন',
      imageCaption: 'স্তরযুক্ত সেমিকন্ডাক্টর হেটারোজাংশন ভিজ্যুয়ালাইজেশন',
    },
    home: {
      achievementsTitle: 'একাডেমিক ও পেশাগত সংক্ষিপ্তসার',
      achievementsSubtitle: 'আন্তর্জাতিক MS ও PhD প্রোগ্রামের জন্য গবেষণা প্রস্তুতির মূল অর্জনসমূহ।',
      focusTitle: 'গবেষণার প্রধান ক্ষেত্রসমূহ',
      focusSubtitle:
        'প্রাথমিক গবেষণার আগ্রহ ও মূল ক্ষেত্র: ইলেকট্রোকেমিক্যাল এনার্জি স্টোরেজ (ব্যাটারি ও সংশ্লিষ্ট ব্যবস্থা), গ্রিন হাইড্রোজেন উৎপাদনের অনুঘটক এবং টেকসই পানি পরিশোধনের জন্য উন্নত কার্যকরী ম্যাটেরিয়াল ও ন্যানোম্যাটেরিয়াল সংশ্লেষণ ও উন্নয়ন।',
      philosophyLabel: 'ব্যক্তিগত গবেষণা দর্শন',
      philosophyQuote:
        '“আমার লক্ষ্য হলো নিখুঁত বৈজ্ঞানিক গবেষণা, নিরবচ্ছিন্ন শিক্ষা এবং ব্যবহারিক পদার্থ উন্নয়নের সমন্বয় ঘটিয়ে টেকসই প্রযুক্তি ও অর্থবহ বৈজ্ঞানিক অগ্রগতিতে অবদান রাখা।”',
      updatesTitle: 'সাম্প্রতিক একাডেমিক আপডেট',
      updatesSubtitle: 'প্রকাশনা, পেশাগত প্রশিক্ষণ ও একাডেমিক উপস্থাপনার নির্বাচিত মাইলফলক।',
      hubTeaserLabel: 'শিক্ষামূলক উদ্যোগ',
      hubTeaserTitle: 'এডুকেশন অ্যান্ড রিসার্চ হাব',
      hubTeaserDesc:
        'বাংলাদেশি, নেপালি এবং আন্তর্জাতিক শিক্ষার্থীদের জন্য আইইএলটিএস নির্দেশিকা, বৃত্তি তথ্য, একাডেমিক পরিকল্পনা ও প্রাথমিক গবেষণা রিসোর্স ভাগাভাগির দ্বিভাষিক উদ্যোগ।',
      hubTeaserBtn: 'এডুকেশন অ্যান্ড রিসার্চ হাব দেখুন',
      exploreVision: 'গবেষণা রূপকল্প পড়ুন',
      centralMessage:
        'ন্যানোটেকনোলজি, বৈজ্ঞানিক শিক্ষা এবং টেকসই উদ্ভাবনের মাধ্যমে পদার্থ গবেষণাকে এগিয়ে নেওয়া।',
    },
    about: {
      kicker: 'একাডেমিক জীবনবৃত্তান্ত',
      title: 'মোঃ মোবাশ্বির রেজা সম্পর্কে',
      subtitle:
        'জ্বালানি ন্যানোম্যাটেরিয়ালস, পরীক্ষামূলক শৃঙ্খলা ও সহজলভ্য বিজ্ঞান শিক্ষায় প্রতিশ্রুতিবদ্ধ কেমিক্যাল ইঞ্জিনিয়ারিং স্নাতক।',
      valuesTitle: 'মূল মূল্যবোধ',
      valuesSubtitle: 'আমার বৈজ্ঞানিক প্রশিক্ষণ, সহযোগিতা ও শিক্ষাদানের নির্দেশক নীতিমালা।',
    },
    academic: {
      kicker: 'একাডেমিক প্রোফাইল ও শিক্ষা',
      title: 'আনুষ্ঠানিক শিক্ষা ও পাঠ্যক্রম',
      subtitle:
        'ফলিত রসায়ন ও কেমিক্যাল ইঞ্জিনিয়ারিংয়ে স্নাতক ভিত্তি, শ্রেণিবদ্ধ পাঠ্যক্রম ও একাডেমিক সম্মাননা।',
      educationTitle: 'শিক্ষাগত টাইমলাইন',
      courseworkTitle: 'প্রাসঙ্গিক স্নাতক পাঠ্যক্রম',
      scholarshipTitle: 'একাডেমিক বৃত্তি',
      quickLinksTitle: 'সম্পর্কিত একাডেমিক বিভাগ',
    },
    research: {
      kicker: 'গবেষণা অভিজ্ঞতা',
      title: 'বিসিএসআইআর-এ গবেষণা সহকারীর অভিজ্ঞতা',
      subtitle:
        'বাংলাদেশ বিজ্ঞান ও শিল্প গবেষণা পরিষদ (BCSIR), রাজশাহী — ন্যানোম্যাটেরিয়ালস সংশ্লেষণ, ওয়েট-কেমিক্যাল প্রসেসিং ও ক্যারেক্টারাইজেশন সহায়তা।',
      respTitle: 'গবেষণা দায়িত্বসমূহ',
      materialsTitle: 'অধ্যয়নকৃত পদার্থসমূহ',
      materialsNote: 'ল্যাবরেটরি ও থিসিস কাজে অধ্যয়নকৃত মেটাল অক্সাইড, সালফাইড, সিরামিক ও কার্বন–অক্সাইড ন্যানোস্ট্রাকচার।',
      charTitle: 'ক্যারেক্টারাইজেশন কৌশল ও পরিধি',
      charNote: 'সরাসরি এবং যৌথ গবেষণা সুবিধার মাধ্যমে প্রয়োগকৃত বিশ্লেষণ ও মাইক্রোস্কোপি পদ্ধতি।',
      docTitle: 'গবেষণা ডকুমেন্টেশন ও যোগাযোগ',
    },
    thesis: {
      kicker: 'স্নাতক থিসিস ও প্রকল্প',
      title: 'TiO₂-ভিত্তিক ফটোক্যাটালিস্ট ন্যানোকম্পোজিট: ফটোক্যাটালিটিক প্রয়োগ',
      subtitle:
        'সংশ্লেষণ প্যারামিটার, পদার্থের গঠন, অপটিক্যাল বৈশিষ্ট্য ও ফটোক্যাটালিটিক রঞ্জক বিয়োজন দক্ষতার অনুসন্ধান।',
      overviewTitle: 'গবেষণার সংক্ষিপ্ত বিবরণ',
      activitiesTitle: 'প্রধান গবেষণা কার্যক্রম',
      resultsTitle: 'প্রধান পরীক্ষামূলক ফলাফল',
      workflowTitle: 'গবেষণা কর্মপ্রবাহের ডায়াগ্রাম',
      galleryTitle: 'থিসিস ও পরীক্ষামূলক চিত্রসমূহ',
    },
    publications: {
      kicker: 'বৈজ্ঞানিক প্রকাশনা',
      title: 'প্রকাশনা ও সম্মেলন উপস্থাপনা',
      subtitle:
        'চলমান বৈজ্ঞানিক অবদানের দলিল হিসেবে পিয়ার-রিভিউড গবেষণা, পর্যালোচনাধীন পাণ্ডুলিপি এবং সম্মেলন পোস্টার।',
      filterAll: 'সকল প্রকাশনা',
      filterPublished: 'প্রকাশিত',
      filterReview: 'পর্যালোচনাধীন',
      filterPrep: 'প্রস্তুতিধীন',
      filterPoster: 'উপস্থাপনা',
    },
    vision: {
      kicker: 'দীর্ঘমেয়াদি বৈজ্ঞানিক দিকনির্দেশনা',
      title: 'উন্নত পদার্থবিজ্ঞান ও ন্যানোটেকনোলজিতে ক্যারিয়ার গঠন',
      subtitle:
        'ন্যানোম্যাটেরিয়ালস সংশ্লেষণ অভিজ্ঞতাকে ব্যাটারি ম্যাটেরিয়ালস ও সবুজ হাইড্রোজেন ক্যাটালিসিস গবেষণার সাথে সংযুক্ত করা।',
      primaryTitle: 'প্রধান গবেষণার দিকসমূহ',
      interTitle: 'আন্তঃবিভাগীয় আগ্রহ',
      roadmapTitle: 'পাঁচ-স্তরের গবেষণা উন্নয়ন রোডম্যাপ',
      roadmapNote: 'জ্বালানি ও কার্যকরী পদার্থ গবেষণায় স্বতন্ত্র নেতৃত্বের কৌশলগত ধাপসমূহ।',
    },
    hub: {
      kicker: 'দ্বিভাষিক শিক্ষামূলক উদ্যোগ',
      title: 'এডুকেশন অ্যান্ড রিসার্চ হাব',
      tagline: 'ভালোভাবে শিখুন। সুযোগ আবিষ্কার করুন। ভবিষ্যৎ গড়ুন।',
      mission:
        'বিশেষত বাংলাদেশ ও নেপালের শিক্ষার্থীদের মাঝে সহজলভ্য শিক্ষামূলক রিসোর্স, বৃত্তির তথ্য, একাডেমিক নির্দেশনা ও প্রাথমিক গবেষণা জ্ঞান ছড়িয়ে দেওয়া।',
      socialTitle: 'সংযুক্তি ও শিক্ষামূলক চ্যানেলসমূহ',
      videoTitle: 'গবেষণা ও শিক্ষামূলক ভিডিও শোকেস',
    },
    contact: {
      kicker: 'একাডেমিক ও পেশাগত যোগাযোগ',
      title: 'সংযুক্ত হন ও সহযোগিতা করুন',
      subtitle:
        'MS/PhD তত্ত্বাবধান, গবেষণা সহকারীর সুযোগ, একাডেমিক সহযোগিতা এবং পেশাগত নেটওয়ার্কিং নিয়ে আলোচনার জন্য উন্মুক্ত।',
      formTitle: 'বার্তা পাঠান',
      privacyNotice:
        'আপনার বার্তাটি স্থানীয়ভাবে যাচাই করে সরাসরি ইমেইল বা WhatsApp-এ পাঠানো হয়; কোনো তৃতীয় পক্ষের সার্ভারে সংরক্ষণ করা হয় না।',
      submitBtn: 'ইমেইলে পাঠান',
    },
    footer: {
      role: 'বি.এসসি. ইন অ্যাপ্লাইড কেমিস্ট্রি অ্যান্ড কেমিক্যাল ইঞ্জিনিয়ারিং · নিবন্ধিত প্রকৌশলী (NEC Reg. 99473)',
      academicHeading: 'একাডেমিক পোর্টফোলিও',
      researchHeading: 'গবেষণা ও প্রকাশনা',
      resourcesHeading: 'কমিউনিটি ও রিসোর্স',
      rights: 'মোঃ মোবাশ্বির রেজা। সর্বস্বত্ব সংরক্ষিত।',
    },
  },
  ne: {
    nav: {
      home: 'गृहपृष्ठ',
      about: 'परिचय',
      academic: 'शैक्षिक',
      research: 'अनुसन्धान',
      publications: 'प्रकाशनहरू',
      hub: 'एजुकेसन हब',
      contact: 'सम्पर्क',
      academicProfile: 'शैक्षिक प्रोफाइल र शिक्षा',
      technicalSkills: 'प्राविधिक सीपहरू',
      credentials: 'प्रमाणपत्र, पुरस्कार र सिभी',
      researchExp: 'BCSIR अनुसन्धान अनुभव',
      thesis: 'स्नातक शोधपत्र (Thesis)',
      researchVision: 'भावी अनुसन्धान दृष्टिकोण',
      teaching: 'शिक्षण र सेवा',
      blog: 'ब्लग र स्रोतहरू',
      gallery: 'वैज्ञानिक ग्यालेरी',
    },
    hero: {
      kicker: 'केमिकल इन्जिनियरिङ स्नातक · ऊर्जा सामग्री अनुसन्धानकर्ता',
      headline: 'मो. मोबशिर रेजा',
      subheadline: 'ब्याट्री सामग्री | हाइड्रोजन उत्पादन उत्प्रेरक | न्यानोम्याटेरियल्स अनुसन्धान',
      intro:
        'म उत्कृष्ट शैक्षिक नतिजा र TiO₂, Cu₂O, CuS, γ-Al₂O₃, ZnO तथा GO/ZnO-आधारित न्यानोम्याटेरियल्स संश्लेषण, विश्लेषण (characterization) र फोटोक्याटालिटिक प्रयोगमा व्यावहारिक अनुभव भएको केमिकल इन्जिनियरिङ स्नातक हुँ। मेरो स्नातक शोधपत्र र BCSIR अनुसन्धान अनुभवमा आधारित रहेर, आगामी स्नातकोत्तर अनुसन्धानमा उन्नत ब्याट्री सामग्री र हरित हाइड्रोजन उत्पादनका उत्प्रेरक विकासमा केन्द्रित छु।',
      interestsLabel: 'मुख्य अनुसन्धान क्षेत्र',
      interests:
        'ब्याट्री सामग्री (Li-ion / Na-ion) · हाइड्रोजन उत्पादन उत्प्रेरक (HER / OER / वाटर स्प्लिटिङ) · सेमिकन्डक्टर हेटेरो जङ्क्सन · न्यानोम्याटेरियल्स संश्लेषण',
      btnResearch: 'अनुसन्धान हेर्नुहोस्',
      btnProfile: 'शैक्षिक प्रोफाइल',
      btnCV: 'शैक्षिक सिभी',
      btnVision: 'अनुसन्धान दृष्टिकोण',
      btnContact: 'सम्पर्क गर्नुहोस्',
      imageCaption: 'स्तरीय सेमिकन्डक्टर हेटेरो जङ्क्सन चित्रण',
    },
    home: {
      achievementsTitle: 'शैक्षिक र व्यावसायिक झलक',
      achievementsSubtitle: 'अन्तर्राष्ट्रिय MS र PhD कार्यक्रमका लागि अनुसन्धान तयारी दर्शाउने प्रमुख उपलब्धिहरू।',
      focusTitle: 'अनुसन्धानका मुख्य क्षेत्रहरू',
      focusSubtitle:
        'मुख्य अनुसन्धान रुचि र केन्द्रबिन्दु: इलेक्ट्रोकेमिकल ऊर्जा भण्डारण (ब्याट्री तथा सम्बन्धित प्रणालीहरू), हरित हाइड्रोजन उत्प्रेरक र दिगो पानी प्रशोधनका लागि उन्नत कार्यात्मक पदार्थ तथा न्यानोमटेरियल्सको संश्लेषण र विकास।',
      philosophyLabel: 'व्यक्तिगत अनुसन्धान दर्शन',
      philosophyQuote:
        '“मेरो उद्देश्य कडा वैज्ञानिक अनुसन्धान, निरन्तर सिकाइ र व्यावहारिक सामग्री विकासको संयोजन गरी दिगो प्रविधि र अर्थपूर्ण वैज्ञानिक प्रगतिमा योगदान पुर्‍याउनु हो।”',
      updatesTitle: 'हालैका शैक्षिक अद्यावधिकहरू',
      updatesSubtitle: 'प्रकाशन, व्यावसायिक तालिम र शैक्षिक प्रस्तुतिहरूका प्रमुख कोशेढुङ्गाहरू।',
      hubTeaserLabel: 'शैक्षिक पहल',
      hubTeaserTitle: 'एजुकेसन एण्ड रिसर्च हब',
      hubTeaserDesc:
        'नेपाली, बङ्गलादेशी र अन्तर्राष्ट्रिय विद्यार्थीहरूका लागि IELTS मार्गदर्शन, छात्रवृत्ति जानकारी, शैक्षिक योजना र आधारभूत अनुसन्धान स्रोतहरू साझा गर्ने बहुभाषिक पहल।',
      hubTeaserBtn: 'एजुकेसन एण्ड रिसर्च हब हेर्नुहोस्',
      exploreVision: 'अनुसन्धान दृष्टिकोण पढ्नुहोस्',
      centralMessage:
        'न्यानोटेक्नोलोजी, वैज्ञानिक सिकाइ र दिगो नवप्रवर्तनमार्फत सामग्री अनुसन्धानलाई अघि बढाउने।',
    },
    about: {
      kicker: 'शैक्षिक जीवनी',
      title: 'मो. मोबशिर रेजाको परिचय',
      subtitle:
        'ऊर्जा न्यानोम्याटेरियल्स, प्रयोगात्मक अनुशासन र सहज विज्ञान शिक्षाप्रति प्रतिबद्ध केमिकल इन्जिनियरिङ स्नातक।',
      valuesTitle: 'मूल मान्यताहरू',
      valuesSubtitle: 'मेरो वैज्ञानिक प्रशिक्षण, सहकार्य र शिक्षणलाई मार्गदर्शन गर्ने सिद्धान्तहरू।',
    },
    academic: {
      kicker: 'शैक्षिक प्रोफाइल र शिक्षा',
      title: 'औपचारिक शिक्षा र पाठ्यक्रम',
      subtitle:
        'एप्लाइड केमिस्ट्री एण्ड केमिकल इन्जिनियरिङमा स्नातक आधार, व्यवस्थित पाठ्यक्रम र शैक्षिक सम्मानहरू।',
      educationTitle: 'शैक्षिक यात्रा',
      courseworkTitle: 'सम्बन्धित स्नातक पाठ्यक्रम',
      scholarshipTitle: 'शैक्षिक छात्रवृत्ति',
      quickLinksTitle: 'सम्बन्धित शैक्षिक खण्डहरू',
    },
    research: {
      kicker: 'अनुसन्धान अनुभव',
      title: 'BCSIR मा अनुसन्धान सहायक अनुभव',
      subtitle:
        'बङ्गलादेश काउन्सिल अफ साइन्टिफिक एण्ड इन्डस्ट्रियल रिसर्च (BCSIR), राजशाही — न्यानोम्याटेरियल्स संश्लेषण, वेट-केमिकल प्रक्रिया र विश्लेषण सहयोग।',
      respTitle: 'अनुसन्धान जिम्मेवारीहरू',
      materialsTitle: 'अध्ययन गरिएका सामग्रीहरू',
      materialsNote: 'प्रयोगशाला र शोधपत्र कार्यमा अध्ययन गरिएका मेटल अक्साइड, सल्फाइड, सेरामिक र कार्बन–अक्साइड न्यानोसंरचनाहरू।',
      charTitle: 'विश्लेषण प्रविधि र कार्यक्षेत्र',
      charNote: 'प्रत्यक्ष तथा सहकार्यमूलक प्रयोगशाला सुविधाहरूमार्फत प्रयोग गरिएका विश्लेषण र माइक्रोस्कोपी विधिहरू।',
      docTitle: 'अनुसन्धान अभिलेखीकरण र सञ्चार',
    },
    thesis: {
      kicker: 'स्नातक शोधपत्र र परियोजना',
      title: 'फोटोक्याटालिटिक प्रयोगका लागि TiO₂-आधारित फोटोक्याटालिस्ट न्यानोकम्पोजिट',
      subtitle:
        'संश्लेषण मापदण्ड, सामग्री संरचना, अप्टिकल गुण र फोटोक्याटालिटिक रङ्ग विघटन क्षमताको अध्ययन।',
      overviewTitle: 'अनुसन्धान सारांश',
      activitiesTitle: 'मुख्य अनुसन्धान गतिविधिहरू',
      resultsTitle: 'प्रमुख प्रयोगात्मक नतिजाहरू',
      workflowTitle: 'अनुसन्धान कार्यप्रवाह रेखाचित्र',
      galleryTitle: 'शोधपत्र र प्रयोगात्मक चित्रहरू',
    },
    publications: {
      kicker: 'वैज्ञानिक प्रकाशनहरू',
      title: 'प्रकाशन तथा सम्मेलन प्रस्तुतिहरू',
      subtitle:
        'निरन्तर वैज्ञानिक योगदान दर्शाउने पियर-रिभ्यूड अनुसन्धान, समीक्षाधीन पाण्डुलिपि र सम्मेलन पोस्टरहरू।',
      filterAll: 'सबै प्रकाशन',
      filterPublished: 'प्रकाशित',
      filterReview: 'समीक्षाधीन',
      filterPrep: 'तयारीमा',
      filterPoster: 'प्रस्तुतिहरू',
    },
    vision: {
      kicker: 'दीर्घकालीन वैज्ञानिक दिशा',
      title: 'उन्नत सामग्री विज्ञान र न्यानोटेक्नोलोजीमा करियर निर्माण',
      subtitle:
        'न्यानोम्याटेरियल्स संश्लेषण अनुभवलाई ब्याट्री सामग्री र हरित हाइड्रोजन उत्प्रेरक अनुसन्धानसँग जोड्दै।',
      primaryTitle: 'मुख्य अनुसन्धान दिशाहरू',
      interTitle: 'अन्तरविषयक रुचिहरू',
      roadmapTitle: 'पाँच-चरणीय अनुसन्धान विकास रोडम्याप',
      roadmapNote: 'ऊर्जा र कार्यात्मक सामग्री अनुसन्धानमा स्वतन्त्र नेतृत्वतर्फको रणनीतिक प्रगति।',
    },
    hub: {
      kicker: 'बहुभाषिक शैक्षिक पहल',
      title: 'एजुकेसन एण्ड रिसर्च हब',
      tagline: 'राम्रोसँग सिक्नुहोस्। अवसर खोज्नुहोस्। भविष्य निर्माण गर्नुहोस्।',
      mission:
        'विशेष गरी नेपाल र बङ्गलादेशका विद्यार्थीहरूसँग सहज शैक्षिक स्रोत, छात्रवृत्ति जानकारी, शैक्षिक मार्गदर्शन र आधारभूत अनुसन्धान ज्ञान साझा गर्नु।',
      socialTitle: 'जोडिनुहोस् र शैक्षिक च्यानलहरू',
      videoTitle: 'अनुसन्धान र शैक्षिक भिडियो प्रदर्शन',
    },
    contact: {
      kicker: 'शैक्षिक र व्यावसायिक सम्पर्क',
      title: 'सम्पर्क र सहकार्य गर्नुहोस्',
      subtitle:
        'MS/PhD सुपरिवेक्षण, अनुसन्धान सहायक अवसर, शैक्षिक सहकार्य र व्यावसायिक नेटवर्किङका लागि खुला।',
      formTitle: 'सन्देश पठाउनुहोस्',
      privacyNotice:
        'तपाईंको सन्देश स्थानीय रूपमा प्रमाणित भई सिधै इमेल वा WhatsApp मा खुल्छ; कुनै तेस्रो पक्षको सर्भरमा सुरक्षित गरिँदैन।',
      submitBtn: 'इमेलमार्फत पठाउनुहोस्',
    },
    footer: {
      role: 'बी.एस.सी. एप्लाइड केमिस्ट्री एण्ड केमिकल इन्जिनियरिङ · दर्ता प्राप्त केमिकल इन्जिनियर (NEC Reg. 99473)',
      academicHeading: 'शैक्षिक पोर्टफोलियो',
      researchHeading: 'अनुसन्धान र प्रकाशन',
      resourcesHeading: 'समुदाय र स्रोतहरू',
      rights: 'मो. मोबशिर रेजा। सर्वाधिकार सुरक्षित।',
    },
  },
};
