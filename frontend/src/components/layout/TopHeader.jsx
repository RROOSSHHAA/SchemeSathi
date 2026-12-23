import React, { useState } from 'react';
import { Search, Globe, Menu, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { schemeCatalog } from '../home/SchemeDirectory.jsx';
import { changeLanguage, getCurrentLanguage } from '../../services/languageService.js';

export default function TopHeader({ searchQuery, setSearchQuery, onSearchSubmit, onLanguageChange, currentLanguage }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const activeLang = currentLanguage || getCurrentLanguage();

  const handleLangSelect = (langCode) => {
    changeLanguage(langCode);
    if (onLanguageChange) onLanguageChange(langCode);
  };
  const normalizedQuery = searchQuery.trim().toLowerCase();
  const suggestions = normalizedQuery
    ? schemeCatalog.filter((scheme) =>
        `${scheme.name} ${scheme.description} ${scheme.keywords || ''}`.toLowerCase().includes(normalizedQuery)
      ).slice(0, 6)
    : [];

  return (
    <header className="bg-gradient-to-r from-[#0F172A] via-[#13234E] to-[#172554] text-white border-b border-white/10 shadow-sm sticky top-0 z-50">
      {/* Subtle 3px Indian Tricolour Institutional Strip */}
      <div className="h-[3px] w-full flex" aria-hidden="true">
        <span className="flex-1 bg-[#FF9933]" />
        <span className="flex-1 bg-white" />
        <span className="flex-1 bg-[#138808]" />
      </div>

      {/* Main Header Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 sm:py-4 lg:py-[18px]">
        <div className="flex items-center justify-between gap-2 sm:gap-4 min-w-0">
          
          {/* Left Brand: State Emblem + Scheme Saathi Logo (Static non-link brand block) */}
          <div className="flex items-center shrink-0 select-none min-w-0">
            <div className="flex items-center gap-2 sm:gap-3">
              <img
                src="/assets/satyameva-jayate.webp"
                alt="State Emblem of India"
                className="w-7 h-8 sm:w-9 sm:h-10 object-contain bg-white rounded-md p-0.5 shrink-0"
              />
              <span className="h-6 sm:h-8 w-px bg-white/25 shrink-0" aria-hidden="true" />
              <img
                src="/assets/scheme-saathi-logo.png"
                alt="Scheme Saathi logo"
                className="w-8 h-8 sm:w-10 sm:h-10 aspect-square object-cover rounded-lg border border-white/25 shrink-0"
              />
              <div className="flex flex-col leading-tight min-w-0">
                {activeLang !== 'en' && (
                  <span className="font-heading text-xs sm:text-base font-bold tracking-tight text-white">भारत सरकार</span>
                )}
                <span className="font-heading text-sm sm:text-base font-bold tracking-wide text-white whitespace-nowrap">Scheme Saathi</span>
                <span className="text-[9px] sm:text-[11px] text-blue-200 font-semibold tracking-wider uppercase mt-0.5 whitespace-nowrap">
                  Government of India
                </span>
              </div>
            </div>
          </div>

          {/* Center Desktop Navigation: Centered with Even Breathing Space */}
          <nav className="hidden xl:flex flex-1 items-center justify-center gap-5 2xl:gap-7 px-4 text-[13px] font-medium text-slate-200 min-w-0">
            <Link
              to="/"
              className={`whitespace-nowrap transition py-1 ${pathname === '/' ? 'text-white font-semibold border-b-2 border-[#60A5FA]' : 'hover:text-white'}`}
            >
              Home
            </Link>
            <Link
              to="/schemes"
              className={`whitespace-nowrap transition py-1 ${pathname === '/schemes' ? 'text-white font-semibold border-b-2 border-[#60A5FA]' : 'hover:text-white'}`}
            >
              Schemes
            </Link>
            <Link
              to="/questionnaire"
              className={`whitespace-nowrap transition py-1 ${pathname === '/questionnaire' || pathname === '/apply' ? 'text-white font-semibold border-b-2 border-[#60A5FA]' : 'hover:text-white'}`}
            >
              Apply for Scheme
            </Link>
            <Link
              to="/documents"
              className={`whitespace-nowrap transition py-1 ${pathname === '/documents' ? 'text-white font-semibold border-b-2 border-[#60A5FA]' : 'hover:text-white'}`}
            >
              Documents
            </Link>
            <Link
              to="/tracker"
              className={`whitespace-nowrap transition py-1 ${pathname === '/tracker' ? 'text-white font-semibold border-b-2 border-[#60A5FA]' : 'hover:text-white'}`}
            >
              Track Status
            </Link>
            <Link
              to="/about"
              className={`whitespace-nowrap transition py-1 ${pathname === '/about' ? 'text-white font-semibold border-b-2 border-[#60A5FA]' : 'hover:text-white'}`}
            >
              About Us
            </Link>
          </nav>

          {/* Desktop Right Controls: Language and Search Input */}
          <div className="hidden xl:flex items-center gap-2.5 shrink-0">

            {/* Language Selector (Google Translate Auto Switcher) */}
            <div className="flex items-center space-x-1 text-xs text-slate-200 bg-white/10 px-2.5 py-1.5 rounded-lg border border-white/20 shrink-0 whitespace-nowrap">
              <Globe className="w-3.5 h-3.5 text-blue-300" />
              <button 
                onClick={() => handleLangSelect('en')} 
                className={`hover:text-white transition cursor-pointer ${activeLang === 'en' ? 'font-bold text-white underline underline-offset-4 decoration-[#60A5FA]' : 'text-slate-300'}`}
              >
                English
              </button>
              <span className="text-white/30">|</span>
              <button 
                onClick={() => handleLangSelect('hi')} 
                className={`hover:text-white transition cursor-pointer ${activeLang === 'hi' ? 'font-bold text-white underline underline-offset-4 decoration-[#60A5FA]' : 'text-slate-300'}`}
              >
                हिन्दी
              </button>
              <span className="text-white/30">|</span>
              <button 
                onClick={() => handleLangSelect('mr')} 
                className={`hover:text-white transition cursor-pointer ${activeLang === 'mr' ? 'font-bold text-white underline underline-offset-4 decoration-[#60A5FA]' : 'text-slate-300'}`}
              >
                मराठी
              </button>
            </div>

            {/* Search Bar Input */}
            <form onSubmit={onSearchSubmit} className="relative w-40 2xl:w-44 shrink-0">
              <input
                type="text"
                placeholder="Search schemes..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white/10 text-white placeholder-slate-300 text-xs pl-3.5 pr-9 py-1.5 rounded-lg border border-white/20 focus:bg-white/15 focus:outline-none focus:ring-2 focus:ring-[#60A5FA] transition"
              />
              <button 
                type="submit" 
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-blue-200 hover:text-white transition cursor-pointer"
                title="Search Schemes"
              >
                <Search className="w-4 h-4" />
              </button>
              {suggestions.length > 0 && (
                <div className="absolute z-[60] left-0 right-0 top-full mt-1 bg-white rounded-xl border border-govborder shadow-sm overflow-hidden">
                  {suggestions.map((scheme) => (
                    <Link
                      key={scheme.name}
                      to={`/schemes?q=${encodeURIComponent(scheme.name)}`}
                      className="block px-3 py-2.5 border-b border-govborder last:border-b-0 hover:bg-alabaster"
                    >
                      <span className="block text-xs font-bold text-charcoal">{scheme.name}</span>
                      <span className="block text-[10px] text-govmuted mt-0.5 line-clamp-1">{scheme.description}</span>
                    </Link>
                  ))}
                </div>
              )}
            </form>
          </div>

          {/* Mobile & Compact Screen Menu Button */}
          <div className="flex items-center space-x-3 xl:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg bg-white/10 border border-white/20 text-white hover:bg-white/20 transition cursor-pointer"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>

        {/* Mobile & Compact Screen Dropdown Menu with Full Responsive Controls */}
        {mobileMenuOpen && (
          <div className="xl:hidden mt-4 pt-4 border-t border-white/15 space-y-4 animate-in fade-in duration-200">
            {/* Search Input on Mobile */}
            <form onSubmit={(e) => { onSearchSubmit(e); setMobileMenuOpen(false); }} className="relative w-full">
              <input
                type="text"
                placeholder="Search schemes, benefits..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white/10 text-white placeholder-slate-300 text-xs pl-3.5 pr-9 py-2.5 rounded-lg border border-white/20 focus:bg-white/15 focus:outline-none focus:ring-2 focus:ring-[#60A5FA] transition"
              />
              <button 
                type="submit" 
                className="absolute right-3 top-1/2 -translate-y-1/2 text-blue-200 hover:text-white"
              >
                <Search className="w-4 h-4" />
              </button>
              {suggestions.length > 0 && (
                <div className="absolute z-[60] left-0 right-0 top-full mt-1 bg-white rounded-xl border border-govborder shadow-sm overflow-hidden">
                  {suggestions.map((scheme) => (
                    <Link
                      key={scheme.name}
                      to={`/schemes?q=${encodeURIComponent(scheme.name)}`}
                      onClick={() => setMobileMenuOpen(false)}
                      className="block px-3 py-2.5 border-b border-govborder last:border-b-0"
                    >
                      <span className="block text-xs font-bold text-charcoal">{scheme.name}</span>
                      <span className="block text-[10px] text-govmuted mt-0.5">{scheme.description}</span>
                    </Link>
                  ))}
                </div>
              )}
            </form>

            {/* Mobile Nav Links */}
            <nav className="flex flex-col space-y-2 text-sm font-medium">
              <Link 
                to="/" 
                onClick={() => setMobileMenuOpen(false)}
                className={`px-3 py-2 rounded-lg ${pathname === '/' ? 'bg-white/15 text-white font-semibold' : 'text-slate-200 hover:bg-white/10'}`}
              >
                Home
              </Link>
              <Link 
                to="/schemes" 
                onClick={() => setMobileMenuOpen(false)}
                className={`px-3 py-2 rounded-lg ${pathname === '/schemes' ? 'bg-white/15 text-white font-semibold' : 'text-slate-200 hover:bg-white/10'}`}
              >
                Schemes Catalogue
              </Link>
              <Link 
                to="/questionnaire" 
                onClick={() => setMobileMenuOpen(false)}
                className={`px-3 py-2 rounded-lg ${pathname === '/questionnaire' || pathname === '/apply' ? 'bg-white/15 text-white font-semibold' : 'text-slate-200 hover:bg-white/10'}`}
              >
                Apply for Scheme
              </Link>
              <Link 
                to="/documents" 
                onClick={() => setMobileMenuOpen(false)}
                className={`px-3 py-2 rounded-lg ${pathname === '/documents' ? 'bg-white/15 text-white font-semibold' : 'text-slate-200 hover:bg-white/10'}`}
              >
                Required Documents
              </Link>
              <Link 
                to="/tracker" 
                onClick={() => setMobileMenuOpen(false)}
                className={`px-3 py-2 rounded-lg ${pathname === '/tracker' ? 'bg-white/15 text-white font-semibold' : 'text-slate-200 hover:bg-white/10'}`}
              >
                Track Status
              </Link>
              <Link 
                to="/about" 
                onClick={() => setMobileMenuOpen(false)}
                className={`px-3 py-2 rounded-lg ${pathname === '/about' ? 'bg-white/15 text-white font-semibold' : 'text-slate-200 hover:bg-white/10'}`}
              >
                About Us
              </Link>
            </nav>

            {/* Language Selector on Mobile */}
            <div className="pt-2 border-t border-white/15 flex items-center justify-between text-xs px-2">
              <span className="text-slate-300 flex items-center space-x-1.5">
                <Globe className="w-3.5 h-3.5 text-blue-300" />
                <span>Select Language:</span>
              </span>
              <div className="flex space-x-2">
                <button 
                  onClick={() => handleLangSelect('en')} 
                  className={`px-2 py-1 rounded cursor-pointer ${activeLang === 'en' ? 'bg-sapphire text-white font-bold' : 'text-slate-300'}`}
                >
                  EN
                </button>
                <button 
                  onClick={() => handleLangSelect('hi')} 
                  className={`px-2 py-1 rounded cursor-pointer ${activeLang === 'hi' ? 'bg-sapphire text-white font-bold' : 'text-slate-300'}`}
                >
                  हिन्दी
                </button>
                <button 
                  onClick={() => handleLangSelect('mr')} 
                  className={`px-2 py-1 rounded cursor-pointer ${activeLang === 'mr' ? 'bg-sapphire text-white font-bold' : 'text-slate-300'}`}
                >
                  मराठी
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </header>
  );
}
