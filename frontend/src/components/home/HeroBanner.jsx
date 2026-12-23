import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';

export default function HeroBanner({ onOpenQuestionnaire }) {
  return (
    <section className="bg-gradient-to-br from-[#0F172A] via-[#172554] to-[#1E40AF] text-white relative overflow-hidden min-h-[calc(100dvh-68px)] lg:min-h-[calc(100dvh-78px)] flex items-center py-12 sm:py-16 lg:py-20 border-b-4 border-sapphire">
      {/* Softly Fluttering Indian Tricolour Odhani / Silk Ribbon Breeze */}
      <div
        className="absolute inset-0 overflow-hidden pointer-events-none select-none z-0"
        style={{
          maskImage: 'linear-gradient(90deg, rgba(0,0,0,0.06) 0%, rgba(0,0,0,0.16) 36%, rgba(0,0,0,0.85) 56%, rgba(0,0,0,1) 78%, rgba(0,0,0,0.95) 100%)',
          WebkitMaskImage: 'linear-gradient(90deg, rgba(0,0,0,0.06) 0%, rgba(0,0,0,0.16) 36%, rgba(0,0,0,0.85) 56%, rgba(0,0,0,1) 78%, rgba(0,0,0,0.95) 100%)'
        }}
        aria-hidden="true"
      >
        <svg
          className="w-full h-full scale-[1.06]"
          viewBox="0 0 1440 540"
          preserveAspectRatio="none"
        >
          <defs>
            {/* Saffron Sheer Silk Gradient */}
            <linearGradient id="odhaniSaffronGrad" x1="0%" y1="60%" x2="100%" y2="20%">
              <stop offset="0%" stopColor="#FF9933" stopOpacity="0.16" />
              <stop offset="50%" stopColor="#FF9933" stopOpacity="0.34" />
              <stop offset="100%" stopColor="#FF9933" stopOpacity="0.26" />
            </linearGradient>

            {/* White Sheer Silk Gradient */}
            <linearGradient id="odhaniWhiteGrad" x1="0%" y1="65%" x2="100%" y2="25%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.12" />
              <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.26" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.18" />
            </linearGradient>

            {/* India Green Sheer Silk Gradient */}
            <linearGradient id="odhaniGreenGrad" x1="0%" y1="70%" x2="100%" y2="30%">
              <stop offset="0%" stopColor="#22C55E" stopOpacity="0.16" />
              <stop offset="50%" stopColor="#138808" stopOpacity="0.34" />
              <stop offset="100%" stopColor="#22C55E" stopOpacity="0.26" />
            </linearGradient>
          </defs>

          {/* Saffron Floating Silk Fold */}
          <g className="animate-odhani-saffron">
            <path
              fill="url(#odhaniSaffronGrad)"
              d="M-60,340 C240,220 470,410 780,245 C1040,105 1230,190 1500,85 L1500,155 C1240,260 1045,175 785,315 C475,475 245,285 -60,400 Z"
            />
            <path
              fill="none"
              stroke="#FF9933"
              strokeOpacity="0.50"
              strokeWidth="1.75"
              d="M-60,340 C240,220 470,410 780,245 C1040,105 1230,190 1500,85"
            />
          </g>

          {/* Crisp White Silk Fold */}
          <g className="animate-odhani-white">
            <path
              fill="url(#odhaniWhiteGrad)"
              d="M-60,392 C250,275 495,465 805,300 C1065,162 1255,245 1500,145 L1500,215 C1260,315 1065,232 805,370 C495,530 250,340 -60,452 Z"
            />
            <path
              fill="none"
              stroke="#FFFFFF"
              strokeOpacity="0.40"
              strokeWidth="1.25"
              d="M-60,392 C250,275 495,465 805,300 C1065,162 1255,245 1500,145"
            />
          </g>

          {/* India Green Silk Fold */}
          <g className="animate-odhani-green">
            <path
              fill="url(#odhaniGreenGrad)"
              d="M-60,445 C265,330 520,515 830,355 C1090,220 1275,300 1500,205 L1500,275 C1280,370 1090,290 830,425 C520,580 265,395 -60,505 Z"
            />
            <path
              fill="none"
              stroke="#22C55E"
              strokeOpacity="0.45"
              strokeWidth="1.75"
              d="M-60,505 C265,395 520,580 830,425 C1090,290 1280,370 1500,275"
            />
          </g>
        </svg>
      </div>

      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-center">
          
          {/* Left Text & Action Column with Generous Negative Space */}
          <div className="md:col-span-7 lg:col-span-6 space-y-5 sm:space-y-7 text-center md:text-left">
            <div className="inline-flex items-center px-3 sm:px-3.5 py-1.5 rounded-full bg-teal/25 border border-teal-light/40 text-teal-soft text-[11px] sm:text-xs font-semibold backdrop-blur-xs">
              <span>National Welfare Eligibility &amp; Citations System</span>
            </div>

            <h1 className="font-heading text-[28px] sm:text-4xl md:text-[34px] lg:text-[42px] xl:text-[46px] font-bold tracking-[-0.02em] text-white leading-[1.18]">
              Welcome to the <br />
              <span className="text-blue-200">Citizen Services Portal</span>
            </h1>

            <div className="pt-1 flex justify-center md:justify-start">
              <button
                onClick={onOpenQuestionnaire}
                className="w-full sm:w-auto bg-sapphire-light hover:bg-sapphire text-white font-semibold border border-white/25 text-sm sm:text-base px-6 sm:px-8 py-3.5 sm:py-4 rounded-xl shadow-sm transition inline-flex items-center justify-center cursor-pointer"
              >
                <span>Access Your Services Instantly</span>
              </button>
            </div>

            <div className="pt-1 sm:pt-2 space-y-3">
              <p className="font-heading text-sm sm:text-base lg:text-lg font-bold text-white tracking-wide">
                Secure &bull; Transparent &bull; Efficient Governance
              </p>
              <p className="text-xs sm:text-sm text-slate-200 max-w-[56ch] mx-auto md:mx-0 leading-relaxed">
                Empowering Indian citizens with deterministic scheme eligibility verification, official gov.in source citations, and verified step-by-step application guidance.
              </p>
            </div>
          </div>

          {/* Right Citizen Showcase Column with Floating Tricolour Arc Orbit & Aura (No Box Behind) */}
          <div className="md:col-span-5 lg:col-span-6">
            <div className="relative space-y-6">
              <div className="flex justify-center py-4 sm:py-6">
                <div className="relative w-52 sm:w-64 md:w-56 lg:w-80 xl:w-96 max-w-full aspect-square animate-hero-float">
                  {/* Soft Civic Aura Pulse Ring */}
                  <div
                    className="absolute -inset-3.5 sm:-inset-4 lg:-inset-5 rounded-full border border-teal-light/45 animate-civic-pulse pointer-events-none"
                    aria-hidden="true"
                  />

                  {/* Smooth Dual Tricolour Sweeping Orbital Arcs */}
                  <svg
                    viewBox="0 0 240 240"
                    className="absolute -inset-5 sm:-inset-6 lg:-inset-8 w-[calc(100%+2.5rem)] sm:w-[calc(100%+3rem)] lg:w-[calc(100%+4rem)] h-[calc(100%+2.5rem)] sm:h-[calc(100%+3rem)] lg:h-[calc(100%+4rem)] pointer-events-none animate-tricolour-orbit"
                    aria-hidden="true"
                  >
                    {/* Subtle Circular Track */}
                    <circle cx="120" cy="120" r="112" fill="none" stroke="#93C5FD" strokeOpacity="0.35" strokeWidth="1" strokeDasharray="4 6" />
                    {/* Saffron Orbital Sweep */}
                    <circle
                      cx="120"
                      cy="120"
                      r="112"
                      fill="none"
                      stroke="#FF9933"
                      strokeWidth="3.2"
                      strokeLinecap="round"
                      strokeDasharray="175 530"
                    />
                    {/* India Green Counter-Orbital Sweep */}
                    <circle
                      cx="120"
                      cy="120"
                      r="112"
                      fill="none"
                      stroke="#22C55E"
                      strokeWidth="3.2"
                      strokeLinecap="round"
                      strokeDasharray="175 530"
                      strokeDashoffset="-352"
                    />
                    {/* Accent Dots at Arc Heads */}
                    <circle cx="232" cy="120" r="4" fill="#FF9933" />
                    <circle cx="8" cy="120" r="4" fill="#22C55E" />
                  </svg>

                  {/* Circular Public Citizens Portrait Floating Directly on Hero */}
                  <div className="relative w-full h-full rounded-full overflow-hidden border-[3px] border-white/85 shadow-sm bg-navy z-10">
                    <img
                      src="/assets/public-citizens-hero.jpg"
                      alt="A diverse group of everyday Indian citizens smiling together in a sunlit public courtyard"
                      className="w-full h-full object-cover object-center"
                    />
                  </div>
                </div>
              </div>

              {/* Citizen Showcase Montage Container */}
              <div className="md:hidden bg-white border border-govborder rounded-xl p-4 sm:p-6 shadow-sm">
                
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
                  
                  {/* Figure 1: Indian Farmer */}
                  <Link
                    to="/schemes?cat=agriculture"
                    aria-label="View farmer welfare schemes"
                    className="group relative rounded-xl overflow-hidden bg-alabaster border border-govborder hover:border-sapphire transition flex flex-col items-center p-3.5 text-center"
                  >
                    <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full overflow-hidden border-2 border-sapphire/50 mb-3 bg-alabaster-dark flex-shrink-0">
                      <img 
                        src="/assets/farmer.webp"
                        alt="Indian Farmer Beneficiary"
                        className="w-full h-full object-cover object-top group-hover:scale-105 transition duration-300"
                        loading="lazy"
                      />
                    </div>
                    <span className="text-xs font-bold text-charcoal tracking-wide">Farmer Welfare</span>
                    <span className="text-[10px] text-teal mt-0.5 font-medium">PM Kisan & Subsidies</span>
                  </Link>

                  {/* Figure 2: Girl Student */}
                  <Link
                    to="/schemes?cat=education"
                    aria-label="View student and youth DBT scholarship schemes"
                    className="group relative rounded-xl overflow-hidden bg-alabaster border border-govborder hover:border-sapphire transition flex flex-col items-center p-3.5 text-center"
                  >
                    <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full overflow-hidden border-2 border-sapphire/50 mb-3 bg-alabaster-dark flex-shrink-0">
                      <img 
                        src="/assets/students and youth.webp"
                        alt="Student Beneficiary"
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                        loading="lazy"
                      />
                    </div>
                    <span className="text-xs font-bold text-charcoal tracking-wide">Students & Youth</span>
                    <span className="text-[10px] text-teal mt-0.5 font-medium">DBT Scholarships</span>
                  </Link>

                  {/* Figure 3: Professional Indian Woman */}
                  <Link
                    to="/schemes?cat=women"
                    aria-label="View women MSME and SHG support schemes"
                    className="group relative rounded-xl overflow-hidden bg-alabaster border border-govborder hover:border-sapphire transition flex flex-col items-center p-3.5 text-center"
                  >
                    <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full overflow-hidden border-2 border-sapphire/50 mb-3 bg-alabaster-dark flex-shrink-0">
                      <img 
                        src="/assets/women msme.webp"
                        alt="Women Entrepreneur"
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                        loading="lazy"
                      />
                    </div>
                    <span className="text-xs font-bold text-charcoal tracking-wide">Women MSME</span>
                    <span className="text-[10px] text-teal mt-0.5 font-medium">Mudra & SHG Support</span>
                  </Link>

                  {/* Figure 4: Senior Citizen */}
                  <Link
                    to="/schemes?cat=senior"
                    aria-label="View senior citizen pension and healthcare schemes"
                    className="group relative rounded-xl overflow-hidden bg-alabaster border border-govborder hover:border-sapphire transition flex flex-col items-center p-3.5 text-center"
                  >
                    <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full overflow-hidden border-2 border-sapphire/50 mb-3 bg-alabaster-dark flex-shrink-0">
                      <img 
                        src="/assets/senior citizens.webp"
                        alt="Senior Citizen Beneficiary"
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                        loading="lazy"
                      />
                    </div>
                    <span className="text-xs font-bold text-charcoal tracking-wide">Senior Citizens</span>
                    <span className="text-[10px] text-teal mt-0.5 font-medium">Pensions & Healthcare</span>
                  </Link>

                </div>

                {/* Bottom Trust Badge */}
                <div className="mt-5 pt-4 border-t border-govborder flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-charcoal-light">
                  <div className="flex items-center space-x-2">
                    <CheckCircle2 className="w-4 h-4 text-teal flex-shrink-0" />
                    <span>Verified Citizen Coverage Across <strong className="text-teal font-semibold">36 States &amp; UTs</strong></span>
                  </div>
                  <span className="text-teal font-semibold bg-teal-soft px-2.5 py-0.5 rounded-full border border-teal/25">
                    Maharashtra Prioritized
                  </span>
                </div>

              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
