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
    <div className="bg-white border border-[#E2E8F0] rounded-xl p-5 sm:p-6 shadow-xs">
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4 items-stretch">
        {steps.map((step, index) => (
          <div key={step.num} className="relative flex flex-col">
            <div className="flex-1 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg p-4 flex flex-col">
              <span className="font-mono text-xs font-bold text-[#0D9488] tabular-nums">{step.num}</span>
              <h4 className="mt-2 text-sm font-semibold text-[#0F172A] leading-snug">{step.title}</h4>
              <p className="mt-1.5 text-xs text-[#475569] leading-relaxed">{step.sub}</p>
            </div>
            {index < steps.length - 1 && (
              <div
                aria-hidden="true"
                className="hidden md:flex absolute -right-3.5 top-1/2 -translate-y-1/2 z-10 w-3 h-3 items-center justify-center text-[#0D9488]"
              >
                <ArrowRight className="w-3.5 h-3.5" strokeWidth={2.2} />
              </div>
            )}
          </div>
        ))}
      </div>
      <p className="mt-4 text-xs text-[#475569]">
        {isBn
          ? 'স্নাতক থিসিসের নথিভুক্ত গবেষণা ধাপসমূহ ও বিশ্লেষণ কর্মপ্রবাহ।'
          : 'Documented undergraduate research workflow from synthesis to kinetic evaluation.'}
      </p>
    </div>
  );
}

export function HeterojunctionBandDiagram() {
  return (
    <figure className="bg-white border border-[#E2E8F0] rounded-2xl p-4 sm:p-5 shadow-sm overflow-hidden">
      <div className="rounded-xl overflow-hidden border border-slate-200 bg-white flex items-center justify-center">
        <img
          src="/assets/aistudio/image_360e88c9.png"
          alt="TiO₂/g-C₃N₄ heterojunction band alignment and interfacial charge separation mechanism under visible light illumination showing CB/VB positions, electron transfer, hole transfer, and hydrogen production."
          referrerPolicy="no-referrer"
          loading="lazy"
          className="w-full h-auto object-contain"
        />
      </div>
      <figcaption className="mt-3 text-sm text-[#1E293B] leading-relaxed">
        Interfacial charge separation across the coupled TiO₂ (E<sub>g</sub> ≈ 3.2 eV) / g-C₃N₄ (E<sub>g</sub> ≈ 2.9 eV) heterojunction under visible light illumination, promoting efficient electron–hole separation and hydrogen evolution.
      </figcaption>
    </figure>
  );
}

export function TechniqueSchematic({ type }: { type: 'xrd' | 'dls' | 'ftir' | 'uvvis' | 'sem' | 'tem' | 'edx' | 'echem' }) {
  const graphTitles: Record<typeof type, { label: string; badge: string; badgeColor: string }> = {
    xrd: {
      label: 'XRD Diffraction Profile',
      badge: '2θ vs Intensity',
      badgeColor: 'bg-[#E0F2FE] text-[#0369A1]',
    },
    uvvis: {
      label: 'UV–Vis Absorbance Spectra',
      badge: 'λ (nm) vs Abs.',
      badgeColor: 'bg-[#CCFBF1] text-[#0F766E]',
    },
    ftir: {
      label: 'FTIR Transmittance Spectrum',
      badge: 'cm⁻¹ vs %T',
      badgeColor: 'bg-[#EDE9FE] text-[#6D28D9]',
    },
    dls: {
      label: 'DLS Hydrodynamic Size Plot',
      badge: 'Size (nm) vs %',
      badgeColor: 'bg-[#DCFCE7] text-[#15803D]',
    },
    sem: {
      label: 'SEM Surface Micrograph & Size Histogram',
      badge: 'Morphology',
      badgeColor: 'bg-[#FEF3C7] text-[#B45309]',
    },
    tem: {
      label: 'TEM Lattice Fringes & Profile',
      badge: 'Internal Structure',
      badgeColor: 'bg-[#CFFAFE] text-[#0E7490]',
    },
    edx: {
      label: 'EDX Elemental Energy Spectrum',
      badge: 'keV vs Counts',
      badgeColor: 'bg-[#FFE4E6] text-[#BE123C]',
    },
    echem: {
      label: 'Cyclic Voltammetry (CV) & EIS Nyquist Plot',
      badge: 'Electrochemistry',
      badgeColor: 'bg-[#DBEAFE] text-[#1E3A8A]',
    },
  };

  const meta = graphTitles[type];

  return (
    <div className="bg-white border border-[#E2E8F0] rounded-xl p-4 shadow-xs flex flex-col justify-between h-full">
      <div className="flex items-center justify-between gap-2 mb-2.5">
        <p className="text-xs font-bold text-[#0F172A]">{meta.label}</p>
        <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold whitespace-nowrap ${meta.badgeColor}`}>
          {meta.badge}
        </span>
      </div>

      <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg p-2.5 flex-1 flex items-center">
        <svg viewBox="0 0 380 210" className="w-full h-auto" role="img" aria-label={meta.label}>
          <defs>
            <linearGradient id="xrdGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0284C7" stopOpacity="0.48" />
              <stop offset="100%" stopColor="#0284C7" stopOpacity="0.03" />
            </linearGradient>
            <linearGradient id="uvGrad1" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0D9488" stopOpacity="0.38" />
              <stop offset="100%" stopColor="#0D9488" stopOpacity="0.02" />
            </linearGradient>
            <linearGradient id="uvGrad2" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.32" />
              <stop offset="100%" stopColor="#F59E0B" stopOpacity="0.02" />
            </linearGradient>
            <linearGradient id="ftirGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#7C3AED" stopOpacity="0.05" />
              <stop offset="100%" stopColor="#7C3AED" stopOpacity="0.35" />
            </linearGradient>
            <linearGradient id="dlsGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#10B981" stopOpacity="0.52" />
              <stop offset="100%" stopColor="#0284C7" stopOpacity="0.06" />
            </linearGradient>
            <linearGradient id="edxGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1E3A8A" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#1E3A8A" stopOpacity="0.02" />
            </linearGradient>
          </defs>

          {/* Scientific Plot Frame */}
          {type !== 'sem' && type !== 'tem' && type !== 'echem' && (
            <g>
              <rect x="44" y="14" width="320" height="156" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1" />
              {/* Subtle horizontal grid */}
              {[45, 76, 107, 138].map((gy) => (
                <line key={gy} x1="44" y1={gy} x2="364" y2={gy} stroke="#E2E8F0" strokeWidth="0.75" strokeDasharray="3 3" />
              ))}
              {/* Subtle vertical grid */}
              {[108, 172, 236, 300].map((gx) => (
                <line key={gx} x1={gx} y1="14" x2={gx} y2="170" stroke="#E2E8F0" strokeWidth="0.75" strokeDasharray="3 3" />
              ))}
              {/* Primary axes */}
              <line x1="44" y1="170" x2="364" y2="170" stroke="#0F172A" strokeWidth="1.25" />
              <line x1="44" y1="14" x2="44" y2="170" stroke="#0F172A" strokeWidth="1.25" />
            </g>
          )}

          {/* XRD COLORFUL GRAPH */}
          {type === 'xrd' && (
            <g fontFamily="IBM Plex Mono, monospace">
              <path
                d="M44 166 L76 165 L84 164 L92 38 L100 164 L132 165 L140 112 L148 164 L180 165 L188 68 L196 164 L228 165 L236 122 L244 164 L268 165 L276 96 L284 164 L318 165 L326 130 L334 165 L364 166 L364 170 L44 170 Z"
                fill="url(#xrdGrad)"
              />
              <path
                d="M44 166 L76 165 L84 164 L92 38 L100 164 L132 165 L140 112 L148 164 L180 165 L188 68 L196 164 L228 165 L236 122 L244 164 L268 165 L276 96 L284 164 L318 165 L326 130 L334 165 L364 166"
                fill="none"
                stroke="#0284C7"
                strokeWidth="2.1"
                strokeLinejoin="round"
              />
              {/* Colored peak indicators */}
              <circle cx="92" cy="38" r="3.5" fill="#E11D48" />
              <text x="92" y="30" textAnchor="middle" fontSize="9.5" fill="#BE123C" fontWeight="700">(101)</text>
              <circle cx="140" cy="112" r="3" fill="#D97706" />
              <text x="140" y="104" textAnchor="middle" fontSize="9" fill="#B45309" fontWeight="700">(004)</text>
              <circle cx="188" cy="68" r="3.5" fill="#0D9488" />
              <text x="188" y="60" textAnchor="middle" fontSize="9.5" fill="#0F766E" fontWeight="700">(200)</text>
              <circle cx="236" cy="122" r="3" fill="#7C3AED" />
              <text x="236" y="114" textAnchor="middle" fontSize="9" fill="#6D28D9" fontWeight="700">(105)</text>
              <circle cx="276" cy="96" r="3.5" fill="#1E3A8A" />
              <text x="276" y="88" textAnchor="middle" fontSize="9" fill="#1E3A8A" fontWeight="700">(211)</text>
              <circle cx="326" cy="130" r="3" fill="#059669" />
              <text x="326" y="122" textAnchor="middle" fontSize="9" fill="#047857" fontWeight="700">(204)</text>
              {/* Axis labels */}
              {[
                { x: 44, t: '10°' },
                { x: 108, t: '25°' },
                { x: 172, t: '40°' },
                { x: 236, t: '55°' },
                { x: 300, t: '70°' },
                { x: 364, t: '85°' },
              ].map((tk) => (
                <text key={tk.t} x={tk.x} y="184" textAnchor="middle" fontSize="9" fill="#475569">{tk.t}</text>
              ))}
              <text x="204" y="200" textAnchor="middle" fontSize="10" fill="#0F172A" fontWeight="700">2θ (degrees)</text>
              <text x="16" y="92" textAnchor="middle" fontSize="10" fill="#0F172A" fontWeight="700" transform="rotate(-90 16 92)">Intensity (a.u.)</text>
            </g>
          )}

          {/* UV-VIS COLORFUL GRAPH */}
          {type === 'uvvis' && (
            <g fontFamily="IBM Plex Mono, monospace">
              <path
                d="M44 36 C 92 38, 128 46, 166 106 C 194 148, 224 158, 364 162 L364 170 L44 170 Z"
                fill="url(#uvGrad1)"
              />
              <path
                d="M44 64 C 98 68, 148 76, 198 118 C 232 146, 268 156, 364 161 L364 170 L44 170 Z"
                fill="url(#uvGrad2)"
              />
              <path
                d="M44 36 C 92 38, 128 46, 166 106 C 194 148, 224 158, 364 162"
                fill="none"
                stroke="#0D9488"
                strokeWidth="2.4"
              />
              <path
                d="M44 64 C 98 68, 148 76, 198 118 C 232 146, 268 156, 364 161"
                fill="none"
                stroke="#F59E0B"
                strokeWidth="2.2"
                strokeDasharray="6 3"
              />
              <path
                d="M44 92 C 110 96, 168 108, 226 138 C 266 154, 304 160, 364 163"
                fill="none"
                stroke="#4F46E5"
                strokeWidth="1.9"
              />
              {/* Visible region tint bar */}
              <rect x="200" y="16" width="162" height="5" rx="2" fill="url(#spectrumBar)" opacity="0.85" />
              <defs>
                <linearGradient id="spectrumBar" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#7C3AED" />
                  <stop offset="25%" stopColor="#0284C7" />
                  <stop offset="50%" stopColor="#10B981" />
                  <stop offset="75%" stopColor="#F59E0B" />
                  <stop offset="100%" stopColor="#E11D48" />
                </linearGradient>
              </defs>
              {/* Legend */}
              <rect x="234" y="29" width="122" height="50" rx="4" fill="#FFFFFF" stroke="#E2E8F0" />
              <line x1="242" y1="42" x2="258" y2="42" stroke="#0D9488" strokeWidth="2.2" />
              <text x="263" y="45" fontSize="8.5" fill="#0F172A">Pristine Oxide</text>
              <line x1="242" y1="56" x2="258" y2="56" stroke="#F59E0B" strokeWidth="2.2" strokeDasharray="4 2" />
              <text x="263" y="59" fontSize="8.5" fill="#0F172A">Heterojunction</text>
              <line x1="242" y1="70" x2="258" y2="70" stroke="#4F46E5" strokeWidth="2" />
              <text x="263" y="73" fontSize="8.5" fill="#0F172A">Degraded (t min)</text>
              {/* Axis labels */}
              {[
                { x: 44, t: '200' },
                { x: 108, t: '320' },
                { x: 172, t: '440' },
                { x: 236, t: '560' },
                { x: 300, t: '680' },
                { x: 364, t: '800' },
              ].map((tk) => (
                <text key={tk.t} x={tk.x} y="184" textAnchor="middle" fontSize="9" fill="#475569">{tk.t}</text>
              ))}
              <text x="204" y="200" textAnchor="middle" fontSize="10" fill="#0F172A" fontWeight="700">Wavelength (nm)</text>
              <text x="16" y="92" textAnchor="middle" fontSize="10" fill="#0F172A" fontWeight="700" transform="rotate(-90 16 92)">Absorbance (a.u.)</text>
            </g>
          )}

          {/* FTIR COLORFUL GRAPH */}
          {type === 'ftir' && (
            <g fontFamily="IBM Plex Mono, monospace">
              <path
                d="M44 38 L78 40 L90 108 L104 42 L144 39 L154 88 L166 42 L198 40 L212 146 L226 48 L244 42 L262 118 L274 48 L296 46 L310 138 L322 50 L338 112 L348 48 L364 44 L364 14 L44 14 Z"
                fill="url(#ftirGrad)"
              />
              <path
                d="M44 38 L78 40 L90 108 L104 42 L144 39 L154 88 L166 42 L198 40 L212 146 L226 48 L244 42 L262 118 L274 48 L296 46 L310 138 L322 50 L338 112 L348 48 L364 44"
                fill="none"
                stroke="#7C3AED"
                strokeWidth="2.2"
                strokeLinejoin="round"
              />
              {/* Band markers */}
              <circle cx="90" cy="108" r="3.5" fill="#0D9488" />
              <text x="90" y="124" textAnchor="middle" fontSize="9" fill="#0F766E" fontWeight="700">O–H</text>
              <circle cx="154" cy="88" r="3" fill="#0284C7" />
              <text x="154" y="104" textAnchor="middle" fontSize="8.5" fill="#0369A1" fontWeight="700">C–H</text>
              <circle cx="212" cy="146" r="3.5" fill="#E11D48" />
              <text x="212" y="160" textAnchor="middle" fontSize="9" fill="#BE123C" fontWeight="700">C=O</text>
              <circle cx="262" cy="118" r="3" fill="#D97706" />
              <text x="262" y="133" textAnchor="middle" fontSize="8.5" fill="#B45309" fontWeight="700">C–N</text>
              <circle cx="310" cy="138" r="3.5" fill="#0284C7" />
              <text x="310" y="153" textAnchor="middle" fontSize="9" fill="#0369A1" fontWeight="700">M–O</text>
              {/* Axis labels */}
              {[
                { x: 44, t: '4000' },
                { x: 108, t: '3200' },
                { x: 172, t: '2400' },
                { x: 236, t: '1600' },
                { x: 300, t: '1000' },
                { x: 364, t: '400' },
              ].map((tk) => (
                <text key={tk.t} x={tk.x} y="184" textAnchor="middle" fontSize="9" fill="#475569">{tk.t}</text>
              ))}
              <text x="204" y="200" textAnchor="middle" fontSize="10" fill="#0F172A" fontWeight="700">Wavenumber (cm⁻¹)</text>
              <text x="16" y="92" textAnchor="middle" fontSize="10" fill="#0F172A" fontWeight="700" transform="rotate(-90 16 92)">Transmittance (%T)</text>
            </g>
          )}

          {/* DLS COLORFUL GRAPH */}
          {type === 'dls' && (
            <g fontFamily="IBM Plex Mono, monospace">
              <path
                d="M44 169 C 92 169, 128 166, 152 104 C 174 36, 198 30, 222 96 C 246 158, 280 168, 364 169 L364 170 L44 170 Z"
                fill="url(#dlsGrad)"
              />
              <path
                d="M44 169 C 92 169, 128 166, 152 104 C 174 36, 198 30, 222 96 C 246 158, 280 168, 364 169"
                fill="none"
                stroke="#059669"
                strokeWidth="2.5"
              />
              {/* Secondary faint volume curve */}
              <path
                d="M44 169 C 80 169, 114 164, 136 122 C 154 88, 174 86, 194 126 C 216 164, 252 169, 364 169"
                fill="none"
                stroke="#0284C7"
                strokeWidth="2"
                strokeDasharray="5 3"
              />
              {/* Peak line */}
              <line x1="186" y1="30" x2="186" y2="170" stroke="#E11D48" strokeWidth="1.2" strokeDasharray="3 3" />
              <circle cx="186" cy="40" r="4" fill="#E11D48" />
              <rect x="200" y="24" width="102" height="28" rx="4" fill="#FFFFFF" stroke="#CBD5E1" />
              <text x="208" y="37" fontSize="9" fill="#0F172A" fontWeight="700">Size Distribution</text>
              <text x="208" y="48" fontSize="8" fill="#0F766E">Intensity &amp; PDI</text>
              {[
                { x: 44, t: '1' },
                { x: 108, t: '10' },
                { x: 172, t: '50' },
                { x: 236, t: '100' },
                { x: 300, t: '500' },
                { x: 364, t: '1000' },
              ].map((tk) => (
                <text key={tk.t} x={tk.x} y="184" textAnchor="middle" fontSize="9" fill="#475569">{tk.t}</text>
              ))}
              <text x="204" y="200" textAnchor="middle" fontSize="10" fill="#0F172A" fontWeight="700">Hydrodynamic Diameter (nm)</text>
              <text x="16" y="92" textAnchor="middle" fontSize="10" fill="#0F172A" fontWeight="700" transform="rotate(-90 16 92)">Intensity (%)</text>
            </g>
          )}

          {/* SEM COLORFUL VISUAL + HISTOGRAM */}
          {type === 'sem' && (
            <g fontFamily="IBM Plex Mono, monospace">
              {/* Left pseudo-colored micrograph */}
              <rect x="12" y="14" width="166" height="162" rx="8" fill="#0F172A" />
              <circle cx="52" cy="58" r="22" fill="#0D9488" opacity="0.88" stroke="#5EEAD4" strokeWidth="1.5" />
              <circle cx="88" cy="48" r="17" fill="#0284C7" opacity="0.9" stroke="#BAE6FD" strokeWidth="1.5" />
              <circle cx="122" cy="70" r="24" fill="#1E40AF" opacity="0.9" stroke="#93C5FD" strokeWidth="1.5" />
              <circle cx="64" cy="108" r="26" fill="#0369A1" opacity="0.88" stroke="#7DD3FC" strokeWidth="1.5" />
              <circle cx="110" cy="122" r="20" fill="#0F766E" opacity="0.92" stroke="#99F6E4" strokeWidth="1.5" />
              <circle cx="148" cy="116" r="15" fill="#F59E0B" opacity="0.85" stroke="#FDE68A" strokeWidth="1.3" />
              <circle cx="42" cy="142" r="14" fill="#6366F1" opacity="0.88" stroke="#C7D2FE" strokeWidth="1.3" />
              {/* Scale bar */}
              <line x1="112" y1="160" x2="162" y2="160" stroke="#FFFFFF" strokeWidth="2.5" />
              <text x="137" y="154" textAnchor="middle" fontSize="9" fill="#FFFFFF" fontWeight="700">200 nm</text>

              {/* Right particle size histogram */}
              <rect x="196" y="18" width="172" height="154" rx="6" fill="#FFFFFF" stroke="#CBD5E1" />
              <text x="282" y="34" textAnchor="middle" fontSize="9" fill="#0F172A" fontWeight="700">Particle Size Histogram</text>
              {[
                { x: 212, h: 28, c: '#6366F1' },
                { x: 234, h: 58, c: '#0284C7' },
                { x: 256, h: 98, c: '#0D9488' },
                { x: 278, h: 86, c: '#10B981' },
                { x: 300, h: 52, c: '#F59E0B' },
                { x: 322, h: 26, c: '#E11D48' },
              ].map((b) => (
                <rect key={b.x} x={b.x} y={148 - b.h} width="18" height={b.h} rx="2" fill={b.c} opacity="0.9" />
              ))}
              <line x1="206" y1="148" x2="354" y2="148" stroke="#0F172A" strokeWidth="1.2" />
              <path
                d="M220 120 Q 264 36 332 124"
                fill="none"
                stroke="#0F172A"
                strokeWidth="1.6"
                strokeDasharray="4 2"
              />
              <text x="282" y="164" textAnchor="middle" fontSize="8.5" fill="#475569">Diameter Range (nm)</text>
              <text x="190" y="196" textAnchor="middle" fontSize="9.5" fill="#334155" fontWeight="600">Surface Morphology &amp; Statistical Size Profile</text>
            </g>
          )}

          {/* TEM COLORFUL VISUAL + LATTICE PROFILE */}
          {type === 'tem' && (
            <g fontFamily="IBM Plex Mono, monospace">
              <rect x="12" y="14" width="172" height="162" rx="8" fill="#0B1120" />
              {/* Internal crystal fringe rings */}
              <circle cx="96" cy="90" r="46" fill="#0E7490" opacity="0.28" stroke="#22D3EE" strokeWidth="1.8" />
              <circle cx="116" cy="76" r="32" fill="#1E3A8A" opacity="0.32" stroke="#60A5FA" strokeWidth="1.5" />
              {/* Lattice planes */}
              {[0, 8, 16, 24, 32, 40].map((off) => (
                <line
                  key={off}
                  x1={64 + off * 0.8}
                  y1={62 + off * 0.5}
                  x2={118 + off * 0.5}
                  y2={112 + off * 0.3}
                  stroke="#5EEAD4"
                  strokeWidth="1.35"
                  opacity="0.88"
                />
              ))}
              <line x1="122" y1="160" x2="168" y2="160" stroke="#FFFFFF" strokeWidth="2.5" />
              <text x="145" y="154" textAnchor="middle" fontSize="9" fill="#FFFFFF" fontWeight="700">20 nm</text>

              {/* Right d-spacing intensity profile */}
              <rect x="200" y="18" width="168" height="154" rx="6" fill="#FFFFFF" stroke="#CBD5E1" />
              <text x="284" y="34" textAnchor="middle" fontSize="9" fill="#0F172A" fontWeight="700">Lattice Fringe Profile</text>
              <path
                d="M214 106 Q224 48 234 106 T254 106 T274 106 T294 106 T314 106 T334 106 T354 106"
                fill="none"
                stroke="#0891B2"
                strokeWidth="2.3"
              />
              <line x1="254" y1="68" x2="294" y2="68" stroke="#E11D48" strokeWidth="1.5" />
              <circle cx="254" cy="68" r="2.5" fill="#E11D48" />
              <circle cx="294" cy="68" r="2.5" fill="#E11D48" />
              <text x="274" y="61" textAnchor="middle" fontSize="9" fill="#BE123C" fontWeight="700">d-spacing</text>
              <line x1="210" y1="146" x2="358" y2="146" stroke="#0F172A" strokeWidth="1.2" />
              <text x="284" y="162" textAnchor="middle" fontSize="8.5" fill="#475569">Distance (nm)</text>
              <text x="190" y="196" textAnchor="middle" fontSize="9.5" fill="#334155" fontWeight="600">High-Resolution Core &amp; Crystal Plane Spacing</text>
            </g>
          )}

          {/* EDX COLORFUL MULTI-ELEMENT SPECTRUM */}
          {type === 'edx' && (
            <g fontFamily="IBM Plex Mono, monospace">
              <path
                d="M44 166 L66 165 L74 106 L82 165 L112 165 L120 42 L128 165 L182 165 L190 120 L198 165 L220 165 L228 28 L236 165 L252 165 L260 96 L268 165 L312 165 L320 66 L328 165 L364 166 L364 170 L44 170 Z"
                fill="url(#edxGrad)"
              />
              {/* Baseline */}
              <path d="M44 166 L364 166" fill="none" stroke="#64748B" strokeWidth="1.2" />
              {/* Individually color-coded elemental peaks */}
              <path d="M66 166 L74 106 L82 166" fill="#A78BFA" opacity="0.88" stroke="#6D28D9" strokeWidth="1.4" />
              <text x="74" y="99" textAnchor="middle" fontSize="9" fill="#5B21B6" fontWeight="700">C Kα</text>

              <path d="M112 166 L120 42 L128 166" fill="#2DD4BF" opacity="0.92" stroke="#0F766E" strokeWidth="1.4" />
              <text x="120" y="34" textAnchor="middle" fontSize="9.5" fill="#0F766E" fontWeight="700">O Kα</text>

              <path d="M182 166 L190 120 L198 166" fill="#FBBF24" opacity="0.9" stroke="#B45309" strokeWidth="1.4" />
              <text x="190" y="113" textAnchor="middle" fontSize="9" fill="#B45309" fontWeight="700">Cu Lα</text>

              <path d="M220 166 L228 28 L236 166" fill="#38BDF8" opacity="0.92" stroke="#0369A1" strokeWidth="1.4" />
              <text x="228" y="21" textAnchor="middle" fontSize="9.5" fill="#0369A1" fontWeight="700">Ti Kα</text>

              <path d="M252 166 L260 96 L268 166" fill="#60A5FA" opacity="0.88" stroke="#1E3A8A" strokeWidth="1.4" />
              <text x="260" y="89" textAnchor="middle" fontSize="8.5" fill="#1E3A8A" fontWeight="700">Ti Kβ</text>

              <path d="M312 166 L320 66 L328 166" fill="#FB7185" opacity="0.9" stroke="#BE123C" strokeWidth="1.4" />
              <text x="320" y="59" textAnchor="middle" fontSize="9.5" fill="#BE123C" fontWeight="700">Cu Kα</text>

              {[
                { x: 44, t: '0' },
                { x: 108, t: '2' },
                { x: 172, t: '4' },
                { x: 236, t: '6' },
                { x: 300, t: '8' },
                { x: 364, t: '10' },
              ].map((tk) => (
                <text key={tk.t} x={tk.x} y="184" textAnchor="middle" fontSize="9" fill="#475569">{tk.t}</text>
              ))}
              <text x="204" y="200" textAnchor="middle" fontSize="10" fill="#0F172A" fontWeight="700">X-Ray Energy (keV)</text>
              <text x="16" y="92" textAnchor="middle" fontSize="10" fill="#0F172A" fontWeight="700" transform="rotate(-90 16 92)">Counts (a.u.)</text>
            </g>
          )}

          {/* ELECTROCHEMISTRY DUAL CV + EIS NYQUIST PLOT */}
          {type === 'echem' && (
            <g fontFamily="IBM Plex Mono, monospace">
              {/* Left Panel: Cyclic Voltammetry (CV) */}
              <rect x="16" y="18" width="166" height="150" rx="6" fill="#FFFFFF" stroke="#CBD5E1" />
              <line x1="28" y1="93" x2="170" y2="93" stroke="#94A3B8" strokeWidth="0.9" strokeDasharray="3 3" />
              <line x1="99" y1="34" x2="99" y2="156" stroke="#94A3B8" strokeWidth="0.9" strokeDasharray="3 3" />
              <text x="99" y="32" textAnchor="middle" fontSize="9" fill="#0F172A" fontWeight="700">CV Curve (I vs E)</text>
              {/* Outer redox loop */}
              <path
                d="M36 122 C 62 110, 74 44, 102 48 C 128 52, 142 66, 162 66 C 142 86, 124 142, 96 138 C 70 134, 54 128, 36 122 Z"
                fill="rgba(2,132,199,0.12)"
                stroke="#0284C7"
                strokeWidth="2.1"
              />
              {/* Inner baseline loop */}
              <path
                d="M46 112 C 68 104, 80 68, 100 70 C 120 72, 134 80, 152 80 C 134 94, 118 122, 96 118 C 76 114, 62 116, 46 112 Z"
                fill="none"
                stroke="#0D9488"
                strokeWidth="1.6"
                strokeDasharray="4 2"
              />
              <text x="99" y="162" textAnchor="middle" fontSize="8" fill="#475569">Potential (V vs Ag/AgCl)</text>

              {/* Right Panel: EIS Nyquist Plot */}
              <rect x="198" y="18" width="166" height="150" rx="6" fill="#FFFFFF" stroke="#CBD5E1" />
              <line x1="214" y1="146" x2="352" y2="146" stroke="#0F172A" strokeWidth="1.15" />
              <line x1="214" y1="34" x2="214" y2="146" stroke="#0F172A" strokeWidth="1.15" />
              <text x="281" y="32" textAnchor="middle" fontSize="9" fill="#0F172A" fontWeight="700">EIS Nyquist Plot</text>
              {/* Semicircle + Warburg tail (Pristine) */}
              <path
                d="M224 146 A 38 38 0 0 1 300 146 L 336 110"
                fill="none"
                stroke="#F59E0B"
                strokeWidth="2.2"
                strokeDasharray="5 3"
              />
              {/* Smaller semicircle + steep tail (Nanocomposite - lower Rct) */}
              <path
                d="M224 146 A 20 20 0 0 1 264 146 L 318 74"
                fill="none"
                stroke="#0D9488"
                strokeWidth="2.4"
              />
              <circle cx="264" cy="146" r="3" fill="#0D9488" />
              <circle cx="300" cy="146" r="3" fill="#D97706" />
              <text x="281" y="162" textAnchor="middle" fontSize="8" fill="#475569">Z′ Real Impedance (Ω)</text>
              <text x="208" y="92" textAnchor="middle" fontSize="7.5" fill="#475569" transform="rotate(-90 208 92)">−Z″ (Ω)</text>

              <text x="190" y="196" textAnchor="middle" fontSize="9.5" fill="#334155" fontWeight="600">Redox Kinetics (CV) &amp; Charge-Transfer Resistance (EIS)</text>
            </g>
          )}
        </svg>
      </div>
    </div>
  );
}
