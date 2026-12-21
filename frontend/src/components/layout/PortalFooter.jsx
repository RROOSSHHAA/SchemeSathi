import React from 'react';
import { Link } from 'react-router-dom';

export default function PortalFooter() {
  return (
    <footer className="bg-navy text-white border-t-4 border-saffron mt-16 lg:mt-24">
      {/* Main Footer Content */}
      <div className="max-w-[1440px] mx-auto px-3 sm:px-4 py-12 lg:py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 border-b border-white/10 pb-10">
          
          {/* Left Column: Emblem & Portal Mission */}
          <div className="md:col-span-5 space-y-4">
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
                <p className="text-[11px] text-saffron uppercase tracking-wider">
                  Citizen Welfare Discovery &amp; Source Verification
                </p>
              </div>
            </div>
            <p className="text-xs text-gray-300 leading-relaxed max-w-md">
              Independent digital public assistance initiative connecting citizens directly to verified Central and State Government welfare portals.
            </p>
          </div>

          {/* Middle Column: Simple Vertical Portal Directory */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="font-heading text-xs font-semibold uppercase tracking-wider text-gray-200">
              Portal Directory
            </h4>
            <ul className="space-y-2 text-xs text-gray-300">
              <li><Link to="/" className="hover:text-saffron transition">Home</Link></li>
              <li><Link to="/schemes" className="hover:text-saffron transition">Schemes</Link></li>
              <li><Link to="/questionnaire" className="hover:text-saffron transition">Apply for Scheme</Link></li>
              <li><Link to="/documents" className="hover:text-saffron transition">Documents</Link></li>
              <li><Link to="/tracker" className="hover:text-saffron transition">Track Status</Link></li>
              <li><Link to="/about" className="hover:text-saffron transition">About Us</Link></li>
            </ul>
          </div>

          {/* Right Column: Official Verification Portals */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="font-heading text-xs font-semibold uppercase tracking-wider text-gray-200">
              Official Portals
            </h4>
            <ul className="space-y-2 text-xs text-gray-300">
              <li>
                <a href="https://www.india.gov.in" target="_blank" rel="noopener noreferrer" className="hover:text-saffron transition">
                  National Portal of India (india.gov.in)
                </a>
              </li>
              <li>
                <a href="https://mahadbt.maharashtra.gov.in" target="_blank" rel="noopener noreferrer" className="hover:text-saffron transition">
                  MahaDBT Maharashtra (mahadbt.maharashtra.gov.in)
                </a>
              </li>
              <li>
                <a href="https://pmjay.gov.in" target="_blank" rel="noopener noreferrer" className="hover:text-saffron transition">
                  National Health Authority (pmjay.gov.in)
                </a>
              </li>
              <li>
                <a href="https://www.mudra.org.in" target="_blank" rel="noopener noreferrer" className="hover:text-saffron transition">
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
