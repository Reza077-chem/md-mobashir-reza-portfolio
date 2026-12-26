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
  wetLab: '/images/wet-chemical-synthesis-lab.jpg',
  wetLabSafety: '/src/assets/images/wet_lab_safety_bench_1798295686167.jpg',
  hydrothermalSynthesis: '/src/assets/images/synthesis_hydrothermal_1798295667713.jpg',
  microwaveSynthesis: '/src/assets/images/microwave_reactor_clean_1798295685417.jpg',
  coprecipitationSynthesis: '/src/assets/images/synthesis_coprecipitation_1798295668635.jpg',
  energyMaterials: '/src/assets/images/focus_energy_materials_1798212897243.jpg',
  waterTreatment: '/src/assets/images/focus_water_treatment_1798212898334.jpg',
  eduHubDesk: '/src/assets/images/edu_hub_study_desk_1798212899783.jpg',
} as const;

export const GENERATED_ASSETS_LIST: ScientificAsset[] = [
  {
    id: 'heterojunction-lattice',
    src: ASSETS.heroLattice,
    alt: '3D visualization of a layered semiconductor heterojunction crystal lattice representing TiO₂/C₃N₄ nanocomposites.',
    altBn: 'TiO₂/C₃N₄ ন্যানোকম্পোজিটকে নির্দেশকারী স্তরযুক্ত সেমিকন্ডাক্টর হেটারোজাংশন ক্রিস্টাল ল্যাটিসের ত্রিমাত্রিক চিত্র।',
    caption: 'Layered Semiconductor Heterojunction (TiO₂/C₃N₄ Motif)',
    captionBn: 'স্তরযুক্ত সেমিকন্ডাক্টর হেটারোজাংশন (TiO₂/C₃N₄ মোটিফ)',
    category: 'Nanomaterials',
    sourceNote: 'Scientific visualization of heterojunction architecture.',
    isIllustrative: true,
  },
  {
    id: 'photocatalysis-suspension',
    src: ASSETS.photocatalysisConcept,
    alt: 'Photocatalytic semiconductor nanoparticles illuminated by sunlight inside an aqueous medium.',
    altBn: 'সূর্যালোকে আলোকিত জলীয় মাধ্যমে ফটোক্যাটালিটিক সেমিকন্ডাক্টর ন্যানোকণার চিত্র।',
    caption: 'Solar-Driven Photocatalytic Nanoparticles in Aqueous Suspension',
    captionBn: 'জলীয় দ্রবণে সৌর-চালিত ফটোক্যাটালিটিক ন্যানোকণা',
    category: 'Nanomaterials',
    sourceNote: 'Scientific visualization of photocatalytic reactions.',
    isIllustrative: true,
  },
  {
    id: 'wet-chemistry-bench',
    src: ASSETS.wetLab,
    alt: 'Real wet-chemical nanomaterials synthesis bench showing an analytical weighing balance, precursor reagent bottles, magnetic stirrer hotplate with precursor solution, centrifuge with wash tubes, Buchner filtration flask, drying oven, and desiccator.',
    altBn: 'অ্যানালিটিক্যাল ব্যালেন্স, প্রিকারসর বোতল, ম্যাগনেটিক স্টিয়ারার হটপ্লেট, সেন্ট্রিফিউজ, ফিল্ট্রেশন ফ্লাস্ক, ড্রাইং ওভেন এবং ডেসিকেটরসহ বাস্তব ওয়েট-কেমিক্যাল ন্যানোম্যাটেরিয়ালস সংশ্লেষণ ল্যাব বেঞ্চ।',
    caption: 'Wet-Chemical Synthesis Lab — Precursor Weighing to Washing & Drying',
    captionBn: 'ওয়েট-কেমিক্যাল সংশ্লেষণ ল্যাব — ওজন নেওয়া ও প্রিকারসর প্রস্তুতি থেকে ওয়াশিং ও ড্রাইং',
    category: 'Laboratory',
    sourceNote: 'End-to-end wet-chemical nanomaterials synthesis workflow.',
    isIllustrative: true,
  },
  {
    id: 'wet-lab-operations-safety',
    src: ASSETS.wetLabSafety,
    alt: 'Clean wet-chemistry laboratory bench featuring a glass fume hood, analytical balance, precision micropipette, labeled reagent bottles, safety goggles, and nitrile gloves.',
    altBn: 'ফিউম হুড, অ্যানালিটিক্যাল ব্যালেন্স, মাইক্রোপিপেট, রিএজেন্ট বোতল, সেফটি গগলস ও নাইট্রাইল গ্লাভসসহ ওয়েট-ল্যাবরেটরি নিরাপত্তা পরিবেশ।',
    caption: 'Wet-Laboratory Operations & Chemical Safety Setup',
    captionBn: 'ওয়েট-ল্যাবরেটরি কার্যক্রম ও রাসায়নিক নিরাপত্তা ব্যবস্থা',
    category: 'Laboratory',
    sourceNote: 'Laboratory operations and safety workflow visualization.',
    isIllustrative: true,
  },
  {
    id: 'hydrothermal-synthesis-reactor',
    src: ASSETS.hydrothermalSynthesis,
    alt: 'Stainless-steel hydrothermal autoclave reactor beside its open white PTFE Teflon liner, borosilicate beaker of precursor solution, and laboratory drying oven.',
    altBn: 'স্টেইনলেস-স্টিল হাইড্রোথার্মাল অটোক্লেভ রিঅ্যাক্টর, সাদা PTFE টেফলন লাইনার, প্রিকারসর দ্রবণ ও ড্রাইং ওভেন।',
    caption: 'Hydrothermal Synthesis — Autoclave Reactor & PTFE Liner',
    captionBn: 'হাইড্রোথার্মাল সংশ্লেষণ — অটোক্লেভ রিঅ্যাক্টর ও PTFE লাইনার',
    category: 'Laboratory',
    sourceNote: 'Hydrothermal synthesis equipment setup.',
    isIllustrative: true,
  },
  {
    id: 'microwave-synthesis-system',
    src: ASSETS.microwaveSynthesis,
    alt: 'Compact scientific microwave-assisted synthesis reactor next to a metal rack holding transparent borosilicate reaction vials with teal precursor solution.',
    altBn: 'প্রিকারসর দ্রবণসহ বোরোসিলিকেট রিঅ্যাকশন ভায়াল এবং আধুনিক মাইক্রোওয়েভ-সহায়তাকৃত সংশ্লেষণ রিঅ্যাক্টর।',
    caption: 'Microwave-Assisted Synthesis — Pressurized Reactor & Vials',
    captionBn: 'মাইক্রোওয়েভ-সহায়তাকৃত সংশ্লেষণ — রিঅ্যাক্টর ও রিঅ্যাকশন ভায়াল',
    category: 'Laboratory',
    sourceNote: 'Microwave-assisted nanomaterials synthesis system.',
    isIllustrative: true,
  },
  {
    id: 'coprecipitation-synthesis-setup',
    src: ASSETS.coprecipitationSynthesis,
    alt: 'Co-precipitation synthesis setup with a glass burette dripping into a stirred beaker on a digital magnetic stirrer hotplate beside capped centrifuge tubes.',
    altBn: 'ম্যাগনেটিক স্টিয়ারার হটপ্লেট, বুরেট ড্রপিং ফানেল এবং সেন্ট্রিফিউজ টিউবসহ কো-প্রিসিপিটেশন সংশ্লেষণ ব্যবস্থা।',
    caption: 'Co-Precipitation Synthesis — Controlled Addition & Stirring',
    captionBn: 'কো-প্রিসিপিটেশন সংশ্লেষণ — নিয়ন্ত্রিত ড্রপিং ও স্টিয়ারিং',
    category: 'Laboratory',
    sourceNote: 'Co-precipitation wet-chemical synthesis workflow.',
    isIllustrative: true,
  },
  {
    id: 'energy-materials-film',
    src: ASSETS.energyMaterials,
    alt: 'Layered electrode sheets and crystalline thin film for electrochemical energy storage.',
    altBn: 'তড়িৎ-রাসায়নিক শক্তি সঞ্চয়ের জন্য স্তরযুক্ত ইলেকট্রোড শিট ও ক্রিস্টালাইন থিন ফিল্ম।',
    caption: 'Layered Electrode & Energy Storage Functional Materials',
    captionBn: 'স্তরযুক্ত ইলেকট্রোড ও শক্তি সঞ্চয়কারী কার্যকরী পদার্থ',
    category: 'Energy',
    sourceNote: 'Visualization of energy storage materials.',
    isIllustrative: true,
  },
  {
    id: 'nanofiltration-membrane',
    src: ASSETS.waterTreatment,
    alt: 'Microporous polymer membrane surface with purified water droplets.',
    altBn: 'বিশুদ্ধ পানির ফোঁটাসহ মাইক্রোপোরাস পলিমার মেমব্রেন পৃষ্ঠ।',
    caption: 'Nanostructured Membrane Surface for Water Treatment',
    captionBn: 'পানি পরিশোধনের জন্য ন্যানোস্ট্রাকচার্ড মেমব্রেন পৃষ্ঠ',
    category: 'Water',
    sourceNote: 'Visualization of membrane water purification.',
    isIllustrative: true,
  },
  {
    id: 'academic-study-desk',
    src: ASSETS.eduHubDesk,
    alt: 'Academic study desk with open grid notebook, hardcover book, fountain pen, and reading glasses by natural window light.',
    altBn: 'খোলা নোটবুক, হার্ডকভার বই, ফাউন্টেন পেন ও চশমাসহ শান্ত একাডেমিক পড়ার টেবিলের চিত্র।',
    caption: 'Academic Study, Writing & Mentorship Environment',
    captionBn: 'একাডেমিক অধ্যয়ন, লেখালেখি ও মেন্টরশিপের পরিবেশ',
    category: 'Education',
    sourceNote: 'Editorial study visual for Education & Research Hub.',
    isIllustrative: true,
  },
];
