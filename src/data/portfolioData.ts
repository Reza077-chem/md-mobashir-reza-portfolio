export const PROFILE = {
  fullName: 'Md Mobashir Reza',
  fullNameBn: 'মোঃ মোবাশ্বির রেজা',
  degreeShort: 'B.Sc. in Applied Chemistry & Chemical Engineering',
  degreeFull: 'B.Sc. in Applied Chemistry and Chemical Engineering (ACCE)',
  university: 'Islamic University, Kushtia-7003, Bangladesh',
  studyPeriod: 'February 2020 – November 2025',
  cgpa: '3.69 / 4.00',
  standing: 'Ranked 2nd among 40 international students; top 10% of graduating class (per CV)',
  necTitle: 'General Registered Engineer — Chemical Engineering',
  necOrg: 'Nepal Engineering Council',
  necNumber: '99473',
  email: 'mdreza.iu.01@gmail.com',
  whatsappNumber: '+9779801772666',
  whatsappDisplay: '+977 980-1772666',
  whatsappUrl: 'https://wa.me/9779801772666',
  linkedin: 'https://www.linkedin.com/in/mdreza11b98',
  locationNote: 'Kathmandu, Nepal / Kushtia, Bangladesh',
};

export interface CourseworkCategory {
  id: string;
  category: string;
  categoryBn: string;
  courses: string[];
}

export const COURSEWORK_CATEGORIES: CourseworkCategory[] = [
  {
    id: 'materials',
    category: 'Materials & Nanotechnology',
    categoryBn: 'পদার্থবিজ্ঞান ও ন্যানোটেকনোলজি',
    courses: [
      'Materials Science',
      'Nanomaterials and Nanotechnology',
      'Polymer Chemistry',
    ],
  },
  {
    id: 'chemistry',
    category: 'Physical & Applied Chemistry',
    categoryBn: 'ভৌত ও ফলিত রসায়ন',
    courses: [
      'Electrochemistry',
      'Chemical Reaction Kinetics',
      'Medicinal Chemistry',
    ],
  },
  {
    id: 'engineering',
    category: 'Chemical Engineering Fundamentals',
    categoryBn: 'কেমিক্যাল ইঞ্জিনিয়ারিং মৌলিক বিষয়',
    courses: [
      'Thermodynamics',
      'Transport Phenomena',
      'Heat Transfer',
      'Mass Transfer',
      'Fluid Mechanics',
    ],
  },
];

export interface MaterialCard {
  formula: string;
  name: string;
  classLabel: string;
  note: string;
  noteBn: string;
}

export const MATERIALS_STUDIED: MaterialCard[] = [
  {
    formula: 'TiO₂',
    name: 'Titanium Dioxide',
    classLabel: 'Semiconductor Oxide',
    note: 'Core photocatalyst investigated in undergraduate thesis via hydrothermal synthesis.',
    noteBn: 'স্নাতক থিসিসে হাইড্রোথার্মাল সংশ্লেষণের মাধ্যমে গবেষণাকৃত মূল ফটোক্যাটালিস্ট।',
  },
  {
    formula: 'TiO₂/C₃N₄',
    name: 'Titanium Dioxide / Graphitic Carbon Nitride',
    classLabel: 'Heterojunction Nanocomposite',
    note: 'Fabricated to explore optical response and photocatalytic dye degradation performance.',
    noteBn: 'অপটিক্যাল বৈশিষ্ট্য ও ফটোক্যাটালিটিক রঞ্জক বিয়োজন দক্ষতা অধ্যয়নের জন্য প্রস্তুতকৃত।',
  },
  {
    formula: 'Cu₂O',
    name: 'Copper(I) Oxide',
    classLabel: 'PVA-Capped FCC Nanoparticle',
    note: 'Studied via rapid microwave-assisted synthesis with crystallographic and DFT exploration (manuscript under review).',
    noteBn: 'দ্রুত মাইক্রোওয়েভ-সহায়তাকৃত সংশ্লেষণ, ক্রিস্টালোগ্রাফিক ও ডিএফটি বিশ্লেষণসহ অধ্যয়নকৃত (পাণ্ডুলিপি পর্যালোচনাধীন)।',
  },
  {
    formula: 'γ-Al₂O₃',
    name: 'Gamma-Alumina',
    classLabel: 'Nanocrystalline Ceramic',
    note: 'Co-authored investigation on crystal growth behavior in high-pressure spark plasma sintered material.',
    noteBn: 'হাই-প্রেশার স্পার্ক প্লাজমা সিন্টার্ড ন্যানোক্রিস্টালাইন γ-অ্যালুমিনার ক্রিস্টাল গ্রোথ বিশ্লেষণে সহ-লেখক হিসেবে কাজ।',
  },
  {
    formula: 'CuS',
    name: 'Hexagonal Copper Sulfide',
    classLabel: 'Metal Sulfide Nanoparticle',
    note: 'Presented as a research poster on rapid microwave-assisted green synthesis for environmental applications.',
    noteBn: 'পরিবেশগত প্রয়োগের জন্য দ্রুত মাইক্রোওয়েভ-সহায়তাকৃত সবুজ সংশ্লেষণ বিষয়ক গবেষণা পোস্টার উপস্থাপন।',
  },
  {
    formula: 'ZnO',
    name: 'Zinc Oxide',
    classLabel: 'Metal Oxide Semiconductor',
    note: 'Supported wet-chemical preparation and characterization workflows (per CV/BCSIR record).',
    noteBn: 'ওয়েট-কেমিক্যাল প্রস্তুতি ও ক্যারেক্টারাইজেশন কার্যক্রমে সহায়তা (সিভি/বিসিএসআইআর রেকর্ড অনুযায়ী)।',
  },
  {
    formula: 'CuO',
    name: 'Copper(II) Oxide',
    classLabel: 'Transition Metal Oxide',
    note: 'Included in nanomaterial synthesis and documentation activities (per CV/BCSIR record).',
    noteBn: 'ন্যানোম্যাটেরিয়াল সংশ্লেষণ ও ডকুমেন্টেশন কার্যক্রমের অন্তর্ভুক্ত (সিভি/বিসিএসআইআর রেকর্ড অনুযায়ী)।',
  },
  {
    formula: 'GO/ZnO',
    name: 'Graphene Oxide / Zinc Oxide',
    classLabel: 'Carbon–Oxide Nanocomposite',
    note: 'Explored within nanocomposite wet-chemical preparation workflows (per CV/BCSIR record).',
    noteBn: 'ন্যানোকম্পোজিট ওয়েট-কেমিক্যাল প্রস্তুতি কার্যক্রমের আওতায় অধ্যয়নকৃত (সিভি/বিসিএসআইআর রেকর্ড অনুযায়ী)।',
  },
];

export interface CharacterizationTechnique {
  code: string;
  name: string;
  nameBn: string;
  involvement: 'Direct Support & Analysis' | 'Collaborative Characterization' | 'Sample Preparation & Collaborative';
  purpose: string;
  purposeBn: string;
  dataOutput: string;
  schematicId: 'xrd' | 'dls' | 'ftir' | 'uvvis' | 'sem' | 'tem' | 'edx';
}

export const CHARACTERIZATION_TECHNIQUES: CharacterizationTechnique[] = [
  {
    code: 'XRD',
    name: 'X-Ray Diffraction',
    nameBn: 'এক্স-রে ডিফ্র্যাকশন (XRD)',
    involvement: 'Direct Support & Analysis',
    purpose: 'Investigates crystalline phases, crystal structure, peak positions, and crystallographic characteristics using diffraction patterns.',
    purposeBn: 'ডিফ্র্যাকশন প্যাটার্নের মাধ্যমে ক্রিস্টালাইন ফেজ, ক্রিস্টাল গঠন, পিক অবস্থান ও ক্রিস্টালোগ্রাফিক বৈশিষ্ট্য পরীক্ষা করে।',
    dataOutput: 'Diffraction angle (2θ) vs. intensity profiles; phase identification',
    schematicId: 'xrd',
  },
  {
    code: 'UV–Vis',
    name: 'UV–Visible Spectroscopy',
    nameBn: 'ইউভি-ভিজিবল স্পেকট্রোস্কোপি (UV–Vis)',
    involvement: 'Direct Support & Analysis',
    purpose: 'Examines optical absorption behavior and supports analysis of optical properties and photocatalytic dye degradation experiments.',
    purposeBn: 'অপটিক্যাল শোষণ বৈশিষ্ট্য পরীক্ষা করে এবং অপটিক্যাল ধর্ম ও ফটোক্যাটালিটিক রঞ্জক বিয়োজন পরীক্ষায় সহায়তা করে।',
    dataOutput: 'Wavelength (nm) vs. absorbance curves; degradation monitoring',
    schematicId: 'uvvis',
  },
  {
    code: 'FTIR',
    name: 'Fourier-Transform Infrared Spectroscopy',
    nameBn: 'ফুরিয়ার-ট্রান্সফর্ম ইনফ্রারেড স্পেকট্রোস্কোপি (FTIR)',
    involvement: 'Sample Preparation & Collaborative',
    purpose: 'Helps identify vibrational features associated with chemical bonds and surface functional groups in synthesized nanomaterials.',
    purposeBn: 'সংশ্লেষিত ন্যানোম্যাটেরিয়ালে রাসায়নিক বন্ধন ও পৃষ্ঠের কার্যকরী মূলকের কম্পনজনিত বৈশিষ্ট্য শনাক্ত করতে সহায়তা করে।',
    dataOutput: 'Wavenumber (cm⁻¹) vs. transmittance bands',
    schematicId: 'ftir',
  },
  {
    code: 'DLS',
    name: 'Dynamic Light Scattering',
    nameBn: 'ডায়নামিক লাইট স্ক্যাটারিং (DLS)',
    involvement: 'Sample Preparation & Collaborative',
    purpose: 'Estimates hydrodynamic particle-size distributions in suspension and provides polydispersity information. Zeta potential requires appropriate electrokinetic measurement capabilities.',
    purposeBn: 'সাসপেনশনে কণার আকারের বণ্টন ও পলিডিস্পারসিটি সম্পর্কে ধারণা দেয়। জেটা পটেনশিয়ালের জন্য উপযুক্ত ইলেকট্রোকাইনেটিক পরিমাপ ব্যবস্থা প্রয়োজন হয়।',
    dataOutput: 'Size distribution by intensity & polydispersity index (PDI)',
    schematicId: 'dls',
  },
  {
    code: 'SEM',
    name: 'Scanning Electron Microscopy',
    nameBn: 'স্ক্যানিং ইলেকট্রন মাইক্রোস্কোপি (SEM)',
    involvement: 'Collaborative Characterization',
    purpose: 'Provides surface morphology information, particle aggregation features, and micro/nanoscale surface texture.',
    purposeBn: 'পৃষ্ঠের গঠনাকৃতি (মরফোলজি), কণার সমষ্টিকরণ ও মাইক্রো/ন্যানো-স্কেলের পৃষ্ঠতলীয় বৈশিষ্ট্য প্রদর্শন করে।',
    dataOutput: 'Surface micrographs across magnification scales',
    schematicId: 'sem',
  },
  {
    code: 'TEM',
    name: 'Transmission Electron Microscopy',
    nameBn: 'ট্রান্সমিশন ইলেকট্রন মাইক্রোস্কোপি (TEM)',
    involvement: 'Collaborative Characterization',
    purpose: 'Provides high-resolution information about internal structure, particle boundaries, and nanoscale morphology.',
    purposeBn: 'অভ্যন্তরীণ গঠন, কণার সীমানা ও ন্যানোস্কেল মরফোলজি সম্পর্কে উচ্চ-রেজোলিউশন তথ্য প্রদান করে।',
    dataOutput: 'Internal nanoscale transmission micrographs',
    schematicId: 'tem',
  },
  {
    code: 'EDX',
    name: 'Energy-Dispersive X-Ray Spectroscopy',
    nameBn: 'এনার্জি-ডিসপারসিভ এক্স-রে স্পেকট্রোস্কোপি (EDX)',
    involvement: 'Collaborative Characterization',
    purpose: 'Helps investigate elemental composition and confirm presence of target elements alongside electron microscopy.',
    purposeBn: 'ইলেকট্রন মাইক্রোস্কোপির পাশাপাশি মৌলিক উপাদানগত গঠন যাচাই করতে সহায়তা করে।',
    dataOutput: 'Characteristic X-ray energy peaks & elemental signals',
    schematicId: 'edx',
  },
];

export interface PublicationItem {
  id: string;
  type: 'published' | 'under-review' | 'poster';
  statusLabel: string;
  statusLabelBn: string;
  title: string;
  authors: string;
  authorNote: string;
  venue: string;
  year: string;
  summary: string;
  summaryBn: string;
  focusAreas: string[];
  verificationNote: string;
  doi?: string;
}

export const PUBLICATIONS: PublicationItem[] = [
  {
    id: 'pub-gamma-alumina-2026',
    type: 'published',
    statusLabel: 'Published (Verify Publisher Record)',
    statusLabelBn: 'প্রকাশিত (প্রকাশকের রেকর্ড যাচাইযোগ্য)',
    title: 'Crystal Growth Behavior of High-Pressure Induced Spark Plasma Sintered Nanocrystalline γ-Alumina: Crystallographic Parameter Investigation Insights',
    authors: 'S. Mondal, …, M. M. Reza, et al.',
    authorNote: 'CV lists S. Mondal as first author and M. M. Reza among co-authors. Complete author list will be added once verified against the publisher record.',
    venue: 'Chemistry of Inorganic Materials',
    year: '2026',
    summary: 'Investigates crystal growth behavior and crystallographic parameters of nanocrystalline γ-Al₂O₃ processed via high-pressure induced spark plasma sintering.',
    summaryBn: 'হাই-প্রেশার স্পার্ক প্লাজমা সিন্টারিং প্রক্রিয়ায় প্রস্তুত ন্যানোক্রিস্টালাইন γ-Al₂O₃-এর ক্রিস্টাল বৃদ্ধি ও ক্রিস্টালোগ্রাফিক প্যারামিটার বিশ্লেষণ।',
    focusAreas: ['γ-Al₂O₃', 'Crystallography', 'Spark Plasma Sintering', 'Nanocrystalline Ceramics'],
    verificationNote: 'Official DOI and complete author order to be appended upon publisher record confirmation. No fabricated identifier is displayed.',
  },
  {
    id: 'pub-cu2o-review',
    type: 'under-review',
    statusLabel: 'Manuscript Under Review',
    statusLabelBn: 'পাণ্ডুলিপি পর্যালোচনাধীন',
    title: 'Rapid Microwave-Radiation Induced PVA-Capped FCC Copper(I) Oxide Nanoparticles: Crystallographic and Density Functional Theory Exploration Insights',
    authors: 'Author list to be confirmed upon publication',
    authorNote: 'Final author list, journal spelling, and manuscript status should be confirmed before public citation.',
    venue: 'Nanostructure',
    year: 'Under Review',
    summary: 'Explores rapid microwave-assisted synthesis of PVA-capped FCC Cu₂O nanoparticles, combining crystal structure analysis, optical behavior, nanoparticle characterization, and density functional theory (DFT) insights.',
    summaryBn: 'দ্রুত মাইক্রোওয়েভ-সহায়তায় PVA-ক্যাপড FCC Cu₂O ন্যানোকণার সংশ্লেষণ, ক্রিস্টাল গঠন, অপটিক্যাল বৈশিষ্ট্য, ক্যারেক্টারাইজেশন এবং ডিএফটি বিশ্লেষণ।',
    focusAreas: ['Cu₂O', 'Microwave-Assisted Synthesis', 'PVA Capping', 'DFT Exploration'],
    verificationNote: 'Explicitly listed as Under Review — not an accepted or published article.',
  },
  {
    id: 'poster-cus-2025',
    type: 'poster',
    statusLabel: 'Research Poster Presentation',
    statusLabelBn: 'গবেষণা পোস্টার উপস্থাপনা',
    title: 'Rapid Microwave-Assisted Green Synthesis of Hexagonal CuS Nanoparticles for Advanced Environmental Applications',
    authors: 'Md Mobashir Reza',
    authorNote: 'Presented at Islamic University, Bangladesh.',
    venue: 'Islamic University, Bangladesh',
    year: 'December 2025',
    summary: 'Academic research poster presenting microwave-assisted green synthesis of hexagonal CuS nanoparticles and communicating their potential relevance for environmental applications.',
    summaryBn: 'উন্নত পরিবেশগত প্রয়োগের জন্য হেক্সাগোনাল CuS ন্যানোকণার দ্রুত মাইক্রোওয়েভ-সহায়তাকৃত সবুজ সংশ্লেষণ নিয়ে একাডেমিক পোস্টার উপস্থাপনা।',
    focusAreas: ['CuS', 'Green Synthesis', 'Microwave Method', 'Environmental Applications'],
    verificationNote: 'Actual poster image can be attached via the Poster Preview control below or permanently placed in public assets.',
  },
];

export interface ResearchDirection {
  id: string;
  tier: 'primary' | 'interdisciplinary';
  code: string;
  title: string;
  titleBn: string;
  subtitle: string;
  subtitleBn: string;
  description: string;
  descriptionBn: string;
  topics: string[];
  contextNote?: string;
}

export const RESEARCH_DIRECTIONS: ResearchDirection[] = [
  {
    id: 'catalysis',
    tier: 'primary',
    code: 'A',
    title: 'Catalyst Development for Hydrogen Production',
    titleBn: 'হাইড্রোজেন উৎপাদনের জন্য ক্যাটালিস্ট উন্নয়ন',
    subtitle: 'Central Research Priority — bridging photocatalysis to green H₂',
    subtitleBn: 'মূল গবেষণার অগ্রাধিকার — ফটোক্যাটালিসিস থেকে সবুজ হাইড্রোজেন উৎপাদন',
    description: 'Building on my wet-chemical synthesis experience with TiO₂-, Cu₂O-, CuS-, γ-Al₂O₃-, ZnO-, CuO-, and GO/ZnO-based nanomaterials, my primary goal is developing efficient, durable, and low-cost catalysts for photocatalytic and electrocatalytic hydrogen production (water splitting, HER, and OER) through heterojunction engineering, defect control, and interfacial charge-transfer optimization.',
    descriptionBn: 'TiO₂, Cu₂O, CuS, γ-Al₂O₃, ZnO, CuO এবং GO/ZnO-ভিত্তিক ন্যানোম্যাটেরিয়ালসের ওয়েট-কেমিক্যাল সংশ্লেষণ অভিজ্ঞতার ওপর নির্ভর করে হেটারোজাংশন ডিজাইন, ডিফেক্ট ইঞ্জিনিয়ারিং ও চার্জ-ট্রান্সফার উন্নয়নের মাধ্যমে ফটোক্যাটালিটিক ও ইলেকট্রোক্যাটালিটিক হাইড্রোজেন উৎপাদনের (ওয়াটার স্প্লিটিং, HER ও OER) জন্য দক্ষ ও টেকসই ক্যাটালিস্ট উন্নয়ন।',
    topics: [
      'Photocatalytic hydrogen evolution (H₂)',
      'Electrocatalysts for HER & OER (water splitting)',
      'Semiconductor heterojunctions & nanocomposites',
      'Earth-abundant metal oxide & sulfide catalysts',
      'Surface functionalization & polymer capping',
      'Defect engineering & active-site tuning',
      'Interfacial charge-transfer kinetics',
      'Structure–property–performance relationships',
    ],
  },
  {
    id: 'energy',
    tier: 'primary',
    code: 'B',
    title: 'Battery Materials & Electrochemical Energy Storage',
    titleBn: 'ব্যাটারি ম্যাটেরিয়ালস ও তড়িৎ-রাসায়নিক শক্তি সঞ্চয়',
    subtitle: 'Core Graduate Research Focus — targeted MS/PhD direction',
    subtitleBn: 'স্নাতকোত্তর গবেষণার অন্যতম মূল লক্ষ্য',
    description: 'Strongly focused on advancing nanostructured electrode materials, oxide/sulfide/carbon composites, and stable electrode–electrolyte interfaces for next-generation lithium-ion and sodium-ion batteries, alongside broader interests in fuel cells and sustainable energy conversion. These are targeted postgraduate research goals rather than completed prior battery-testing experience.',
    descriptionBn: 'পরবর্তী প্রজন্মের লিথিয়াম-আয়ন ও সোডিয়াম-আয়ন ব্যাটারির জন্য ন্যানোস্ট্রাকচার্ড ইলেকট্রোড পদার্থ, অক্সাইড/সালফাইড/কার্বন কম্পোজিট এবং স্থিতিশীল ইলেকট্রোড–ইলেকট্রোলাইট ইন্টারফেস উন্নয়নে গভীর আগ্রহ। এগুলো আমার লক্ষ্যকৃত স্নাতকোত্তর গবেষণার ক্ষেত্র।',
    topics: [
      'Lithium-ion battery anode & cathode materials',
      'Sodium-ion battery electrode architectures',
      'Metal oxide, sulfide & carbon nanocomposites',
      'Electrode–electrolyte interface stability',
      'Solid-state & polymer nanocomposite electrolytes',
      'Fuel cell catalysts & functional membranes',
      'Perovskite solar cells & piezoelectric devices',
    ],
  },
  {
    id: 'environmental-water',
    tier: 'primary',
    code: 'C',
    title: 'Environmental Materials and Water Treatment',
    titleBn: 'পরিবেশগত পদার্থ ও পানি পরিশোধন',
    subtitle: 'Connected to undergraduate photocatalysis thesis',
    subtitleBn: 'স্নাতক পর্যায়ের ফটোক্যাটালিসিস থিসিসের সাথে সংযুক্ত',
    description: 'Extending nanomaterials experience (TiO₂, CuS, ZnO, CuO, GO/ZnO, and related nanocomposites) toward practical pollutant degradation, adsorbents, modified separation membranes, and solar-driven water purification.',
    descriptionBn: 'TiO₂, CuS, ZnO, CuO, GO/ZnO ও সংশ্লিষ্ট ন্যানোকম্পোজিট নিয়ে কাজের অভিজ্ঞতাকে দূষক বিয়োজন, অ্যাডজরবেন্ট, মেমব্রেন পরিবর্তন ও সৌর-চালিত পানি পরিশোধনের দিকে সম্প্রসারণ।',
    topics: [
      'Photocatalytic pollutant degradation',
      'Nanomaterial-based adsorbents',
      'Advanced water-treatment materials',
      'Membrane materials and surface modification',
      'Solar-driven water purification',
      'Sustainable catalytic systems',
    ],
  },
  {
    id: 'sensors-bio',
    tier: 'interdisciplinary',
    code: 'D',
    title: 'Smart Sensors and Biomedical Materials',
    titleBn: 'স্মার্ট সেন্সর ও বায়োমেডিকেল পদার্থ',
    subtitle: 'Future Interdisciplinary Interest',
    subtitleBn: 'ভবিষ্যৎ আন্তঃবিভাগীয় আগ্রহ',
    description: 'Interest in functional nanocomposites for selective sensing, diagnostic interfaces, and protective antibacterial or antiviral surface coatings.',
    descriptionBn: 'সেন্সিং ডিভাইস, ডায়াগনস্টিক ইন্টারফেস এবং জীবাণুনাশক বা ভাইরাস-প্রতিরোধী পৃষ্ঠের আবরণের জন্য কার্যকরী ন্যানোকম্পোজিট।',
    topics: [
      'Nanocomposite-based gas sensors',
      'Chemical sensors',
      'Non-invasive glucose biosensors',
      'Antibacterial & antiviral coatings',
      'Functional biomedical materials',
    ],
  },
  {
    id: 'construction-polymer',
    tier: 'interdisciplinary',
    code: 'E',
    title: 'Sustainable Construction and Polymer Composites',
    titleBn: 'টেকসই নির্মাণ ও পলিমার কম্পোজিট',
    subtitle: 'Future Interdisciplinary Interest',
    subtitleBn: 'ভবিষ্যৎ আন্তঃবিভাগীয় আগ্রহ',
    description: 'Exploring industrial-waste-derived binders, fire-retardant nano-additives, and engineered polymer nanocomposite fibers for lower-impact structural materials.',
    descriptionBn: 'শিল্পবর্জ্য-ভিত্তিক জিওপলিমার, অগ্নি-নিরোধক ন্যানো-অ্যাডিটিভ ও ত্রিমাত্রিক প্রিন্টযোগ্য পলিমার ন্যানোকম্পোজিটের সম্ভাবনা।',
    topics: [
      'Geopolymer concrete from industrial waste',
      'Fire-retardant nano-additives',
      'Nanocomposite fibres',
      '3D-printable polymer nanocomposites',
      'Sustainable construction materials',
    ],
  },
  {
    id: 'metallurgy-surface',
    tier: 'interdisciplinary',
    code: 'F',
    title: 'Metallurgy, Ceramics, and Surface Engineering',
    titleBn: 'মেটালার্জি, সিরামিক ও সারফেস ইঞ্জিনিয়ারিং',
    subtitle: 'Future Interdisciplinary Interest',
    subtitleBn: 'ভবিষ্যৎ আন্তঃবিভাগীয় আগ্রহ',
    description: 'Interest in structural ceramics, nanocrystalline alloys, and anti-corrosion protective coatings engineered for harsh industrial environments.',
    descriptionBn: 'কঠোর শিল্প পরিবেশের জন্য স্ট্রাকচারাল সিরামিক, ন্যানোক্রিস্টালাইন অ্যালয় ও ক্ষয়-প্রতিরোধী আবরণ।',
    topics: [
      'Nanocrystalline alloys',
      'Structural ceramics',
      'Anti-corrosion coatings',
      'Protective surface engineering',
      'Coatings for high-voltage insulators',
    ],
    contextNote: 'Demanding industrial energy infrastructure (for example, Qatar’s oil and gas sector) is noted strictly as a potential future application context — no existing affiliation or partnership is implied.',
  },
  {
    id: 'desalination',
    tier: 'interdisciplinary',
    code: 'G',
    title: 'Water Desalination and Membrane Technology',
    titleBn: 'পানি লবণমুক্তকরণ ও মেমব্রেন প্রযুক্তি',
    subtitle: 'Future Interdisciplinary Interest',
    subtitleBn: 'ভবিষ্যৎ আন্তঃবিভাগীয় আগ্রহ',
    description: 'Investigating antifouling reverse-osmosis membrane engineering, organic pollutant adsorption (e.g., phenol, xylene), and durable solar-assisted purification.',
    descriptionBn: 'অ্যান্টিফাউলিং রিভার্স-অসমোসিস মেমব্রেন, জৈব দূষক শোষণ ও দীর্ঘস্থায়ী সৌর পানি পরিশোধন ব্যবস্থা।',
    topics: [
      'Antifouling reverse-osmosis membranes',
      'Nanomaterial-based adsorbents',
      'Removal of organic pollutants (phenol, xylene)',
      'Solar-driven water purification',
      'Membrane surface modification & durability',
    ],
    contextNote: 'International desalination research ecosystems (such as the UNESCO Chair on Desalination and Water Treatment) are referenced only as illustrative examples of relevant global programs, with no implied affiliation.',
  },
];

export const ROADMAP_STAGES = [
  {
    stage: '01',
    title: 'Existing Foundation',
    titleBn: 'বিদ্যমান ভিত্তি',
    status: 'Completed / Active Base',
    description: 'Undergraduate degree in Applied Chemistry & Chemical Engineering, synthesis and study of TiO₂-, Cu₂O-, CuS-, γ-Al₂O₃-, ZnO-, CuO-, and GO/ZnO-based nanomaterials, and BCSIR research assistantship experience.',
    descriptionBn: 'ফলিত রসায়ন ও কেমিক্যাল ইঞ্জিনিয়ারিংয়ে স্নাতক ডিগ্রি, TiO₂, Cu₂O, CuS, γ-Al₂O₃, ZnO, CuO ও GO/ZnO-ভিত্তিক ন্যানোম্যাটেরিয়ালস সংশ্লেষণ ও গবেষণা এবং বিসিএসআইআর গবেষণা অভিজ্ঞতা।',
  },
  {
    stage: '02',
    title: 'Advanced Research Training',
    titleBn: 'উন্নত গবেষণা প্রশিক্ষণ',
    status: 'Aspirational Next Step',
    description: 'Structured postgraduate education (MS/PhD), advanced instrumentation mastery, rigorous experimental design, and computational/statistical data analysis.',
    descriptionBn: 'স্নাতকোত্তর শিক্ষা (MS/PhD), উন্নত যন্ত্রপাতি পরিচালনা, সুশৃঙ্খল পরীক্ষা নকশা এবং ডেটা বিশ্লেষণ দক্ষতা বৃদ্ধি।',
  },
  {
    stage: '03',
    title: 'Focused Energy Materials Research',
    titleBn: 'হাইড্রোজেন ও ব্যাটারি পদার্থে বিশেষায়ন',
    status: 'Aspirational Stage',
    description: 'Deep specialization aligned with supervisor expertise in catalyst development for hydrogen production (water splitting / HER / OER) and advanced battery electrode materials.',
    descriptionBn: 'গবেষণা তত্ত্বাবধায়কের নির্দেশনায় হাইড্রোজেন উৎপাদনের ক্যাটালিস্ট এবং উন্নত ব্যাটারি ইলেকট্রোড ম্যাটেরিয়ালসে গভীর বিশেষায়ন।',
  },
  {
    stage: '04',
    title: 'Advanced Research Capability',
    titleBn: 'উচ্চতর গবেষণা সক্ষমতা',
    status: 'Aspirational Stage',
    description: 'Leading reproducible experiments, publishing peer-reviewed findings responsibly, and collaborating effectively across interdisciplinary teams.',
    descriptionBn: 'নির্ভুল ও পুনরাবৃত্তিযোগ্য পরীক্ষা পরিচালনা, মানসম্মত গবেষণা প্রকাশনা এবং আন্তঃবিভাগীয় দলগত সহযোগিতা।',
  },
  {
    stage: '05',
    title: 'Long-Term Scientific Contribution',
    titleBn: 'দীর্ঘমেয়াদি বৈজ্ঞানিক অবদান',
    status: 'Long-Term Goal',
    description: 'Contributing meaningfully to functional materials development, sustainable technologies, and accessible scientific education.',
    descriptionBn: 'কার্যকরী পদার্থ উদ্ভাবন, টেকসই প্রযুক্তি এবং সহজলভ্য বিজ্ঞান শিক্ষায় দীর্ঘমেয়াদি অবদান রাখা।',
  },
];

export interface SkillGroup {
  id: string;
  title: string;
  titleBn: string;
  items: { name: string; context: 'Direct Experience' | 'Collaborative Exposure' | 'Working Familiarity' | 'Foundational' }[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'synthesis',
    title: 'Materials Synthesis',
    titleBn: 'পদার্থ সংশ্লেষণ',
    items: [
      { name: 'Hydrothermal synthesis', context: 'Direct Experience' },
      { name: 'Solvothermal synthesis', context: 'Working Familiarity' },
      { name: 'Co-precipitation', context: 'Direct Experience' },
      { name: 'Sol–gel methods', context: 'Working Familiarity' },
      { name: 'Microwave-assisted synthesis', context: 'Direct Experience' },
      { name: 'Heterojunction fabrication (TiO₂/C₃N₄)', context: 'Direct Experience' },
      { name: 'Liquid-phase polymer encapsulation', context: 'Working Familiarity' },
      { name: 'PVA capping', context: 'Direct Experience' },
      { name: 'Wet-chemical processing', context: 'Direct Experience' },
    ],
  },
  {
    id: 'wet-lab',
    title: 'Wet-Laboratory Operations',
    titleBn: 'ওয়েট-ল্যাবরেটরি কার্যক্রম',
    items: [
      { name: 'Precision micropipetting', context: 'Direct Experience' },
      { name: 'Multicomponent stock preparation', context: 'Direct Experience' },
      { name: 'Acid/base reagent handling', context: 'Direct Experience' },
      { name: 'Centrifugation & sample washing', context: 'Direct Experience' },
      { name: 'Sample prep for SEM, TEM & EDX', context: 'Collaborative Exposure' },
      { name: 'Laboratory safety & waste documentation', context: 'Direct Experience' },
      { name: 'Experimental recordkeeping', context: 'Direct Experience' },
    ],
  },
  {
    id: 'characterization',
    title: 'Materials Characterization',
    titleBn: 'পদার্থ ক্যারেক্টারাইজেশন',
    items: [
      { name: 'X-ray diffraction (XRD)', context: 'Direct Experience' },
      { name: 'UV–Visible spectroscopy', context: 'Direct Experience' },
      { name: 'Fourier-transform infrared (FTIR)', context: 'Collaborative Exposure' },
      { name: 'Dynamic light scattering (DLS)', context: 'Collaborative Exposure' },
      { name: 'Scanning electron microscopy (SEM)', context: 'Collaborative Exposure' },
      { name: 'Transmission electron microscopy (TEM)', context: 'Collaborative Exposure' },
      { name: 'Energy-dispersive X-ray (EDX)', context: 'Collaborative Exposure' },
    ],
  },
  {
    id: 'software',
    title: 'Research & Analytical Software',
    titleBn: 'গবেষণা ও বিশ্লেষণমূলক সফটওয়্যার',
    items: [
      { name: 'HighScore Plus (XRD analysis)', context: 'Working Familiarity' },
      { name: 'VESTA (crystal visualization)', context: 'Working Familiarity' },
      { name: 'OriginPro (scientific plotting)', context: 'Working Familiarity' },
      { name: 'Quantum ESPRESSO (DFT exposure)', context: 'Foundational' },
      { name: 'Python (basic data analytics)', context: 'Foundational' },
      { name: 'EndNote & Mendeley (referencing)', context: 'Working Familiarity' },
      { name: 'Microsoft Word, Excel & PowerPoint', context: 'Direct Experience' },
    ],
  },
  {
    id: 'research',
    title: 'Research & Communication Skills',
    titleBn: 'গবেষণা ও যোগাযোগ দক্ষতা',
    items: [
      { name: 'Scientific literature review', context: 'Direct Experience' },
      { name: 'Experimental planning & documentation', context: 'Direct Experience' },
      { name: 'Data organization & technical reporting', context: 'Direct Experience' },
      { name: 'Manuscript preparation support', context: 'Direct Experience' },
      { name: 'Crystallographic parameter review', context: 'Working Familiarity' },
      { name: 'Photodegradation kinetics evaluation', context: 'Direct Experience' },
      { name: 'Research poster preparation', context: 'Direct Experience' },
    ],
  },
];

export const TEACHING_EXPERIENCES = [
  {
    id: 'bridgewater',
    role: 'Science Teacher',
    institution: 'Bridgewater International School (official name subject to confirmation)',
    location: 'Sinamangal, Kathmandu, Nepal',
    period: 'Current Role (exact dates pending confirmation)',
    level: 'Classes 8, 9, and 10',
    summary: 'Preparing concept-based science lessons, classroom exercises, educational notes, and examination assessments while encouraging scientific curiosity.',
    summaryBn: 'ধারণাভিত্তিক বিজ্ঞান পাঠ পরিকল্পনা, শ্রেণিকক্ষের অনুশীলনী, নোট ও পরীক্ষা প্রস্তুতিমূলক প্রশ্ন তৈরির মাধ্যমে শিক্ষার্থীদের বিজ্ঞানমনস্ক করে তোলা।',
  },
  {
    id: 'private-tutoring',
    role: 'Private Tutor (English-Version Curriculum)',
    institution: 'Independent Academic Support',
    location: 'Bangladesh (during undergraduate studies)',
    period: 'Concurrent with B.Sc. Studies',
    level: 'School-level Mathematics, Science & English',
    summary: 'Delivered tailored one-to-one and small-group tutoring to English-version school students, adapting explanations to individual learning needs while supporting educational expenses.',
    summaryBn: 'স্নাতক অধ্যয়নকালে বাংলাদেশের ইংলিশ ভার্সন স্কুল শিক্ষার্থীদের গণিত, বিজ্ঞান ও ইংরেজিতে ব্যক্তিগত শিক্ষাদান।',
  },
  {
    id: 'siddharth',
    role: 'Science Instructor',
    institution: 'Siddharth Coaching Center',
    location: 'Nepal / Remote during university closure',
    period: 'Approx. 8 months (during COVID-19 pandemic)',
    level: 'Classes 8, 9, and 10 — Science',
    summary: 'Prepared structured lessons, concept-focused explanations, and exam preparation support for secondary students while university classes were suspended.',
    summaryBn: 'কোভিড-১৯ মহামারিতে বিশ্ববিদ্যালয় বন্ধ থাকাকালীন প্রায় আট মাস অষ্টম থেকে দশম শ্রেণির শিক্ষার্থীদের বিজ্ঞান পড়ানো।',
  },
  {
    id: 'voluntary',
    role: 'Voluntary Community Teacher',
    institution: 'Community Education Support',
    location: 'Post-Class 12 Initiative',
    period: 'After Class 12 completion',
    level: 'Classes 1–8 (Mathematics, Science & English)',
    summary: 'Offered free academic assistance to local children as a voluntary contribution toward foundational literacy, numeracy, and educational encouragement.',
    summaryBn: 'দ্বাদশ শ্রেণির পর সম্পূর্ণ বিনামূল্যে প্রথম থেকে অষ্টম শ্রেণির শিশুদের গণিত, বিজ্ঞান ও ইংরেজিতে স্বেচ্ছাসেবী শিক্ষাদান।',
  },
];

export const TRAINING_AND_AWARDS = {
  trainings: [
    {
      title: 'Research Training in Nanomaterial Synthesis and Advanced Characterization Techniques',
      institution: 'BCSIR Laboratories',
      date: 'March 2026',
      note: 'Professional development training (confirm certificate details before external submission).',
    },
    {
      title: 'Sustainable Research in Nanotechnology',
      institution: 'Islamic University, Bangladesh',
      date: 'December 2025',
      note: 'Academic seminar/training participation in nanotechnology sustainability.',
    },
    {
      title: 'Industrial Process Unit Operations and Process Control Techniques',
      institution: 'Training Institute for Chemical Industries (TICI)',
      date: 'February 2025',
      note: 'Foundational industrial chemical engineering process training.',
    },
    {
      title: 'IELTS Teacher Training',
      institution: 'IDP Education Ltd.',
      date: '14 November 2026 (confirm certificate date)',
      note: 'Pedagogical teacher training only; does not indicate official IELTS examiner status.',
    },
  ],
  awards: [
    {
      title: 'Academic Excellence Award',
      institution: 'Islamic University, Kushtia-7003, Bangladesh',
      date: 'B.Sc. Tenure (verify exact award date)',
      note: 'Recognizes strong academic performance (CGPA 3.69/4.00; ranked 2nd among 40 international students, per CV).',
    },
    {
      title: "Supervisor's Research Methodology Award",
      institution: 'BCSIR Laboratories',
      date: 'Verify exact award date',
      note: 'Recorded recognition for experimental discipline and research methodology support (confirm official certificate title).',
    },
    {
      title: 'Mahatma Gandhi Scholarship Scheme',
      institution: 'Government of India',
      date: 'Classes 11–12',
      note: 'Academic scholarship distinguished separately from university awards and professional training (supporting document pending upload).',
    },
  ],
};

export const RECENT_UPDATES = [
  {
    date: '2026 (per CV)',
    category: 'Publication',
    title: 'Co-authored paper recorded in Chemistry of Inorganic Materials on nanocrystalline γ-Al₂O₃',
    titleBn: 'ন্যানোক্রিস্টালাইন γ-Al₂O₃ বিষয়ক সহ-লিখিত গবেষণাপত্র Chemistry of Inorganic Materials-এ নথিভুক্ত',
    link: '/publications',
  },
  {
    date: 'March 2026',
    category: 'Training',
    title: 'Research Training in Nanomaterial Synthesis and Advanced Characterization at BCSIR Laboratories',
    titleBn: 'বিসিএসআইআর ল্যাবরেটরিতে ন্যানোম্যাটেরিয়াল সংশ্লেষণ ও উন্নত ক্যারেক্টারাইজেশন প্রশিক্ষণ',
    link: '/credentials',
  },
  {
    date: 'December 2025',
    category: 'Poster Presentation',
    title: 'Presented research poster on microwave-assisted green synthesis of hexagonal CuS nanoparticles at Islamic University',
    titleBn: 'ইসলামী বিশ্ববিদ্যালয়ে হেক্সাগোনাল CuS ন্যানোকণার সবুজ সংশ্লেষণ বিষয়ক গবেষণা পোস্টার উপস্থাপন',
    link: '/publications',
  },
  {
    date: 'November 2025',
    category: 'Education',
    title: 'Completed B.Sc. in Applied Chemistry and Chemical Engineering (CGPA 3.69/4.00) at Islamic University',
    titleBn: 'ইসলামী বিশ্ববিদ্যালয় থেকে ফলিত রসায়ন ও কেমিক্যাল ইঞ্জিনিয়ারিংয়ে স্নাতক সম্পন্ন (সিজিপিএ ৩.৬৯/৪.০০)',
    link: '/academic-profile',
  },
];

export interface BlogResourceItem {
  id: string;
  category: 'Materials Science' | 'Scholarships & PG' | 'IELTS' | 'Academic Planning' | 'School Science';
  title: string;
  titleBn: string;
  summary: string;
  summaryBn: string;
  outline: string[];
}

export const BLOG_RESOURCES: BlogResourceItem[] = [
  // Materials Science
  {
    id: 'res-intro-nano',
    category: 'Materials Science',
    title: 'Introduction to Nanomaterials',
    titleBn: 'ন্যানোম্যাটেরিয়ালসের পরিচিতি',
    summary: 'Planned beginner-friendly guide explaining scale-dependent properties, surface-to-volume ratios, and real-world applications.',
    summaryBn: 'ন্যানোস্কেলের বৈশিষ্ট্য, পৃষ্ঠতল-আয়তন অনুপাত এবং বাস্তব প্রয়োগ নিয়ে পরিকল্পিত সহজবোধ্য নির্দেশিকা।',
    outline: ['What defines the nanoscale (1–100 nm)', 'Why optical and catalytic properties change', 'Overview of wet-chemical vs. physical synthesis'],
  },
  {
    id: 'res-photocatalysis',
    category: 'Materials Science',
    title: 'Understanding Photocatalysis',
    titleBn: 'ফটোক্যাটালিসিস বোঝা',
    summary: 'Conceptual walkthrough of semiconductor band gaps, electron–hole pair generation, and heterojunction strategies.',
    summaryBn: 'সেমিকন্ডাক্টর ব্যান্ড গ্যাপ, ইলেকট্রন-হোল পেয়ার এবং হেটারোজাংশন কৌশলের ধারণাগত ব্যাখ্যা।',
    outline: ['Light absorption and band-gap excitation', 'Charge recombination challenges', 'Role of dye degradation tests in evaluation'],
  },
  {
    id: 'res-xrd-sem-tem',
    category: 'Materials Science',
    title: 'Introduction to XRD, SEM, and TEM',
    titleBn: 'XRD, SEM এবং TEM পরিচিতি',
    summary: 'How materials scientists distinguish crystal structure, surface morphology, and internal nanoscale geometry.',
    summaryBn: 'ক্রিস্টাল গঠন, পৃষ্ঠের মরফোলজি ও অভ্যন্তরীণ ন্যানো-কাঠামো বিশ্লেষণের মৌলিক তুলনা।',
    outline: ['When to use XRD for phase analysis', 'Reading surface morphology with SEM', 'High-resolution insights from TEM and EDX'],
  },
  {
    id: 'res-read-paper',
    category: 'Materials Science',
    title: 'How to Read a Scientific Paper',
    titleBn: 'বৈজ্ঞানিক গবেষণাপত্র পড়ার নিয়ম',
    summary: 'Practical reading sequence for undergraduates starting literature reviews in chemistry and engineering.',
    summaryBn: 'স্নাতক শিক্ষার্থীদের লিটারেচার রিভিউ শুরুর জন্য কার্যকরভাবে গবেষণাপত্র পড়ার ধাপসমূহ।',
    outline: ['Start with Title, Abstract, and Figures', 'Identify the research gap and methodology', 'Evaluate limitations and evidence critically'],
  },
  {
    id: 'res-research-ethics',
    category: 'Materials Science',
    title: 'Research Ethics and Scientific Integrity',
    titleBn: 'গবেষণা নৈতিকতা ও বৈজ্ঞানিক সততা',
    summary: 'Honest reporting, plagiarism prevention, accurate citation, and transparent distinction between data and concepts.',
    summaryBn: 'সৎ ডেটা প্রতিবেদন, প্লেজারিজম প্রতিরোধ ও সঠিক উদ্ধৃতির গুরুত্ব।',
    outline: ['Data integrity and proper recordkeeping', 'Authorship transparency', 'Avoiding citation fabrication'],
  },
  // Scholarships & PG
  {
    id: 'res-official-scholarships',
    category: 'Scholarships & PG',
    title: 'Finding Official Scholarship Opportunities',
    titleBn: 'অফিশিয়াল স্কলারশিপ খুঁজে পাওয়ার উপায়',
    summary: 'How Bangladeshi and Nepali students can verify official government and university scholarship portals and avoid scams.',
    summaryBn: 'বাংলাদেশি ও নেপালি শিক্ষার্থীরা কীভাবে সরকারি ও বিশ্ববিদ্যালয়ের নির্ভরযোগ্য বৃত্তির উৎস যাচাই করবেন।',
    outline: ['Verify domains and official announcements', 'Track eligibility windows realistically', 'Warning signs of scholarship scams'],
  },
  {
    id: 'res-academic-cv',
    category: 'Scholarships & PG',
    title: 'Preparing an Academic CV',
    titleBn: 'একাডেমিক সিভি তৈরির নির্দেশিকা',
    summary: 'Structuring education, thesis, laboratory experience, publications, and credentials for MS/PhD applications.',
    summaryBn: 'স্নাতকোত্তর ও পিএইচডি আবেদনের জন্য শিক্ষা, থিসিস, ল্যাব অভিজ্ঞতা ও প্রকাশনা সাজানোর কৌশল।',
    outline: ['Academic CV vs. industry résumé', 'Accurate publication & status labeling', 'Formatting cleanly for committee review'],
  },
  {
    id: 'res-sop',
    category: 'Scholarships & PG',
    title: 'Writing a Statement of Purpose',
    titleBn: 'স্টেটমেন্ট অব পারপাস (SOP) লেখা',
    summary: 'Building a coherent narrative linking academic foundation, research motivation, and program fit.',
    summaryBn: 'একাডেমিক ভিত্তি, গবেষণার অনুপ্রেরণা ও প্রোগ্রামের সাথে সামঞ্জস্য তুলে ধরার কাঠামো।',
    outline: ['Connecting past training to future questions', 'Avoiding generic clichés', 'Editing for clarity and honesty'],
  },
  {
    id: 'res-contact-prof',
    category: 'Scholarships & PG',
    title: 'Finding a Research Supervisor',
    titleBn: 'গবেষণা তত্ত্বাবধায়ক খোঁজা ও যোগাযোগ',
    summary: 'Practical etiquette for reading lab publications and writing concise, respectful inquiry emails to faculty.',
    summaryBn: 'ল্যাবের সাম্প্রতিক কাজ পড়ে অধ্যাপকদের কাছে সংক্ষিপ্ত ও পেশাদার ইমেইল পাঠানোর নিয়ম।',
    outline: ['Reading recent group papers first', 'Writing a specific 3-paragraph email', 'What attachments to include'],
  },
  // IELTS
  {
    id: 'res-ielts-writing',
    category: 'IELTS',
    title: 'IELTS Writing Fundamentals (Task 1 & 2)',
    titleBn: 'আইইএলটিএস রাইটিং মৌলিক বিষয়',
    summary: 'Structured overview of academic report writing, essay organization, and band descriptor criteria.',
    summaryBn: 'টাস্ক ১ রিপোর্ট লেখা, টাস্ক ২ প্রবন্ধের কাঠামো এবং মূল্যায়ন মানদণ্ডের পরিচিতি।',
    outline: ['Task Achievement & Task Response', 'Coherence and logical paragraphing', 'Common grammar and lexical pitfalls'],
  },
  {
    id: 'res-ielts-rl',
    category: 'IELTS',
    title: 'Reading and Listening Strategies',
    titleBn: 'রিডিং ও লিসেনিং প্রস্তুতি কৌশল',
    summary: 'Time management, skimming/scanning techniques, and active listening practice plans for self-learners.',
    summaryBn: 'সময় ব্যবস্থাপনা, স্কিমিং/স্ক্যানিং ও সক্রিয় শোনার অনুশীলন পরিকল্পনা।',
    outline: ['Mapping question types', 'Recognizing paraphrasing', 'Weekly structured study routines'],
  },
  {
    id: 'res-ielts-speaking',
    category: 'IELTS',
    title: 'Speaking Practice & Confidence Building',
    titleBn: 'স্পিকিং অনুশীলন ও আত্মবিশ্বাস বৃদ্ধি',
    summary: 'Everyday techniques to improve fluency, pronunciation clarity, and structured responses without memorization.',
    summaryBn: 'মুখস্থ না করে সাবলীলতা, উচ্চারণ ও গুছিয়ে উত্তর দেওয়ার অনুশীলন।',
    outline: ['Structuring Part 2 cue cards naturally', 'Extending Part 3 reasoning', 'Self-recording feedback loops'],
  },
  // Academic Planning
  {
    id: 'res-after-10',
    category: 'Academic Planning',
    title: 'Choosing Subjects After Class 10',
    titleBn: 'দশম শ্রেণির পর বিষয় নির্বাচন',
    summary: 'Neutral comparison of Science, Management, Humanities, and related pathways based on student interests and degree prerequisites.',
    summaryBn: 'আগ্রহ ও ভবিষ্যৎ ডিগ্রির প্রয়োজনীয়তার ভিত্তিতে বিজ্ঞান, বাণিজ্য ও মানবিক বিভাগের নিরপেক্ষ তুলনা।',
    outline: ['Understanding stream prerequisites', 'Balancing interest and strengths', 'Exploring diverse career paths'],
  },
  {
    id: 'res-bachelor-guide',
    category: 'Academic Planning',
    title: "Selecting a Bachelor's Degree & Exploring Research Careers",
    titleBn: 'স্নাতক ডিগ্রি নির্বাচন ও গবেষণা ক্যারিয়ার',
    summary: 'Comparing science and engineering degrees, internship planning, and early preparation for postgraduate study.',
    summaryBn: 'বিজ্ঞান ও প্রকৌশল ডিগ্রির তুলনা, ইন্টার্নশিপ পরিকল্পনা এবং স্নাতকোত্তর প্রস্তুতি।',
    outline: ['Curriculum comparison checklist', 'Building lab and project habits early', 'Planning realistic timelines'],
  },
  // School Science
  {
    id: 'res-school-science',
    category: 'School Science',
    title: 'Concept-Based School Science Notes (Classes 8–10)',
    titleBn: 'ধারণাভিত্তিক স্কুল বিজ্ঞান নোট (শ্রেণি ৮–১০)',
    summary: 'Planned clear explanations, everyday examples, and structured examination practice notes.',
    summaryBn: 'বাস্তব উদাহরণ ও অনুশীলন প্রশ্নসহ সহজবোধ্য বিজ্ঞান নোটের পরিকল্পিত সংগ্রহ।',
    outline: ['Core physics & chemistry principles', 'Worked examples and diagrams', 'Revision checklists for board exams'],
  },
];

export const DOCUMENTS_LIST = [
  {
    id: 'academic-cv',
    title: 'Academic Curriculum Vitae (CV)',
    titleBn: 'একাডেমিক জীবনবৃত্তান্ত (CV)',
    description: 'Full academic record, education, BCSIR research experience, thesis, publications, technical skills, and credentials.',
    fileNameHint: 'public/documents/Md_Mobashir_Reza_Academic_CV.pdf',
    status: 'Placeholder — attach your actual PDF to enable live preview/download',
  },
  {
    id: 'research-statement',
    title: 'Research Statement',
    titleBn: 'গবেষণা বিবৃতি',
    description: 'Concise statement connecting photocatalysis foundation with postgraduate nanomaterials research objectives.',
    fileNameHint: 'public/documents/Research_Statement.pdf',
    status: 'Placeholder — publish only after final review',
  },
  {
    id: 'research-poster',
    title: 'Conference Research Poster (CuS, Dec 2025)',
    titleBn: 'গবেষণা পোস্টার (CuS, ডিসেম্বর ২০২৫)',
    description: 'Rapid Microwave-Assisted Green Synthesis of Hexagonal CuS Nanoparticles (Islamic University, Bangladesh).',
    fileNameHint: 'public/documents/CuS_Poster_Dec2025.pdf',
    status: 'Placeholder — attach poster PDF or image when ready',
  },
  {
    id: 'sop',
    title: 'Statement of Purpose (Review Copy)',
    titleBn: 'স্টেটমেন্ট অব পারপাস (খসড়া)',
    description: 'Keep confidential application drafts private unless you explicitly choose to share a general sample.',
    fileNameHint: 'Private unless approved for public sharing',
    status: 'Private by default — do not publish confidential drafts',
  },
  {
    id: 'certificates',
    title: 'Selected Certificates & Registration',
    titleBn: 'নির্বাচিত সনদ ও নিবন্ধন',
    description: 'Academic Excellence Award, NEC registration summary, and verified training certificates (redact personal IDs first).',
    fileNameHint: 'public/documents/Selected_Certificates_Redacted.pdf',
    status: 'Placeholder — review for personal identifiers before upload',
  },
];

export const SOCIAL_CHANNELS = [
  {
    name: 'Facebook',
    status: 'Coming Soon',
    plannedContent: 'Scholarship awareness, educational guidance, and Bangla explanations.',
    plannedContentBn: 'বৃত্তি সচেতনতা, শিক্ষামূলক নির্দেশনা ও বাংলায় সহজ ব্যাখ্যা।',
  },
  {
    name: 'YouTube',
    status: 'Coming Soon',
    plannedContent: 'IELTS lessons, scholarship tutorials, research fundamentals, and academic planning.',
    plannedContentBn: 'আইইএলটিএস পাঠ, স্কলারশিপ টিউটোরিয়াল, গবেষণার মৌলিক বিষয় ও একাডেমিক পরিকল্পনা।',
  },
  {
    name: 'Instagram',
    status: 'Coming Soon',
    plannedContent: 'Educational carousels, IELTS tips, research facts, and short visual explainers.',
    plannedContentBn: 'শিক্ষামূলক ক্যারোসেল, আইইএলটিএস টিপস ও সংক্ষিপ্ত বৈজ্ঞানিক তথ্য।',
  },
  {
    name: 'WhatsApp',
    status: 'Coming Soon',
    plannedContent: 'Study reminders, verified scholarship alerts, and educational announcements.',
    plannedContentBn: 'অধ্যয়ন স্মারক, যাচাইকৃত বৃত্তি বিজ্ঞপ্তি ও শিক্ষামূলক ঘোষণা।',
  },
];
