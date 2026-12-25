export interface ScientificAsset {
  id: string;
  src: string;
  alt: string;
  altBn: string;
  caption: string;
  captionBn: string;
  category: 'Nanomaterials' | 'Laboratory' | 'Energy' | 'Water' | 'Education';
  sourceNote: string;
  isIllustrative: boolean;
}

export const ASSETS = {
  heroLattice: '/src/assets/images/hero_nanomaterials_lattice_1798212894978.jpg',
  photocatalysisConcept: '/src/assets/images/research_photocatalysis_concept_1798212897390.jpg',
  wetLab: '/src/assets/images/research_wet_lab_1798212898169.jpg',
  energyMaterials: '/src/assets/images/focus_energy_materials_1798212897243.jpg',
  waterTreatment: '/src/assets/images/focus_water_treatment_1798212898334.jpg',
  eduHubDesk: '/src/assets/images/edu_hub_study_desk_1798212899783.jpg',
} as const;

export const GENERATED_ASSETS_LIST: ScientificAsset[] = [
  {
    id: 'heterojunction-lattice',
    src: ASSETS.heroLattice,
    alt: 'Conceptual 3D visualization of a layered semiconductor heterojunction crystal lattice representing TiO₂/C₃N₄ nanocomposites.',
    altBn: 'TiO₂/C₃N₄ ন্যানোকম্পোজিটকে নির্দেশকারী স্তরযুক্ত সেমিকন্ডাক্টর হেটারোজাংশন ক্রিস্টাল ল্যাটিসের ধারণাগত ত্রিমাত্রিক চিত্র।',
    caption: 'Conceptual Visualization: Layered Semiconductor Heterojunction (TiO₂/C₃N₄ Motif)',
    captionBn: 'ধারণাগত চিত্র: স্তরযুক্ত সেমিকন্ডাক্টর হেটারোজাংশন (TiO₂/C₃N₄ মোটিফ)',
    category: 'Nanomaterials',
    sourceNote: 'Generated scientific illustration for conceptual explanation (not experimental data).',
    isIllustrative: true,
  },
  {
    id: 'photocatalysis-suspension',
    src: ASSETS.photocatalysisConcept,
    alt: 'Conceptual illustration of photocatalytic semiconductor nanoparticles illuminated by sunlight inside an aqueous medium.',
    altBn: 'সূর্যালোকে আলোকিত জলীয় মাধ্যমে ফটোক্যাটালিটিক সেমিকন্ডাক্টর ন্যানোকণার ধারণাগত চিত্র।',
    caption: 'Conceptual Visualization: Solar-Driven Photocatalytic Nanoparticles in Aqueous Suspension',
    captionBn: 'ধারণাগত চিত্র: জলীয় দ্রবণে সৌর-চালিত ফটোক্যাটালিটিক ন্যানোকণা',
    category: 'Nanomaterials',
    sourceNote: 'Generated conceptual illustration (not a photograph of personal thesis experiments).',
    isIllustrative: true,
  },
  {
    id: 'wet-chemistry-bench',
    src: ASSETS.wetLab,
    alt: 'Representative modern nanomaterials synthesis laboratory bench with glassware, micropipettes, and hydrothermal autoclave.',
    altBn: 'কাঁচপাত্র, মাইক্রোপিপেট এবং হাইড্রোথার্মাল অটোক্লেভসহ আধুনিক ন্যানোম্যাটেরিয়ালস সংশ্লেষণ ল্যাবরেটরির প্রতিনিধিত্বমূলক চিত্র।',
    caption: 'Representative Visual: Modern Wet-Chemical Synthesis & Hydrothermal Preparation Setup',
    captionBn: 'প্রতিনিধিত্বমূলক চিত্র: আধুনিক ওয়েট-কেমিক্যাল সংশ্লেষণ ও হাইড্রোথার্মাল প্রস্তুতি বেঞ্চ',
    category: 'Laboratory',
    sourceNote: 'Representative illustration of wet-chemistry workflows (not a photograph of BCSIR facilities).',
    isIllustrative: true,
  },
  {
    id: 'energy-materials-film',
    src: ASSETS.energyMaterials,
    alt: 'Macro conceptual rendering of layered electrode sheets and crystalline perovskite-style thin film for sustainable energy storage.',
    altBn: 'টেকসই শক্তি সঞ্চয়ের জন্য স্তরযুক্ত ইলেকট্রোড শিট ও ক্রিস্টালাইন পেরোভস্কাইট-ধাঁচের থিন ফিল্মের ধারণাগত চিত্র।',
    caption: 'Conceptual Visualization: Layered Electrode & Photovoltaic Functional Materials',
    captionBn: 'ধারণাগত চিত্র: স্তরযুক্ত ইলেকট্রোড ও ফটোভোলটাইক কার্যকরী পদার্থ',
    category: 'Energy',
    sourceNote: 'Generated conceptual illustration representing future research interests in energy materials.',
    isIllustrative: true,
  },
  {
    id: 'nanofiltration-membrane',
    src: ASSETS.waterTreatment,
    alt: 'Conceptual macro rendering of a microporous polymer membrane surface with purified water droplets.',
    altBn: 'বিশুদ্ধ পানির ফোঁটাসহ মাইক্রোপোরাস পলিমার মেমব্রেন পৃষ্ঠের ধারণাগত চিত্র।',
    caption: 'Conceptual Visualization: Nanostructured Membrane Surface for Water Treatment',
    captionBn: 'ধারণাগত চিত্র: পানি পরিশোধনের জন্য ন্যানোস্ট্রাকচার্ড মেমব্রেন পৃষ্ঠ',
    category: 'Water',
    sourceNote: 'Generated conceptual illustration for environmental & membrane research interests.',
    isIllustrative: true,
  },
  {
    id: 'academic-study-desk',
    src: ASSETS.eduHubDesk,
    alt: 'Calm editorial study desk with open grid notebook, hardcover book, fountain pen, and reading glasses by natural window light.',
    altBn: 'খোলা নোটবুক, হার্ডকভার বই, ফাউন্টেন পেন ও চশমাসহ শান্ত একাডেমিক পড়ার টেবিলের চিত্র।',
    caption: 'Editorial Visual: Academic Study, Writing & Mentorship Environment',
    captionBn: 'সম্পাদকীয় চিত্র: একাডেমিক অধ্যয়ন, লেখালেখি ও মেন্টরশিপের পরিবেশ',
    category: 'Education',
    sourceNote: 'Generated editorial image representing the planned Education & Research Hub.',
    isIllustrative: true,
  },
];
