export const PROFILE = {
  fullName: 'Md Mobashir Reza',
  fullNameBn: 'মোঃ মোবাশ্বির রেজা',
  fullNameNe: 'मो. मोबशिर रेजा',
  degreeShort: 'B.Sc. in Applied Chemistry & Chemical Engineering',
  degreeFull: 'B.Sc. in Applied Chemistry and Chemical Engineering (ACCE)',
  university: 'Islamic University, Kushtia-7003, Bangladesh',
  studyPeriod: 'February 2020 – November 2025',
  cgpa: '3.69 / 4.00',
  standing: 'Ranked 2nd among 40 international students · Top 10% of graduating class',
  necTitle: 'General Registered Engineer — Chemical Engineering',
  necOrg: 'Nepal Engineering Council',
  necNumber: '99473',
  email: 'mdreza.iu.01@gmail.com',
  whatsappNumber: '+9779801772666',
  whatsappDisplay: '+977 980-1772666',
  whatsappUrl: 'https://wa.me/9779801772666',
  linkedin: 'https://www.linkedin.com/in/mdreza11b98',
  googleScholar: 'https://scholar.google.com/citations?hl=en&user=qNWFqfIAAAAJ',
  researchGate: 'https://www.researchgate.net/profile/Md-Mobashir-Reza',
  locationNote: 'Kathmandu, Nepal · Kushtia, Bangladesh',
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
    courses: ['Materials Science', 'Nanomaterials and Nanotechnology', 'Polymer Chemistry'],
  },
  {
    id: 'chemistry',
    category: 'Physical & Applied Chemistry',
    categoryBn: 'ভৌত ও ফলিত রসায়ন',
    courses: ['Electrochemistry', 'Chemical Reaction Kinetics', 'Medicinal Chemistry'],
  },
  {
    id: 'engineering',
    category: 'Chemical Engineering Fundamentals',
    categoryBn: 'কেমিক্যাল ইঞ্জিনিয়ারিং মৌলিক বিষয়',
    courses: ['Thermodynamics', 'Transport Phenomena', 'Heat Transfer', 'Mass Transfer', 'Fluid Mechanics'],
  },
];

export interface MaterialCard {
  formula: string;
  name: string;
  classLabel: string;
  note: string;
  noteBn: string;
  image: string;
  imageAlt: string;
  featured?: boolean;
}

export const MATERIALS_STUDIED: MaterialCard[] = [
  {
    formula: 'TiO₂',
    name: 'Titanium Dioxide',
    classLabel: 'Semiconductor Oxide',
    note: 'Core photocatalyst synthesized hydrothermally and investigated during undergraduate thesis research.',
    noteBn: 'স্নাতক থিসিসে হাইড্রোথার্মাল সংশ্লেষণের মাধ্যমে গবেষণাকৃত মূল ফটোক্যাটালিস্ট।',
    image: '/src/assets/images/material_tio2.jpg',
    imageAlt: 'Pure white fine crystalline titanium dioxide (TiO₂) nanopowder on a dark watch glass.',
  },
  {
    formula: 'TiO₂/C₃N₄',
    name: 'Titanium Dioxide / Graphitic Carbon Nitride',
    classLabel: 'Heterojunction Nanocomposite',
    note: 'Engineered to investigate optical absorption and photocatalytic dye degradation performance.',
    noteBn: 'অপটিক্যাল শোষণ ও ফটোক্যাটালিটিক রঞ্জক বিয়োজন দক্ষতা অধ্যয়নের জন্য প্রস্তুতকৃত।',
    image: '/src/assets/images/material_tio2_c3n4.jpg',
    imageAlt: 'Pale yellow-cream TiO₂/g-C₃N₄ heterojunction nanocomposite powder on a clear glass watch glass.',
  },
  {
    formula: 'Cu₂O',
    name: 'Copper(I) Oxide',
    classLabel: 'PVA-Capped FCC Nanoparticle · Band Gap ~2.0–2.2 eV',
    note: 'Reddish-brown cubic (FCC) Cu₂O nanoparticles synthesized via rapid microwave-assisted methods, paired with crystallographic and density functional theory analysis.',
    noteBn: 'দ্রুত মাইক্রোওয়েভ-সহায়তাকৃত সংশ্লেষণে প্রস্তুত লালচে-বাদামি কিউবিক (FCC) Cu₂O ন্যানোকণা; ক্রিস্টালোগ্রাফিক ও ডিএফটি বিশ্লেষণসহ অধ্যয়নকৃত।',
    image: '/images/cu2o-nanoparticles.png',
    imageAlt: 'Copper(I) Oxide (Cu₂O) reddish-brown nanopowder vial with magnified cubic (FCC) nanoparticles and Cu⁺/O²⁻ crystal lattice diagram.',
    featured: true,
  },
  {
    formula: 'γ-Al₂O₃',
    name: 'Gamma-Alumina',
    classLabel: 'Nanocrystalline Ceramic',
    note: 'Co-authored crystallographic study of high-pressure spark plasma sintered nanocrystalline alumina.',
    noteBn: 'হাই-প্রেশার স্পার্ক প্লাজমা সিন্টার্ড ন্যানোক্রিস্টালাইন γ-অ্যালুমিনার ক্রিস্টাল গ্রোথ বিশ্লেষণে সহ-লেখক হিসেবে অবদান।',
    image: '/src/assets/images/material_gamma_al2o3.jpg',
    imageAlt: 'Fine snowy-white gamma-alumina (γ-Al₂O₃) powder beside two pressed sintered white ceramic pellets.',
  },
  {
    formula: 'CuS',
    name: 'Hexagonal Copper Sulfide',
    classLabel: 'Metal Sulfide Nanoparticle',
    note: 'Microwave-assisted green synthesis of hexagonal CuS nanostructures for environmental applications.',
    noteBn: 'পরিবেশগত প্রয়োগের জন্য দ্রুত মাইক্রোওয়েভ-সহায়তাকৃত সবুজ সংশ্লেষণে প্রস্তুত হেক্সাগোনাল CuS ন্যানোকণা।',
    image: '/src/assets/images/material_cus.jpg',
    imageAlt: 'Deep indigo-black covellite copper sulfide (CuS) nanopowder inside a white porcelain dish.',
  },
  {
    formula: 'ZnO',
    name: 'Zinc Oxide',
    classLabel: 'Metal Oxide Semiconductor',
    note: 'Wet-chemical synthesis, stabilization, and structural characterization support at BCSIR.',
    noteBn: 'বিসিএসআইআর-এ ওয়েট-কেমিক্যাল সংশ্লেষণ ও গঠনগত ক্যারেক্টারাইজেশন কার্যক্রমে অংশগ্রহণ।',
    image: '/src/assets/images/material_zno.jpg',
    imageAlt: 'Soft airy white zinc oxide (ZnO) semiconductor nanopowder resting on a dark slate ceramic dish.',
  },
  {
    formula: 'GO/ZnO',
    name: 'Graphene Oxide / Zinc Oxide',
    classLabel: 'Carbon–Oxide Nanocomposite',
    note: 'Composite preparation supporting interfacial dispersion and functional material characterization.',
    noteBn: 'ইন্টারফেসিয়াল ডিসপারশন ও কার্যকরী পদার্থ ক্যারেক্টারাইজেশনের জন্য প্রস্তুতকৃত ন্যানোকম্পোজিট।',
    image: '/src/assets/images/material_go_zno.jpg',
    imageAlt: 'Dark brownish-charcoal flaky graphene oxide / zinc oxide (GO/ZnO) nanocomposite powder on a clear watch glass.',
  },
];

export interface CharacterizationTechnique {
  code: string;
  name: string;
  nameBn: string;
  involvement: 'Direct Support & Analysis' | 'Collaborative Characterization' | 'Sample Preparation & Collaborative' | 'Target Graduate Capability';
  purpose: string;
  purposeBn: string;
  dataOutput: string;
  schematicId: 'xrd' | 'dls' | 'ftir' | 'uvvis' | 'sem' | 'tem' | 'edx' | 'echem';
  instrumentImage: string;
  instrumentAlt: string;
  instrumentCaption: string;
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
    instrumentImage: '/images/xrd-instrument.jpg',
    instrumentAlt: 'Floor-standing X-Ray Diffractometer (XRD) with open glass safety doors showing the Bragg-Brentano goniometer ring, X-ray tube and detector arms, powder sample stage, and control monitor.',
    instrumentCaption: 'X-ray Diffractometer (XRD) setup for crystal phase identification and Bragg reflection analysis.',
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
    instrumentImage: '/images/uv-vis-instrument.jpg',
    instrumentAlt: 'Double-beam UV-Visible spectrophotometer with open lid displaying two quartz sample cuvettes.',
    instrumentCaption: 'Double-beam UV-Vis Spectrophotometer for optical absorption and Tauc band gap determination.',
  },
  {
    code: 'FTIR',
    name: 'Fourier-Transform Infrared Spectroscopy',
    nameBn: 'ফুরিয়ার-ট্রান্সফর্ম ইনফ্রারেড স্পেকট্রোস্কোপি (FTIR)',
    involvement: 'Sample Preparation & Collaborative',
    purpose: 'Identifies vibrational features associated with chemical bonds and surface functional groups in synthesized nanomaterials.',
    purposeBn: 'সংশ্লেষিত ন্যানোম্যাটেরিয়ালে রাসায়নিক বন্ধন ও পৃষ্ঠের কার্যকরী মূলকের কম্পনজনিত বৈশিষ্ট্য শনাক্ত করে।',
    dataOutput: 'Wavenumber (cm⁻¹) vs. transmittance bands',
    schematicId: 'ftir',
    instrumentImage: '/images/ftir-instrument.jpg',
    instrumentAlt: 'Benchtop ATR-FTIR spectrometer equipped with stainless-steel crystal sampling plate and pressure clamp tower.',
    instrumentCaption: 'ATR-FTIR Spectrometer for surface functional group and chemical bond verification.',
  },
  {
    code: 'DLS',
    name: 'Dynamic Light Scattering',
    nameBn: 'ডায়নামিক লাইট স্ক্যাটারিং (DLS)',
    involvement: 'Sample Preparation & Collaborative',
    purpose: 'Estimates hydrodynamic particle-size distributions in suspension and provides polydispersity index (PDI) insights.',
    purposeBn: 'সাসপেনশনে কণার আকারের বণ্টন ও পলিডিস্পারসিটি সূচক (PDI) সম্পর্কে ধারণা দেয়।',
    dataOutput: 'Size distribution by intensity & polydispersity index (PDI)',
    schematicId: 'dls',
    instrumentImage: '/images/dls-instrument.jpg',
    instrumentAlt: 'Benchtop Dynamic Light Scattering (DLS) particle-size analyzer with front-loaded clear cuvette chamber.',
    instrumentCaption: 'Dynamic Light Scattering (DLS) analyzer for hydrodynamic size distribution and colloidal stability.',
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
    instrumentImage: '/images/sem-instrument.jpg',
    instrumentAlt: 'Scanning Electron Microscope (SEM) featuring brushed stainless-steel electron column, vacuum chamber viewport, and control desk.',
    instrumentCaption: 'Scanning Electron Microscope (SEM) workstation for nanoscale surface morphology imaging.',
  },
  {
    code: 'TEM',
    name: 'Transmission Electron Microscopy',
    nameBn: 'ট্রান্সমিশন ইলেকট্রন মাইক্রোস্কোপি (TEM)',
    involvement: 'Collaborative Characterization',
    purpose: 'Reveals internal structure, crystal lattice boundaries, and high-resolution nanoscale morphology.',
    purposeBn: 'অভ্যন্তরীণ গঠন, কণার সীমানা ও ন্যানোস্কেল মরফোলজি সম্পর্কে উচ্চ-রেজোলিউশন তথ্য প্রদান করে।',
    dataOutput: 'Internal nanoscale transmission micrographs',
    schematicId: 'tem',
    instrumentImage: '/images/tem-instrument.jpg',
    instrumentAlt: 'High-resolution tall vertical Transmission Electron Microscope (TEM) column inside an electron microscopy suite.',
    instrumentCaption: 'Transmission Electron Microscope (TEM) for internal nanostructure and lattice fringe resolution.',
  },
  {
    code: 'EDX',
    name: 'Energy-Dispersive X-Ray Spectroscopy',
    nameBn: 'এনার্জি-ডিসপারসিভ এক্স-রে স্পেকট্রোস্কোপি (EDX)',
    involvement: 'Collaborative Characterization',
    purpose: 'Investigates elemental composition and confirms target elements alongside electron microscopy.',
    purposeBn: 'ইলেকট্রন মাইক্রোস্কোপির পাশাপাশি মৌলিক উপাদানগত গঠন যাচাই করে।',
    dataOutput: 'Characteristic X-ray energy peaks & elemental signals',
    schematicId: 'edx',
    instrumentImage: '/images/edx-instrument.jpg',
    instrumentAlt: 'Energy-Dispersive X-Ray Spectroscopy (EDX) silicon drift detector mounted obliquely on an SEM vacuum chamber flange.',
    instrumentCaption: 'Energy-Dispersive X-ray Spectroscopy (EDX) detector for elemental composition and mapping.',
  },
  {
    code: 'Electrochemistry',
    name: 'Electrochemical Workstation (Potentiostat)',
    nameBn: 'তড়িৎ-রাসায়নিক ওয়ার্কস্টেশন (পটেনশিওস্ট্যাট)',
    involvement: 'Target Graduate Capability',
    purpose: 'Evaluates redox kinetics, charge-transfer resistance, and electrocatalytic/battery electrode performance via cyclic voltammetry (CV), linear sweep voltammetry (LSV), and electrochemical impedance spectroscopy (EIS).',
    purposeBn: 'সাইক্লিক ভোল্টামেট্রি (CV) ও ইলেকট্রোকেমিক্যাল ইম্পিডেন্স স্পেকট্রোস্কোপির (EIS) মাধ্যমে ইলেকট্রোড ও ক্যাটালিস্টের কর্মক্ষমতা মূল্যায়ন।',
    dataOutput: 'Cyclic voltammograms (CV), EIS Nyquist plots, HER/OER polarization curves',
    schematicId: 'echem',
    instrumentImage: '/images/potentiostat-instrument.jpg',
    instrumentAlt: 'Three-electrode electrochemical workstation (potentiostat) connected to a glass cell with working, counter, and reference electrodes.',
    instrumentCaption: 'Three-electrode Electrochemical Workstation (Potentiostat) for CV and EIS testing.',
  },
];

export type PublicationStatus = 'Published' | 'Under Review' | 'In Preparation';

export interface PublicationItem {
  id: string;
  status: PublicationStatus;
  title: string;
  authors: string;
  venue: string;
  date: string;
  abstract: string;
  abstractBn?: string;
  keywords: string[];
  doiUrl?: string;
  fileId?: string;
}

export const INITIAL_PUBLICATIONS: PublicationItem[] = [
  {
    id: 'pub-gamma-alumina-2026',
    status: 'Published',
    title: 'Crystal Growth Behavior of High-Pressure Induced Spark Plasma Sintered Nanocrystalline γ-Alumina: Crystallographic Parameter Investigation Insights',
    authors: 'S. Mondal, …, M. M. Reza, et al.',
    venue: 'Chemistry of Inorganic Materials',
    date: '2026',
    abstract:
      'Investigates crystal growth behavior and crystallographic parameters of nanocrystalline γ-Al₂O₃ processed via high-pressure induced spark plasma sintering, offering structural insights relevant to high-performance ceramic nanomaterials.',
    abstractBn:
      'হাই-প্রেশার স্পার্ক প্লাজমা সিন্টারিং প্রক্রিয়ায় প্রস্তুত ন্যানোক্রিস্টালাইন γ-Al₂O₃-এর ক্রিস্টাল বৃদ্ধি ও ক্রিস্টালোগ্রাফিক প্যারামিটার বিশ্লেষণ।',
    keywords: ['γ-Al₂O₃', 'Crystallography', 'Spark Plasma Sintering', 'Nanocrystalline Ceramics'],
  },
  {
    id: 'pub-cu2o-review',
    status: 'Under Review',
    title: 'Rapid Microwave-Radiation Induced PVA-Capped FCC Copper(I) Oxide Nanoparticles: Crystallographic and Density Functional Theory Exploration Insights',
    authors: 'Md Mobashir Reza, et al.',
    venue: 'Nanostructure',
    date: '2026',
    abstract:
      'Explores rapid microwave-assisted synthesis of PVA-capped FCC Cu₂O nanoparticles, combining crystal structure analysis, optical behavior, nanoparticle characterization, and density functional theory (DFT) insights.',
    abstractBn:
      'দ্রুত মাইক্রোওয়েভ-সহায়তায় PVA-ক্যাপড FCC Cu₂O ন্যানোকণার সংশ্লেষণ, ক্রিস্টাল গঠন, অপটিক্যাল বৈশিষ্ট্য, ক্যারেক্টারাইজেশন এবং ডিএফটি বিশ্লেষণ।',
    keywords: ['Cu₂O', 'Microwave-Assisted Synthesis', 'PVA Capping', 'DFT Exploration'],
  },
];

export interface PresentationItem {
  id: string;
  title: string;
  conference: string;
  location: string;
  date: string;
  format: 'Poster Presentation' | 'Oral Presentation';
  summary: string;
  summaryBn?: string;
  keywords: string[];
  fileId?: string;
}

export const INITIAL_PRESENTATIONS: PresentationItem[] = [
  {
    id: 'poster-cus-2025',
    title: 'Rapid Microwave-Assisted Green Synthesis of Hexagonal CuS Nanoparticles for Advanced Environmental Applications',
    conference: 'Islamic University Research Symposium',
    location: 'Islamic University, Kushtia, Bangladesh',
    date: 'December 2025',
    format: 'Poster Presentation',
    summary:
      'Academic research poster presenting microwave-assisted green synthesis of hexagonal CuS nanoparticles and communicating their relevance for sustainable environmental and catalytic applications.',
    summaryBn:
      'উন্নত পরিবেশগত প্রয়োগের জন্য হেক্সাগোনাল CuS ন্যানোকণার দ্রুত মাইক্রোওয়েভ-সহায়তাকৃত সবুজ সংশ্লেষণ নিয়ে একাডেমিক পোস্টার উপস্থাপনা।',
    keywords: ['CuS', 'Green Synthesis', 'Microwave Method', 'Environmental Applications'],
    fileId: 'research-poster',
  },
];

export interface ResearchDirection {
  id: string;
  tier: 'primary' | 'interdisciplinary';
  code: string;
  title: string;
  titleBn: string;
  titleNe?: string;
  subtitle: string;
  subtitleBn: string;
  subtitleNe?: string;
  description: string;
  descriptionBn: string;
  descriptionNe?: string;
  topics: string[];
}

export const RESEARCH_DIRECTIONS: ResearchDirection[] = [
  {
    id: 'energy',
    tier: 'primary',
    code: 'A',
    title: 'Battery Materials & Electrochemical Energy Storage',
    titleBn: 'ব্যাটারি ম্যাটেরিয়ালস ও তড়িৎ-রাসায়নিক শক্তি সঞ্চয়',
    titleNe: 'ब्याट्री सामग्री र विद्युत-रासायनिक ऊर्जा भण्डारण',
    subtitle: 'Core MS/PhD Direction',
    subtitleBn: 'মূল MS/PhD লক্ষ্য',
    subtitleNe: 'मुख्य MS/PhD दिशा',
    description:
      'Focused on engineering nanostructured electrode materials, transition metal oxide/sulfide/carbon composites, and stable electrode–electrolyte interfaces for next-generation lithium-ion and sodium-ion batteries, alongside electrochemical energy conversion devices.',
    descriptionBn:
      'পরবর্তী প্রজন্মের লিথিয়াম-আয়ন ও সোডিয়াম-আয়ন ব্যাটারির জন্য ন্যানোস্ট্রাকচার্ড ইলেকট্রোড পদার্থ, ট্রানজিশন মেটাল অক্সাইড/সালফাইড/কার্বন কম্পোজিট এবং স্থিতিশীল ইলেকট্রোড–ইলেকট্রোলাইট ইন্টারফেস উন্নয়ন।',
    descriptionNe:
      'आगामी पुस्ताका लिथियम-आयन र सोडियम-आयन ब्याट्री तथा विद्युत-रासायनिक ऊर्जा रूपान्तरण उपकरणहरूका लागि न्यानोसंरचित इलेक्ट्रोड सामग्री, ट्रान्जिसन मेटल अक्साइड/सल्फाइड/कार्बन कम्पोजिट र स्थिर इलेक्ट्रोड–इलेक्ट्रोलाइट इन्टरफेस विकासमा केन्द्रित।',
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
    id: 'catalysis',
    tier: 'primary',
    code: 'B',
    title: 'Catalyst Development for Hydrogen Production',
    titleBn: 'হাইড্রোজেন উৎপাদনের জন্য ক্যাটালিস্ট উন্নয়ন',
    titleNe: 'हाइड्रोजन उत्पादनका लागि उत्प्रेरक विकास',
    subtitle: 'Green H₂ Catalysis',
    subtitleBn: 'সবুজ হাইড্রোজেন ক্যাটালিসিস',
    subtitleNe: 'हरित H₂ उत्प्रेरण',
    description:
      'Building on wet-chemical synthesis experience with TiO₂-, Cu₂O-, CuS-, γ-Al₂O₃-, ZnO-, and GO/ZnO-based nanomaterials to design efficient, durable, earth-abundant catalysts for photocatalytic and electrocatalytic hydrogen production (water splitting, HER, and OER).',
    descriptionBn:
      'TiO₂, Cu₂O, CuS, γ-Al₂O₃, ZnO এবং GO/ZnO-ভিত্তিক ন্যানোম্যাটেরিয়ালসের অভিজ্ঞতার ওপর ভিত্তি করে ফটোক্যাটালিটিক ও ইলেকট্রোক্যাটালিটিক হাইড্রোজেন উৎপাদনের (ওয়াটার স্প্লিটিং, HER ও OER) জন্য দক্ষ ও টেকসই ক্যাটালিস্ট উন্নয়ন।',
    descriptionNe:
      'TiO₂, Cu₂O, CuS, γ-Al₂O₃, ZnO र GO/ZnO-आधारित न्यानोम्याटेरियल्सको वेट-केमिकल संश्लेषण अनुभवमा आधारित भई फोटोक्याटालिटिक र इलेक्ट्रोक्स्याटालिटिक हाइड्रोजन उत्पादन (वाटर स्प्लिटिङ, HER र OER) का लागि दक्ष र टिकाउ उत्प्रेरकको विकास।',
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
    id: 'environmental-water',
    tier: 'primary',
    code: 'C',
    title: 'Environmental Materials and Water Treatment',
    titleBn: 'পরিবেশগত পদার্থ ও পানি পরিশোধন',
    titleNe: 'वातावरणीय सामग्री र पानी शुद्धीकरण',
    subtitle: 'Sustainable Remediation',
    subtitleBn: 'টেকসই পরিবেশ সুরক্ষা',
    subtitleNe: 'दिगो वातावरणीय समाधान',
    description:
      'Extending nanomaterials experience across TiO₂, Cu₂O, CuS, ZnO, GO/ZnO, and related nanocomposites toward practical pollutant degradation, engineered adsorbents, modified separation membranes, and solar-driven water purification.',
    descriptionBn:
      'TiO₂, Cu₂O, CuS, ZnO, GO/ZnO ও সংশ্লিষ্ট ন্যানোকম্পোজিট নিয়ে কাজের অভিজ্ঞতাকে দূষক বিয়োজন, অ্যাডজরবেন্ট, মেমব্রেন পরিবর্তন ও সৌর-চালিত পানি পরিশোধনের দিকে সম্প্রসারণ।',
    descriptionNe:
      'TiO₂, Cu₂O, CuS, ZnO, GO/ZnO तथा सम्बन्धित न्यानोकम्पोजिट अनुभवलाई व्यावहारिक प्रदूषक विघटन, एड्जर्बेन्ट, संशोधित मेम्ब्रेन र सौर्य-संचालित पानी शुद्धीकरणतर्फ विस्तार।',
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
    subtitle: 'Interdisciplinary Interest',
    subtitleBn: 'আন্তঃবিভাগীয় আগ্রহ',
    description:
      'Functional nanocomposites for selective gas and chemical sensing, non-invasive diagnostic interfaces, and protective antibacterial or antiviral surface coatings.',
    descriptionBn:
      'গ্যাস ও রাসায়নিক সেন্সিং, ডায়াগনস্টিক ইন্টারফেস এবং জীবাণুনাশক বা ভাইরাস-প্রতিরোধী পৃষ্ঠের আবরণের জন্য কার্যকরী ন্যানোকম্পোজিট।',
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
    subtitle: 'Interdisciplinary Interest',
    subtitleBn: 'আন্তঃবিভাগীয় আগ্রহ',
    description:
      'Industrial-waste-derived geopolymer binders, fire-retardant nano-additives, and engineered polymer nanocomposite fibers for durable low-carbon structural materials.',
    descriptionBn:
      'শিল্পবর্জ্য-ভিত্তিক জিওপলিমার, অগ্নি-নিরোধক ন্যানো-অ্যাডিটিভ ও ত্রিমাত্রিক প্রিন্টযোগ্য পলিমার ন্যানোকম্পোজিট।',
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
    subtitle: 'Interdisciplinary Interest',
    subtitleBn: 'আন্তঃবিভাগীয় আগ্রহ',
    description:
      'Structural ceramics, nanocrystalline alloys, and anti-corrosion protective coatings designed for demanding industrial and energy-infrastructure environments.',
    descriptionBn:
      'কঠোর শিল্প ও জ্বালানি অবকাঠামোর জন্য স্ট্রাকচারাল সিরামিক, ন্যানোক্রিস্টালাইন অ্যালয় ও ক্ষয়-প্রতিরোধী আবরণ।',
    topics: [
      'Nanocrystalline alloys',
      'Structural ceramics',
      'Anti-corrosion coatings',
      'Protective surface engineering',
      'Coatings for high-voltage insulators',
    ],
  },
  {
    id: 'desalination',
    tier: 'interdisciplinary',
    code: 'G',
    title: 'Water Desalination and Membrane Technology',
    titleBn: 'পানি লবণমুক্তকরণ ও মেমব্রেন প্রযুক্তি',
    subtitle: 'Interdisciplinary Interest',
    subtitleBn: 'আন্তঃবিভাগীয় আগ্রহ',
    description:
      'Antifouling reverse-osmosis membrane engineering, organic pollutant adsorption (phenol, xylene), and durable solar-assisted purification systems.',
    descriptionBn:
      'অ্যান্টিফাউলিং রিভার্স-অসমোসিস মেমব্রেন, জৈব দূষক শোষণ ও দীর্ঘস্থায়ী সৌর পানি পরিশোধন ব্যবস্থা।',
    topics: [
      'Antifouling reverse-osmosis membranes',
      'Nanomaterial-based adsorbents',
      'Removal of organic pollutants (phenol, xylene)',
      'Solar-driven water purification',
      'Membrane surface modification & durability',
    ],
  },
];

export const ROADMAP_STAGES = [
  {
    stage: '01',
    title: 'Existing Foundation',
    titleBn: 'বিদ্যমান ভিত্তি',
    status: 'Established Base',
    description:
      'B.Sc. in Applied Chemistry & Chemical Engineering, synthesis and characterization of TiO₂-, Cu₂O-, CuS-, γ-Al₂O₃-, ZnO-, and GO/ZnO-based nanomaterials, and BCSIR research experience.',
    descriptionBn:
      'ফলিত রসায়ন ও কেমিক্যাল ইঞ্জিনিয়ারিংয়ে স্নাতক ডিগ্রি, TiO₂, Cu₂O, CuS, γ-Al₂O₃, ZnO ও GO/ZnO-ভিত্তিক ন্যানোম্যাটেরিয়ালস সংশ্লেষণ ও গবেষণা এবং বিসিএসআইআর অভিজ্ঞতা।',
  },
  {
    stage: '02',
    title: 'Advanced Research Training',
    titleBn: 'উন্নত গবেষণা প্রশিক্ষণ',
    status: 'Next Step',
    description:
      'Structured postgraduate education (MS/PhD), advanced electrochemical and structural characterization, rigorous experimental design, and computational modeling.',
    descriptionBn:
      'স্নাতকোত্তর শিক্ষা (MS/PhD), উন্নত তড়িৎ-রাসায়নিক ও গঠনগত ক্যারেক্টারাইজেশন, সুশৃঙ্খল পরীক্ষা নকশা এবং কম্পিউটেশনাল মডেলিং।',
  },
  {
    stage: '03',
    title: 'Focused Energy Materials Research',
    titleBn: 'ব্যাটারি ও হাইড্রোজেন পদার্থে বিশেষায়ন',
    status: 'Graduate Specialization',
    description:
      'Deep specialization in next-generation battery materials (Li-ion/Na-ion electrodes and interfaces) and catalyst development for green hydrogen production (HER/OER).',
    descriptionBn:
      'পরবর্তী প্রজন্মের ব্যাটারি ম্যাটেরিয়ালস (Li-ion/Na-ion ইলেকট্রোড ও ইন্টারফেস) এবং সবুজ হাইড্রোজেন উৎপাদনের ক্যাটালিস্টে গভীর বিশেষায়ন।',
  },
  {
    stage: '04',
    title: 'Advanced Research Capability',
    titleBn: 'উচ্চতর গবেষণা সক্ষমতা',
    status: 'Mid-Term Milestone',
    description:
      'Leading reproducible experiments, publishing peer-reviewed findings in energy materials, and collaborating across international interdisciplinary teams.',
    descriptionBn:
      'নির্ভুল ও পুনরাবৃত্তিযোগ্য পরীক্ষা পরিচালনা, মানসম্মত আন্তর্জাতিক প্রকাশনা এবং আন্তঃবিভাগীয় দলগত গবেষণা সহযোগিতা।',
  },
  {
    stage: '05',
    title: 'Long-Term Scientific Contribution',
    titleBn: 'দীর্ঘমেয়াদি বৈজ্ঞানিক অবদান',
    status: 'Long-Term Vision',
    description:
      'Contributing meaningfully to clean energy storage, sustainable hydrogen technologies, and accessible scientific mentorship.',
    descriptionBn:
      'পরিচ্ছন্ন শক্তি সঞ্চয়, টেকসই হাইড্রোজেন প্রযুক্তি এবং সহজলভ্য বিজ্ঞান শিক্ষায় দীর্ঘমেয়াদি অবদান রাখা।',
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
    institution: 'Bridgewater International School',
    location: 'Sinamangal, Kathmandu, Nepal',
    period: '2026 – Present',
    level: 'Classes 8, 9, and 10',
    summary:
      'Preparing concept-based science lessons, classroom exercises, educational notes, and examination assessments while encouraging scientific curiosity.',
    summaryBn:
      'ধারণাভিত্তিক বিজ্ঞান পাঠ পরিকল্পনা, শ্রেণিকক্ষের অনুশীলনী, নোট ও পরীক্ষা প্রস্তুতিমূলক প্রশ্ন তৈরির মাধ্যমে শিক্ষার্থীদের বিজ্ঞানমনস্ক করে তোলা।',
  },
  {
    id: 'private-tutoring',
    role: 'Private Tutor (English-Version Curriculum)',
    institution: 'Independent Academic Support',
    location: 'Kushtia & Dhaka, Bangladesh',
    period: '2021 – 2025',
    level: 'School-level Mathematics, Science & English',
    summary:
      'Delivered tailored one-to-one and small-group tutoring to English-version school students, adapting explanations to individual learning needs while supporting educational expenses.',
    summaryBn:
      'স্নাতক অধ্যয়নকালে বাংলাদেশের ইংলিশ ভার্সন স্কুল শিক্ষার্থীদের গণিত, বিজ্ঞান ও ইংরেজিতে ব্যক্তিগত শিক্ষাদান।',
  },
  {
    id: 'siddharth',
    role: 'Science Instructor',
    institution: 'Siddharth Coaching Center',
    location: 'Nepal (Remote & In-Person)',
    period: '2020 – 2021 (8 months)',
    level: 'Classes 8, 9, and 10 — Science',
    summary:
      'Prepared structured lessons, concept-focused explanations, and exam preparation support for secondary students during university closure.',
    summaryBn:
      'বিশ্ববিদ্যালয় বন্ধ থাকাকালীন প্রায় আট মাস অষ্টম থেকে দশম শ্রেণির শিক্ষার্থীদের বিজ্ঞান পড়ানো।',
  },
  {
    id: 'voluntary',
    role: 'Voluntary Community Teacher',
    institution: 'Community Education Support',
    location: 'Community Initiative',
    period: '2018 – 2019',
    level: 'Classes 1–8 (Mathematics, Science & English)',
    summary:
      'Offered free academic assistance to local children as a voluntary contribution toward foundational literacy, numeracy, and educational encouragement.',
    summaryBn:
      'দ্বাদশ শ্রেণির পর সম্পূর্ণ বিনামূল্যে প্রথম থেকে অষ্টম শ্রেণির শিশুদের গণিত, বিজ্ঞান ও ইংরেজিতে স্বেচ্ছাসেবী শিক্ষাদান।',
  },
];

export interface CredentialItem {
  id: string;
  title: string;
  institution: string;
  date: string;
  credentialId?: string;
  description: string;
  fileId?: string;
}

export const INITIAL_TRAININGS: CredentialItem[] = [
  {
    id: 'train-idp-2026',
    title: 'IELTS Teacher Training — Writing: Understanding the Assessment Criteria',
    institution: 'IDP Education Ltd.',
    date: '14 November 2026',
    credentialId: '3e30-bb29-058d-9080',
    description:
      'NEAS quality-endorsed teacher training program (40 CPD points under English Australia CPD Framework) covering IELTS Writing assessment criteria and pedagogical methodology.',
  },
  {
    id: 'train-bcsir-2026',
    title: 'Research Training in Nanomaterial Synthesis and Advanced Characterization Techniques',
    institution: 'BCSIR Laboratories',
    date: 'March 2026',
    description:
      'Hands-on laboratory training covering wet-chemical synthesis, sample preparation, and analytical characterization workflows for functional nanomaterials.',
  },
  {
    id: 'train-iu-2025',
    title: 'Research Poster Presentation — Sustainable Research & Development in Nanotechnology',
    institution: 'ACCE Department Alumni Association, Islamic University, Kushtia',
    date: '13 December 2025',
    credentialId: '25/RPP/PS038',
    description:
      'Presented the research poster "Rapid Microwave-Assisted Green Synthesis of Hexagonal CuS Nanoparticles for Advanced Environmental Applications."',
  },
  {
    id: 'train-tici-2025',
    title: 'Industrial Process Unit Operation & Process Control Technique',
    institution: 'Training Institute for Chemical Industries (TICI), BCIC',
    date: '20 February 2025',
    credentialId: '27960',
    description:
      '4-week intensive training course (25 January – 20 February 2025) covering chemical process unit operations, instrumentation, and control techniques. Final evaluation grade: A+.',
  },
  {
    id: 'train-api-2023',
    title: 'Role of a Chemist in API Manufacturing Industries',
    institution: 'Alumni Association of ACCE, Islamic University, Kushtia',
    date: '23 September 2023',
    credentialId: '1736/23',
    description:
      'Industry-focused training workshop addressing Active Pharmaceutical Ingredient (API) manufacturing workflows, quality assurance, and industrial chemical practices.',
  },
];

export type CertificateCategory = 'Registration' | 'Training' | 'Presentation' | 'Workshop' | 'Award';

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  category: CertificateCategory;
  credentialNo?: string;
  note?: string;
  imageUrl?: string;
  fileId?: string;
}

export const INITIAL_CERTIFICATES: CertificateItem[] = [
  {
    id: 'cert-nec-99473',
    title: 'General Registered Engineer — Chemical Engineering',
    issuer: 'Nepal Engineering Council (NEC)',
    date: '6 July 2026',
    category: 'Registration',
    credentialNo: '99473',
    note: 'Official statutory engineering license issued by the Nepal Engineering Council, Kathmandu, Nepal (Serial No. 0001782).',
    imageUrl: '/assets/aistudio/image_03f3aa43.png',
  },
  {
    id: 'cert-tici-2025',
    title: 'Industrial Process Unit Operation & Process Control Technique',
    issuer: 'Training Institute for Chemical Industries (TICI), BCIC',
    date: '20 February 2025',
    category: 'Training',
    credentialNo: '27960',
    note: '4-week industrial training program (25 January – 20 February 2025) completed with Grade A+ in the final evaluation.',
    imageUrl: '/assets/aistudio/image_79505b6e.png',
  },
  {
    id: 'cert-iu-poster-2025',
    title: 'Certificate of Presentation — Research Poster Presentation 2025',
    issuer: 'ACCE Dept. Alumni Association, Islamic University, Kushtia',
    date: '13 December 2025',
    category: 'Presentation',
    credentialNo: '25/RPP/PS038',
    note: 'Research poster: "Rapid Microwave-Assisted Green Synthesis of Hexagonal CuS Nanoparticles for Advanced Environmental Applications."',
    imageUrl: '/assets/aistudio/image_40c996ec.png',
  },
  {
    id: 'cert-idp-ielts-2026',
    title: 'IELTS Teacher Training — Writing Assessment Criteria',
    issuer: 'IDP Education Ltd.',
    date: '14 November 2026',
    category: 'Training',
    credentialNo: '3e30-bb29-058d-9080',
    note: 'NEAS quality-endorsed completion certificate recognizing 40 CPD points under English Australia’s CPD Framework.',
    imageUrl: '/assets/aistudio/image_74bbcf2c.png',
  },
  {
    id: 'cert-api-workshop-2023',
    title: 'Role of a Chemist in API Manufacturing Industries',
    issuer: 'Alumni Association of ACCE, Islamic University, Kushtia',
    date: '23 September 2023',
    category: 'Workshop',
    credentialNo: '1736/23',
    note: 'Practical industry workshop held at the Department of Applied Chemistry & Chemical Engineering, Islamic University.',
    imageUrl: '/assets/aistudio/image_b3d9365a.png',
  },
];

export const INITIAL_AWARDS: CredentialItem[] = [
  {
    id: 'award-iu-excellence',
    title: 'Academic Excellence Award',
    institution: 'Islamic University, Kushtia-7003, Bangladesh',
    date: '2025',
    description:
      'Awarded in recognition of sustained academic achievement (CGPA 3.69/4.00; ranked 2nd among 40 international students).',
  },
  {
    id: 'award-bcsir-methodology',
    title: "Supervisor's Research Methodology Award",
    institution: 'BCSIR Laboratories',
    date: '2026',
    description:
      'Recognizes experimental discipline, meticulous laboratory recordkeeping, and contributions to research methodology.',
  },
  {
    id: 'award-mg-scholarship',
    title: 'Mahatma Gandhi Scholarship Scheme',
    institution: 'Government of India',
    date: 'Classes 11–12',
    description:
      'Competitive academic scholarship awarded for merit-based higher secondary studies.',
  },
];

export const RECENT_UPDATES = [
  {
    id: 'upd-1',
    date: '2026',
    category: 'Publication',
    title: 'Co-authored paper in Chemistry of Inorganic Materials on nanocrystalline γ-Al₂O₃',
    titleBn: 'ন্যানোক্রিস্টালাইন γ-Al₂O₃ বিষয়ক সহ-লিখিত গবেষণাপত্র Chemistry of Inorganic Materials-এ প্রকাশিত',
    link: '/publications',
  },
  {
    id: 'upd-2',
    date: 'March 2026',
    category: 'Training',
    title: 'Research Training in Nanomaterial Synthesis and Advanced Characterization at BCSIR Laboratories',
    titleBn: 'বিসিএসআইআর ল্যাবরেটরিতে ন্যানোম্যাটেরিয়াল সংশ্লেষণ ও উন্নত ক্যারেক্টারাইজেশন প্রশিক্ষণ',
    link: '/credentials',
  },
  {
    id: 'upd-3',
    date: 'December 2025',
    category: 'Poster Presentation',
    title: 'Presented research poster on microwave-assisted green synthesis of hexagonal CuS nanoparticles at Islamic University',
    titleBn: 'ইসলামী বিশ্ববিদ্যালয়ে হেক্সাগোনাল CuS ন্যানোকণার সবুজ সংশ্লেষণ বিষয়ক গবেষণা পোস্টার উপস্থাপন',
    link: '/publications',
  },
  {
    id: 'upd-4',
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
  {
    id: 'res-intro-nano',
    category: 'Materials Science',
    title: 'Introduction to Nanomaterials',
    titleBn: 'ন্যানোম্যাটেরিয়ালসের পরিচিতি',
    summary: 'Beginner-friendly guide explaining scale-dependent properties, surface-to-volume ratios, and real-world applications.',
    summaryBn: 'ন্যানোস্কেলের বৈশিষ্ট্য, পৃষ্ঠতল-আয়তন অনুপাত এবং বাস্তব প্রয়োগ নিয়ে সহজবোধ্য নির্দেশিকা।',
    outline: ['What defines the nanoscale (1–100 nm)', 'Why optical and catalytic properties change', 'Overview of wet-chemical vs. physical synthesis'],
  },
  {
    id: 'res-battery-basics',
    category: 'Materials Science',
    title: 'Fundamentals of Li-ion & Na-ion Battery Materials',
    titleBn: 'Li-ion ও Na-ion ব্যাটারি ম্যাটেরিয়ালসের মৌলিক ধারণা',
    summary: 'Accessible overview of anode/cathode structures, ion transport, and interfacial stability in electrochemical energy storage.',
    summaryBn: 'তড়িৎ-রাসায়নিক শক্তি সঞ্চয়ে অ্যানোড/ক্যাথোড গঠন, আয়ন পরিবহন ও ইন্টারফেস স্থায়িত্বের পরিচিতি।',
    outline: ['Key components of a rechargeable battery', 'Role of nanostructured oxides and carbon composites', 'Current challenges in capacity retention and safety'],
  },
  {
    id: 'res-h2-catalysis',
    category: 'Materials Science',
    title: 'Catalysts for Green Hydrogen Production (HER & OER)',
    titleBn: 'সবুজ হাইড্রোজেন উৎপাদনের ক্যাটালিস্ট (HER ও OER)',
    summary: 'Conceptual walkthrough of water splitting, overpotential, semiconductor heterojunctions, and earth-abundant catalyst design.',
    summaryBn: 'ওয়াটার স্প্লিটিং, ওভারপটেনশিয়াল, সেমিকন্ডাক্টর হেটারোজাংশন ও ক্যাটালিস্ট নকশার ধারণাগত ব্যাখ্যা।',
    outline: ['Photocatalytic vs. electrocatalytic water splitting', 'Why active-site engineering matters', 'Charge separation in heterojunctions'],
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
    id: 'res-official-scholarships',
    category: 'Scholarships & PG',
    title: 'Finding Official Scholarship Opportunities',
    titleBn: 'অফিশিয়াল স্কলারশিপ খুঁজে পাওয়ার উপায়',
    summary: 'How Bangladeshi and Nepali students can verify Fulbright, DAAD, MEXT, Erasmus Mundus, CSC, and Commonwealth portals.',
    summaryBn: 'বাংলাদেশি ও নেপালি শিক্ষার্থীরা কীভাবে সরকারি ও বিশ্ববিদ্যালয়ের নির্ভরযোগ্য বৃত্তির উৎস যাচাই করবেন।',
    outline: ['Verify official program domains and announcements', 'Track eligibility windows realistically', 'Warning signs of scholarship scams'],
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
    id: 'res-school-science',
    category: 'School Science',
    title: 'Concept-Based School Science Notes (Classes 8–10)',
    titleBn: 'ধারণাভিত্তিক স্কুল বিজ্ঞান নোট (শ্রেণি ৮–১০)',
    summary: 'Clear explanations, everyday examples, and structured examination practice notes.',
    summaryBn: 'বাস্তব উদাহরণ ও অনুশীলন প্রশ্নসহ সহজবোধ্য বিজ্ঞান নোটের সংগ্রহ।',
    outline: ['Core physics & chemistry principles', 'Worked examples and diagrams', 'Revision checklists for board exams'],
  },
];

export const DOCUMENTS_LIST = [
  {
    id: 'academic-cv',
    title: 'Academic Curriculum Vitae (CV)',
    titleBn: 'একাডেমিক জীবনবৃত্তান্ত (CV)',
    description: 'Comprehensive academic record covering education, BCSIR research experience, thesis, publications, technical skills, and credentials.',
  },
  {
    id: 'research-statement',
    title: 'Research Statement',
    titleBn: 'গবেষণা বিবৃতি',
    description: 'Focused research statement detailing postgraduate objectives in battery materials and catalysts for hydrogen production.',
  },
  {
    id: 'research-poster',
    title: 'Conference Research Poster (CuS, Dec 2025)',
    titleBn: 'গবেষণা পোস্টার (CuS, ডিসেম্বর ২০২৫)',
    description: 'Rapid Microwave-Assisted Green Synthesis of Hexagonal CuS Nanoparticles (Islamic University, Bangladesh).',
  },
  {
    id: 'sop',
    title: 'Statement of Purpose',
    titleBn: 'স্টেটমেন্ট অব পারপাস (SOP)',
    description: 'Academic narrative connecting chemical engineering training with graduate research goals in clean energy materials.',
  },
  {
    id: 'certificates',
    title: 'Selected Certificates & Registration',
    titleBn: 'নির্বাচিত সনদ ও নিবন্ধন',
    description: 'Nepal Engineering Council registration, Academic Excellence Award, and verified research training certificates.',
  },
];

export interface VideoItem {
  id: string;
  title: string;
  category: 'Research Showcase' | 'Hydrogen & Batteries' | 'IELTS & Scholarships';
  url: string;
  summary: string;
}

export const INITIAL_VIDEOS: VideoItem[] = [
  {
    id: 'vid-nanomaterials-overview',
    title: 'Nanomaterials Synthesis & Energy Storage Research Overview',
    category: 'Research Showcase',
    url: '',
    summary: 'Add a YouTube link in Edit Mode to showcase your research walkthrough or laboratory presentation.',
  },
  {
    id: 'vid-hydrogen-batteries',
    title: 'Understanding Battery Materials & Green Hydrogen Catalysts',
    category: 'Hydrogen & Batteries',
    url: '',
    summary: 'Short educational explainer connecting nanostructured materials with clean energy applications.',
  },
  {
    id: 'vid-scholarship-guide',
    title: 'Scholarship & IELTS Preparation Guidance (English / বাংলা)',
    category: 'IELTS & Scholarships',
    url: '',
    summary: 'Bilingual guidance for Bangladeshi and Nepali students preparing competitive MS/PhD applications.',
  },
];

export interface SocialChannelItem {
  id: string;
  name: string;
  handle: string;
  url: string;
  status: 'Active' | 'Coming Soon';
  description: string;
  descriptionBn: string;
}

export const INITIAL_CHANNELS: SocialChannelItem[] = [
  {
    id: 'ch-whatsapp',
    name: 'WhatsApp Direct',
    handle: '+977 980-1772666',
    url: 'https://wa.me/9779801772666',
    status: 'Active',
    description: 'Direct academic networking, student guidance inquiries, and collaboration messages.',
    descriptionBn: 'সরাসরি একাডেমিক নেটওয়ার্কিং, শিক্ষার্থী নির্দেশনা ও গবেষণা সহযোগিতার বার্তা।',
  },
  {
    id: 'ch-linkedin',
    name: 'LinkedIn',
    handle: 'linkedin.com/in/mdreza11b98',
    url: 'https://www.linkedin.com/in/mdreza11b98',
    status: 'Active',
    description: 'Research updates, academic publications, credentials, and international connections.',
    descriptionBn: 'গবেষণা আপডেট, প্রকাশনা, পেশাগত সনদ এবং আন্তর্জাতিক নেটওয়ার্কিং।',
  },
  {
    id: 'ch-scholar',
    name: 'Google Scholar',
    handle: 'user=qNWFqfIAAAAJ',
    url: 'https://scholar.google.com/citations?hl=en&user=qNWFqfIAAAAJ',
    status: 'Active',
    description: 'Verified academic citation profile (std.iu.ac.bd) indexing peer-reviewed nanomaterial research.',
    descriptionBn: 'যাচাইকৃত গুগল স্কলার প্রোফাইল — প্রকাশিত গবেষণাপত্র ও সাইটেশন তালিকা।',
  },
  {
    id: 'ch-researchgate',
    name: 'ResearchGate',
    handle: 'researchgate.net/profile/Md-Mobashir-Reza',
    url: 'https://www.researchgate.net/profile/Md-Mobashir-Reza',
    status: 'Active',
    description: 'Full-text publications, conference posters, research interests, and academic collaboration network.',
    descriptionBn: 'রিসার্চগেট প্রোফাইল — পূর্ণাঙ্গ গবেষণাপত্র, পোস্টার ও আন্তর্জাতিক গবেষণা নেটওয়ার্ক।',
  },
  {
    id: 'ch-youtube',
    name: 'YouTube',
    handle: 'Education & Research Hub',
    url: '',
    status: 'Coming Soon',
    description: 'IELTS lessons, scholarship walkthroughs, research fundamentals, and materials science explainers.',
    descriptionBn: 'আইইএলটিএস পাঠ, স্কলারশিপ টিউটোরিয়াল ও গবেষণার মৌলিক বিষয় নিয়ে ভিডিও।',
  },
  {
    id: 'ch-facebook',
    name: 'Facebook',
    handle: 'Education & Research Hub',
    url: '',
    status: 'Coming Soon',
    description: 'Scholarship awareness, academic planning posts, and accessible Bangla explanations.',
    descriptionBn: 'বৃত্তি সচেতনতা, একাডেমিক পরিকল্পনা ও বাংলায় সহজ শিক্ষামূলক পোস্ট।',
  },
  {
    id: 'ch-instagram',
    name: 'Instagram',
    handle: 'Education & Research Hub',
    url: '',
    status: 'Coming Soon',
    description: 'Educational carousels, IELTS tips, research summaries, and visual study guides.',
    descriptionBn: 'শিক্ষামূলক ক্যারোসেল, আইইএলটিএস টিপস ও সংক্ষিপ্ত বৈজ্ঞানিক তথ্য।',
  },
];
