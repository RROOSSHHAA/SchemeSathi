import React from 'react';
import { Link } from 'react-router-dom';

export default function PortalFooter() {
  return (
    <footer className="bg-gradient-to-br from-[#0F172A] via-[#13234E] to-[#172554] text-white border-t-4 border-sapphire mt-12 sm:mt-16 lg:mt-20 relative overflow-hidden">
      {/* Subtle Animated Indian Tricolour Silk Wave Backdrop */}
      <div
        className="absolute inset-0 overflow-hidden pointer-events-none select-none z-0 opacity-50"
        style={{
          maskImage: 'linear-gradient(90deg, rgba(0,0,0,0.08) 0%, rgba(0,0,0,0.28) 45%, rgba(0,0,0,0.85) 85%, rgba(0,0,0,0.95) 100%)',
          WebkitMaskImage: 'linear-gradient(90deg, rgba(0,0,0,0.08) 0%, rgba(0,0,0,0.28) 45%, rgba(0,0,0,0.85) 85%, rgba(0,0,0,0.95) 100%)'
        }}
        aria-hidden="true"
      >
        <svg className="w-full h-full scale-[1.06]" viewBox="0 0 1440 360" preserveAspectRatio="none">
          <defs>
            <linearGradient id="footerSaffronGrad" x1="0%" y1="60%" x2="100%" y2="20%">
              <stop offset="0%" stopColor="#FF9933" stopOpacity="0.08" />
              <stop offset="100%" stopColor="#FF9933" stopOpacity="0.28" />
            </linearGradient>
            <linearGradient id="footerWhiteGrad" x1="0%" y1="65%" x2="100%" y2="25%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.06" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.18" />
            </linearGradient>
            <linearGradient id="footerGreenGrad" x1="0%" y1="70%" x2="100%" y2="30%">
              <stop offset="0%" stopColor="#22C55E" stopOpacity="0.08" />
              <stop offset="100%" stopColor="#138808" stopOpacity="0.28" />
            </linearGradient>
          </defs>
          <g className="animate-odhani-saffron">
            <path fill="url(#footerSaffronGrad)" d="M-60,220 C280,140 540,290 880,160 C1140,65 1300,120 1500,50 L1500,105 C1300,175 1140,120 880,215 C540,340 280,195 -60,275 Z" />
          </g>
          <g className="animate-odhani-white">
            <path fill="url(#footerWhiteGrad)" d="M-60,255 C290,180 560,325 900,195 C1155,105 1315,160 1500,95 L1500,145 C1315,215 1155,155 900,245 C560,375 290,235 -60,305 Z" />
          </g>
          <g className="animate-odhani-green">
            <path fill="url(#footerGreenGrad)" d="M-60,290 C300,220 580,360 920,235 C1170,145 1330,195 1500,135 L1500,185 C1330,245 1170,195 920,285 C580,410 300,270 -60,340 Z" />
          </g>
        </svg>
      </div>

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14 lg:py-16 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-12 gap-8 lg:gap-12 border-b border-white/10 pb-8 sm:pb-10">
          
          {/* Left Column: Emblem & Portal Mission */}
          <div className="sm:col-span-2 md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <img
                src="/assets/satyameva-jayate.webp"
                alt="State Emblem of India"
                className="h-11 w-auto object-contain bg-white rounded-md p-1 shrink-0"
              />
              <span className="h-8 w-px bg-white/25 shrink-0" aria-hidden="true" />
              <img
                src="/assets/scheme-saathi-logo.png"
                alt="Scheme Saathi logo"
                className="w-11 h-11 aspect-square object-cover rounded-lg border border-white/20 shrink-0"
              />
              <div>
                <h3 className="font-heading text-sm font-bold text-white tracking-wide">
                  Scheme Saathi
                </h3>
                <p className="text-[11px] text-blue-300 uppercase tracking-wider">
                  Citizen Welfare Discovery &amp; Source Verification
                </p>
              </div>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed max-w-md">
              Independent digital public assistance initiative connecting citizens directly to verified Central and State Government welfare portals.
            </p>
          </div>

          {/* Middle Column: Simple Vertical Portal Directory */}
          <div className="sm:col-span-1 md:col-span-3 space-y-3">
            <h4 className="font-heading text-xs font-semibold uppercase tracking-wider text-slate-200">
              Portal Directory
            </h4>
            <ul className="space-y-2 text-xs text-slate-300">
              <li><Link to="/" className="hover:text-blue-300 transition">Home</Link></li>
              <li><Link to="/schemes" className="hover:text-blue-300 transition">Schemes</Link></li>
              <li><Link to="/questionnaire" className="hover:text-blue-300 transition">Apply for Scheme</Link></li>
              <li><Link to="/documents" className="hover:text-blue-300 transition">Documents</Link></li>
              <li><Link to="/tracker" className="hover:text-blue-300 transition">Track Status</Link></li>
              <li><Link to="/about" className="hover:text-blue-300 transition">About Us</Link></li>
            </ul>
          </div>

          {/* Right Column: Official Verification Portals */}
          <div className="sm:col-span-1 md:col-span-4 space-y-3">
            <h4 className="font-heading text-xs font-semibold uppercase tracking-wider text-slate-200">
              Official Portals
            </h4>
            <ul className="space-y-2 text-xs text-slate-300">
              <li>
                <a href="https://www.india.gov.in" target="_blank" rel="noopener noreferrer" className="hover:text-blue-300 transition">
                  National Portal of India (india.gov.in)
                </a>
              </li>
              <li>
                <a href="https://mahadbt.maharashtra.gov.in" target="_blank" rel="noopener noreferrer" className="hover:text-blue-300 transition">
                  MahaDBT Maharashtra (mahadbt.maharashtra.gov.in)
                </a>
              </li>
              <li>
                <a href="https://pmjay.gov.in" target="_blank" rel="noopener noreferrer" className="hover:text-blue-300 transition">
                  National Health Authority (pmjay.gov.in)
                </a>
              </li>
              <li>
                <a href="https://www.mudra.org.in" target="_blank" rel="noopener noreferrer" className="hover:text-blue-300 transition">
                  Ministry of Finance — MUDRA (mudra.org.in)
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Legal & Security Disclaimer */}
        <div className="pt-8 space-y-2 text-left text-xs text-gray-400">
          <p className="text-gray-300 font-medium">
            © 2026 Scheme Saathi • Citizen Services Assistance Portal.
          </p>
          <p className="leading-relaxed max-w-4xl">
            We strictly do not collect Aadhaar OTPs, bank passwords, or UPI PINs. Official applications are governed exclusively by authorized government departments.
          </p>
        </div>

      </div>
    </footer>
  );
}
