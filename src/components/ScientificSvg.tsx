import { ArrowRight } from 'lucide-react';

export function SynthesisWorkflowDiagram({ isBn = false }: { isBn?: boolean }) {
  const steps = isBn
    ? [
        { num: '০১', title: 'পদার্থ সংশ্লেষণ', sub: 'হাইড্রোথার্মাল TiO₂ ও TiO₂/C₃N₄' },
        { num: '০২', title: 'গঠনগত বিশ্লেষণ', sub: 'XRD ক্রিস্টাল ফেজ যাচাই' },
        { num: '০৩', title: 'অপটিক্যাল বিশ্লেষণ', sub: 'UV–Visible স্পেকট্রোস্কোপি' },
        { num: '০৪', title: 'ফটোক্যাটালিটিক পরীক্ষা', sub: 'মিথিলিন ব্লু বিয়োজন' },
        { num: '০৫', title: 'কাইনেটিক মূল্যায়ন', sub: 'সময়ের সাথে বিয়োজন হার' },
      ]
    : [
        { num: '01', title: 'Material Synthesis', sub: 'Hydrothermal TiO₂ & TiO₂/C₃N₄' },
        { num: '02', title: 'Structural Characterization', sub: 'XRD phase & crystal review' },
        { num: '03', title: 'Optical Analysis', sub: 'UV–Visible spectroscopy' },
        { num: '04', title: 'Photocatalytic Testing', sub: 'Methylene Blue degradation' },
        { num: '05', title: 'Kinetic Evaluation', sub: 'Degradation trend analysis' },
      ];

  return (
    <div className="bg-white border border-[#DCE3EB] rounded-lg p-5 sm:p-6">
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4 items-stretch">
        {steps.map((step, index) => (
          <div key={step.num} className="relative flex flex-col">
            <div className="flex-1 bg-[#F6F8FA] border border-[#DCE3EB] rounded-md p-4 flex flex-col">
              <span className="font-mono text-xs font-medium text-[#0D6E6E] tabular-nums">{step.num}</span>
              <h4 className="mt-2 text-sm font-semibold text-[#0B1F3A] leading-snug">{step.title}</h4>
              <p className="mt-1.5 text-xs text-[#475569] leading-relaxed">{step.sub}</p>
            </div>
            {index < steps.length - 1 && (
              <div
                aria-hidden="true"
                className="hidden md:flex absolute -right-3.5 top-1/2 -translate-y-1/2 z-10 w-3 h-3 items-center justify-center text-[#0D6E6E]"
              >
                <ArrowRight className="w-3.5 h-3.5" strokeWidth={2} />
              </div>
            )}
          </div>
        ))}
      </div>
      <p className="mt-4 text-xs text-[#475569]">
        {isBn
          ? 'ধারণাগত কর্মপ্রবাহ: স্নাতক পর্যায়ের নথিভুক্ত গবেষণা ধাপসমূহ প্রদর্শিত (অতিরিক্ত পরীক্ষামূলক শর্ত বা ধ্রুবক যুক্ত করা হয়নি)।'
          : 'Conceptual research workflow illustrating documented undergraduate thesis stages (no fabricated experimental constants or parameters).'}
      </p>
    </div>
  );
}

export function HeterojunctionBandDiagram() {
  return (
    <div className="bg-white border border-[#DCE3EB] rounded-lg p-5">
      <svg
        viewBox="0 0 640 240"
        className="w-full h-auto"
        role="img"
        aria-label="Conceptual schematic showing semiconductor heterojunction charge separation between conduction and valence bands under light illumination"
      >
        <rect x="0" y="0" width="640" height="240" fill="#FFFFFF" />
        {/* Light wave arrows */}
        <path d="M 130 22 L 155 58 M 155 22 L 180 58" stroke="#A67C2E" strokeWidth="2" strokeLinecap="round" />
        <polygon points="155,61 149,53 158,51" fill="#A67C2E" />
        <polygon points="180,61 174,53 183,51" fill="#A67C2E" />
        <text x="192" y="38" fill="#8A6520" fontSize="11" fontFamily="IBM Plex Mono, monospace">
          hν (incident light)
        </text>

        {/* Semiconductor A box */}
        <rect x="85" y="70" width="180" height="32" rx="3" fill="#0B1F3A" opacity="0.92" />
        <text x="175" y="90" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="600">
          Conduction Band (CB)
        </text>
        <rect x="85" y="160" width="180" height="32" rx="3" fill="#1E406E" opacity="0.18" stroke="#0B1F3A" strokeWidth="1" />
        <text x="175" y="180" textAnchor="middle" fill="#0B1F3A" fontSize="12" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="600">
          Valence Band (VB)
        </text>
        <text x="175" y="216" textAnchor="middle" fill="#475569" fontSize="11" fontFamily="Manrope, sans-serif" fontWeight="600">
          Semiconductor A (e.g., C₃N₄ motif)
        </text>

        {/* Vertical excitation arrow */}
        <line x1="175" y1="156" x2="175" y2="108" stroke="#0D6E6E" strokeWidth="1.75" strokeDasharray="4 3" />
        <polygon points="175,103 170,112 180,112" fill="#0D6E6E" />
        <text x="184" y="136" fill="#0D6E6E" fontSize="11" fontFamily="IBM Plex Mono, monospace">
          e⁻ / h⁺
        </text>

        {/* Semiconductor B box */}
        <rect x="375" y="96" width="180" height="32" rx="3" fill="#0D6E6E" />
        <text x="465" y="116" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="600">
          Conduction Band (CB)
        </text>
        <rect x="375" y="176" width="180" height="32" rx="3" fill="#0D6E6E" opacity="0.12" stroke="#0D6E6E" strokeWidth="1" />
        <text x="465" y="196" textAnchor="middle" fill="#0A5353" fontSize="12" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="600">
          Valence Band (VB)
        </text>
        <text x="465" y="226" textAnchor="middle" fill="#475569" fontSize="11" fontFamily="Manrope, sans-serif" fontWeight="600">
          Semiconductor B (e.g., TiO₂ motif)
        </text>

        {/* Interface line */}
        <line x1="320" y1="54" x2="320" y2="215" stroke="#CBD5E1" strokeWidth="1.25" strokeDasharray="3 4" />
        <text x="320" y="45" textAnchor="middle" fill="#475569" fontSize="10" fontFamily="IBM Plex Mono, monospace">
          Interface
        </text>

        {/* Charge transfer arrows */}
        <path d="M 272 86 Q 322 86 368 108" fill="none" stroke="#0D6E6E" strokeWidth="2" />
        <polygon points="373,110 364,111 368,103" fill="#0D6E6E" />
        <text x="320" y="79" textAnchor="middle" fill="#0D6E6E" fontSize="10" fontFamily="IBM Plex Mono, monospace">
          e⁻ transfer
        </text>

        <path d="M 368 192 Q 320 192 272 178" fill="none" stroke="#8A6520" strokeWidth="1.75" />
        <polygon points="267,176 276,174 274,183" fill="#8A6520" />
        <text x="320" y="205" textAnchor="middle" fill="#8A6520" fontSize="10" fontFamily="IBM Plex Mono, monospace">
          h⁺ migration
        </text>

        {/* Electrons / holes markers */}
        <circle cx="155" cy="86" r="4" fill="#7CC4C4" />
        <circle cx="400" cy="112" r="4" fill="#E6F4F4" />
        <circle cx="240" cy="176" r="4" fill="#FFFFFF" stroke="#8A6520" strokeWidth="1.5" />
      </svg>
      <p className="mt-2 text-xs text-[#475569]">
        Conceptual schematic illustrating interfacial charge separation in a coupled semiconductor heterojunction — illustrative textbook motif, not measured band-edge values.
      </p>
    </div>
  );
}

export function TechniqueSchematic({ type }: { type: 'xrd' | 'dls' | 'ftir' | 'uvvis' | 'sem' | 'tem' | 'edx' }) {
  return (
    <div className="bg-[#F6F8FA] border border-[#DCE3EB] rounded-md p-3">
      <svg viewBox="0 0 260 96" className="w-full h-24" aria-hidden="true">
        <line x1="20" y1="80" x2="246" y2="80" stroke="#94A3B8" strokeWidth="1" />
        <line x1="20" y1="12" x2="20" y2="80" stroke="#94A3B8" strokeWidth="1" />

        {type === 'xrd' && (
          <path
            d="M20 79 L46 79 L52 24 L58 79 L84 79 L89 48 L95 79 L116 79 L121 36 L127 79 L154 79 L159 58 L165 79 L190 79 L195 62 L201 79 L246 79"
            fill="none"
            stroke="#0B1F3A"
            strokeWidth="1.75"
          />
        )}
        {type === 'uvvis' && (
          <>
            <path
              d="M24 20 C 56 22, 82 28, 108 58 C 122 73, 146 77, 244 78"
              fill="none"
              stroke="#0D6E6E"
              strokeWidth="2"
            />
            <path
              d="M24 38 C 60 40, 88 46, 114 66 C 130 76, 152 78, 244 79"
              fill="none"
              stroke="#A67C2E"
              strokeWidth="1.5"
              strokeDasharray="4 3"
            />
          </>
        )}
        {type === 'ftir' && (
          <path
            d="M22 22 L52 23 L60 56 L68 23 L102 22 L110 42 L118 22 L144 23 L152 68 L160 26 L176 23 L188 52 L198 24 L218 26 L228 60 L238 25 L246 25"
            fill="none"
            stroke="#0B1F3A"
            strokeWidth="1.75"
          />
        )}
        {type === 'dls' && (
          <>
            <path
              d="M22 79 C 60 79, 86 78, 104 42 C 118 14, 134 14, 148 42 C 166 78, 192 79, 244 79"
              fill="rgba(13,110,110,0.14)"
              stroke="#0D6E6E"
              strokeWidth="1.75"
            />
          </>
        )}
        {type === 'sem' && (
          <g fill="#CBD5E1" stroke="#0B1F3A" strokeWidth="1.2">
            <circle cx="88" cy="48" r="14" />
            <circle cx="114" cy="40" r="11" />
            <circle cx="132" cy="56" r="15" />
            <circle cx="158" cy="44" r="12" />
            <circle cx="176" cy="58" r="10" />
            <circle cx="106" cy="60" r="9" />
          </g>
        )}
        {type === 'tem' && (
          <g fill="none" stroke="#0D6E6E" strokeWidth="1.25">
            <rect x="74" y="24" width="112" height="46" rx="4" stroke="#94A3B8" strokeDasharray="2 2" />
            <circle cx="108" cy="47" r="15" fill="rgba(11,31,58,0.15)" stroke="#0B1F3A" />
            <circle cx="136" cy="44" r="13" fill="rgba(13,110,110,0.18)" stroke="#0D6E6E" />
            <line x1="98" y1="42" x2="118" y2="52" stroke="#0B1F3A" strokeWidth="0.9" />
            <line x1="100" y1="38" x2="118" y2="48" stroke="#0B1F3A" strokeWidth="0.9" />
            <line x1="98" y1="47" x2="114" y2="56" stroke="#0B1F3A" strokeWidth="0.9" />
          </g>
        )}
        {type === 'edx' && (
          <path
            d="M20 79 L48 79 L53 32 L58 79 L106 79 L111 18 L116 79 L154 79 L159 44 L164 79 L204 79 L209 56 L214 79 L246 79"
            fill="none"
            stroke="#8A6520"
            strokeWidth="1.75"
          />
        )}
      </svg>
      <p className="mt-1.5 text-[11px] font-mono text-[#64748B] text-right">
        Conceptual schematic
      </p>
    </div>
  );
}
