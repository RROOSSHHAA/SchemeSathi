import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck, CheckCircle2 } from 'lucide-react';
import indianCitizensImage from '../../../../images/indians.webp';

export default function HeroBanner({ onOpenQuestionnaire }) {
  return (
    <section className="bg-gradient-to-r from-navy via-navy to-[#0F233D] text-white relative overflow-hidden min-h-[calc(100vh-68px)] flex items-center py-14 sm:py-20 border-b-4 border-saffron">
      {/* Decorative Subtle Background Pattern */}
      <div className="absolute inset-0 opacity-5 pointer-events-none bg-[radial-gradient(#E09547_1px,transparent_1px)] [background-size:20px_20px]"></div>

      {/* Softly Fluttering Indian Tricolour Odhani / Silk Ribbon Breeze (faded behind left text) */}
      <div
        className="absolute inset-0 overflow-hidden pointer-events-none select-none z-0"
        style={{
          maskImage: 'linear-gradient(90deg, rgba(0,0,0,0.05) 0%, rgba(0,0,0,0.12) 34%, rgba(0,0,0,0.75) 54%, rgba(0,0,0,1) 76%, rgba(0,0,0,0.92) 100%)',
          WebkitMaskImage: 'linear-gradient(90deg, rgba(0,0,0,0.05) 0%, rgba(0,0,0,0.12) 34%, rgba(0,0,0,0.75) 54%, rgba(0,0,0,1) 76%, rgba(0,0,0,0.92) 100%)'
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
              <stop offset="50%" stopColor="#FF9933" stopOpacity="0.30" />
              <stop offset="100%" stopColor="#FF9933" stopOpacity="0.24" />
            </linearGradient>

            {/* White Sheer Silk Gradient */}
            <linearGradient id="odhaniWhiteGrad" x1="0%" y1="65%" x2="100%" y2="25%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.12" />
              <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.24" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.18" />
            </linearGradient>

            {/* Green Sheer Silk Gradient */}
            <linearGradient id="odhaniGreenGrad" x1="0%" y1="70%" x2="100%" y2="30%">
              <stop offset="0%" stopColor="#138808" stopOpacity="0.18" />
              <stop offset="50%" stopColor="#138808" stopOpacity="0.34" />
              <stop offset="100%" stopColor="#138808" stopOpacity="0.26" />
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
              strokeOpacity="0.40"
              strokeWidth="1.5"
              d="M-60,340 C240,220 470,410 780,245 C1040,105 1230,190 1500,85"
            />
          </g>

          {/* White Intertwined Chiffon Veil Fold */}
          <g className="animate-odhani-white">
            <path
              fill="url(#odhaniWhiteGrad)"
              d="M-60,392 C250,275 495,465 805,300 C1065,162 1255,245 1500,145 L1500,215 C1260,315 1065,232 805,370 C495,530 250,340 -60,452 Z"
            />
            <path
              fill="none"
              stroke="#FFFFFF"
              strokeOpacity="0.34"
              strokeWidth="1.25"
              d="M-60,392 C250,275 495,465 805,300 C1065,162 1255,245 1500,145"
            />
          </g>

          {/* India Green Flowing Silk Fold */}
          <g className="animate-odhani-green">
            <path
              fill="url(#odhaniGreenGrad)"
              d="M-60,445 C265,330 520,515 830,355 C1090,220 1275,300 1500,205 L1500,275 C1280,370 1090,290 830,425 C520,580 265,395 -60,505 Z"
            />
            <path
              fill="none"
              stroke="#22C55E"
              strokeOpacity="0.38"
              strokeWidth="1.5"
              d="M-60,505 C265,395 520,580 830,425 C1090,290 1280,370 1500,275"
            />
          </g>
        </svg>
      </div>

      <div className="w-full max-w-[1440px] mx-auto px-3 sm:px-4 relative z-10">
        <div className="grid md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          
          {/* Left Text & Action Column with Generous Negative Space */}
          <div className="md:col-span-1 lg:col-span-6 space-y-6 sm:space-y-8 text-left">
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-saffron/40 text-saffron-light text-xs font-semibold backdrop-blur-xs">
              <ShieldCheck className="w-4 h-4 text-saffron" />
              <span>National Welfare Eligibility &amp; Citations System</span>
            </div>

            <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.02em] text-white leading-[1.15]">
              Welcome to the <br />
              <span className="text-white">Citizen Services Portal</span>
            </h1>

            <div className="pt-1">
              <button
                onClick={onOpenQuestionnaire}
                className="bg-saffron hover:bg-saffron-light text-navy font-bold text-sm sm:text-base px-8 py-4 rounded-lg transition flex items-center space-x-2.5"
              >
                <span>Access Your Services Instantly</span>
                <ArrowRight className="w-4 h-4 text-navy stroke-[2.5]" />
              </button>
            </div>

            <div className="pt-2 space-y-3.5">
              <p className="font-heading text-base sm:text-lg font-bold text-white tracking-wide">
                Secure &bull; Transparent &bull; Efficient Governance.
              </p>
              <p className="text-xs sm:text-sm text-gray-300 max-w-[58ch] leading-relaxed">
                Empowering Indian citizens with deterministic scheme eligibility verification, official gov.in source citations, and verified step-by-step application guidance.
              </p>
            </div>
          </div>

          {/* Right Citizen Showcase Column with Enhanced Responsiveness & Spacing */}
          <div className="md:col-span-1 lg:col-span-6">
            <div className="relative">
              <div className="flex justify-center">
                <div className="relative w-64 sm:w-72 md:w-80 lg:w-96 aspect-square">
                  <div className="absolute -inset-3 rounded-full border border-saffron/50"></div>
                  <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-saffron shadow-2xl">
                    <img
                      src={indianCitizensImage}
                      alt="A diverse group of Indian citizens"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>

              {/* Back illumination glow */}
              <div className="absolute -inset-4 bg-saffron/15 rounded-3xl blur-2xl -z-10"></div>

              {/* Citizen Showcase Montage Container */}
              <div className="md:hidden bg-navy-dark/75 border border-white/20 rounded-2xl p-5 sm:p-7 shadow-2xl backdrop-blur-md">
                
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 sm:gap-4">
                  
                  {/* Figure 1: Indian Farmer */}
                  <Link
                    to="/schemes?cat=agriculture"
                    aria-label="View farmer welfare schemes"
                    className="group relative rounded-xl overflow-hidden bg-gradient-to-t from-navy-dark to-navy border border-saffron/30 hover:border-saffron transition flex flex-col items-center p-3.5 text-center"
                  >
                    <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full overflow-hidden border-2 border-saffron/70 mb-3 shadow-lg bg-stone-800 flex-shrink-0">
                      <img 
                        src="/assets/farmer.webp"
                        alt="Indian Farmer Beneficiary"
                        className="w-full h-full object-cover object-top group-hover:scale-105 transition duration-300"
                        loading="lazy"
                      />
                    </div>
                    <span className="text-xs font-bold text-white tracking-wide">Farmer Welfare</span>
                    <span className="text-[10px] text-saffron mt-0.5 font-medium">PM Kisan & Subsidies</span>
                  </Link>

                  {/* Figure 2: Girl Student */}
                  <Link
                    to="/schemes?cat=education"
                    aria-label="View student and youth DBT scholarship schemes"
                    className="group relative rounded-xl overflow-hidden bg-gradient-to-t from-navy-dark to-navy border border-saffron/30 hover:border-saffron transition flex flex-col items-center p-3.5 text-center"
                  >
                    <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full overflow-hidden border-2 border-saffron/70 mb-3 shadow-lg bg-stone-800 flex-shrink-0">
                      <img 
                        src="/assets/students and youth.webp"
                        alt="Student Beneficiary"
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                        loading="lazy"
                      />
                    </div>
                    <span className="text-xs font-bold text-white tracking-wide">Students & Youth</span>
                    <span className="text-[10px] text-saffron mt-0.5 font-medium">DBT Scholarships</span>
                  </Link>

                  {/* Figure 3: Professional Indian Woman */}
                  <Link
                    to="/schemes?cat=women"
                    aria-label="View women MSME and SHG support schemes"
                    className="group relative rounded-xl overflow-hidden bg-gradient-to-t from-navy-dark to-navy border border-saffron/30 hover:border-saffron transition flex flex-col items-center p-3.5 text-center"
                  >
                    <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full overflow-hidden border-2 border-saffron/70 mb-3 shadow-lg bg-stone-800 flex-shrink-0">
                      <img 
                        src="/assets/women msme.webp"
                        alt="Women Entrepreneur"
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                        loading="lazy"
                      />
                    </div>
                    <span className="text-xs font-bold text-white tracking-wide">Women MSME</span>
                    <span className="text-[10px] text-saffron mt-0.5 font-medium">Mudra & SHG Support</span>
                  </Link>

                  {/* Figure 4: Senior Citizen */}
                  <Link
                    to="/schemes?cat=senior"
                    aria-label="View senior citizen pension and healthcare schemes"
                    className="group relative rounded-xl overflow-hidden bg-gradient-to-t from-navy-dark to-navy border border-saffron/30 hover:border-saffron transition flex flex-col items-center p-3.5 text-center"
                  >
                    <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full overflow-hidden border-2 border-saffron/70 mb-3 shadow-lg bg-stone-800 flex-shrink-0">
                      <img 
                        src="/assets/senior citizens.webp"
                        alt="Senior Citizen Beneficiary"
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                        loading="lazy"
                      />
                    </div>
                    <span className="text-xs font-bold text-white tracking-wide">Senior Citizens</span>
                    <span className="text-[10px] text-saffron mt-0.5 font-medium">Pensions & Healthcare</span>
                  </Link>

                </div>

                {/* Bottom Trust Badge */}
                <div className="mt-5 pt-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-gray-300">
                  <div className="flex items-center space-x-2">
                    <CheckCircle2 className="w-4 h-4 text-heritage-green flex-shrink-0" />
                    <span>Verified Citizen Coverage Across 36 States & UTs</span>
                  </div>
                  <span className="text-saffron font-semibold bg-white/5 px-2.5 py-0.5 rounded border border-saffron/30">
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
