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
    <header className="bg-navy text-white border-b border-navy-light/40 sticky top-0 z-50 shadow-md">
      {/* Main Header Container */}
      <div className="max-w-[1440px] mx-auto px-3 sm:px-4 py-2 sm:py-2.5">
        <div className="flex items-center justify-between gap-4">
          
          {/* Left Brand: State Emblem + Scheme Saathi Logo (Static non-link brand block) */}
          <div className="flex items-center shrink-0 select-none">
            <div className="flex items-center gap-2.5 sm:gap-3">
              <img
                src="/assets/satyameva-jayate.webp"
                alt="State Emblem of India"
                className="w-8 h-9 sm:w-9 sm:h-10 object-contain bg-white rounded-md p-0.5 shrink-0"
              />
              <span className="h-7 sm:h-8 w-px bg-white/25 shrink-0" aria-hidden="true" />
              <img
                src="/assets/scheme-saathi-logo.png"
                alt="Scheme Saathi logo"
                className="w-9 h-9 sm:w-10 sm:h-10 aspect-square object-cover rounded-lg border border-white/20 shrink-0"
              />
              <div className="flex flex-col leading-tight">
                {activeLang !== 'en' && (
                  <span className="font-heading text-base sm:text-lg font-bold tracking-tight text-white">भारत सरकार</span>
                )}
                <span className="font-heading text-sm sm:text-base font-bold tracking-wide text-white whitespace-nowrap">Scheme Saathi</span>
                <span className="text-[10px] sm:text-[11px] text-saffron font-medium tracking-wider uppercase mt-0.5 whitespace-nowrap">
                  Government of India
                </span>
              </div>
            </div>
          </div>

          {/* Center Desktop Navigation: Centered with Even Breathing Space */}
          <nav className="hidden lg:flex flex-1 items-center justify-center gap-4 xl:gap-5 2xl:gap-7 px-3 xl:px-4 text-[13px] xl:text-sm font-medium text-gray-200 min-w-0">
            <Link
              to="/"
              className={`whitespace-nowrap transition py-1 ${pathname === '/' ? 'text-white font-semibold border-b-2 border-saffron hover:text-saffron' : 'hover:text-white'}`}
            >
              Home
            </Link>
            <Link
              to="/schemes"
              className={`whitespace-nowrap transition py-1 ${pathname === '/schemes' ? 'text-white font-semibold border-b-2 border-saffron hover:text-saffron' : 'hover:text-white'}`}
            >
              Schemes
            </Link>
            <Link
              to="/questionnaire"
              className={`whitespace-nowrap transition py-1 ${pathname === '/questionnaire' || pathname === '/apply' ? 'text-white font-semibold border-b-2 border-saffron hover:text-saffron' : 'hover:text-white'}`}
            >
              Apply for Scheme
            </Link>
            <Link
              to="/documents"
              className={`whitespace-nowrap transition py-1 ${pathname === '/documents' ? 'text-white font-semibold border-b-2 border-saffron hover:text-saffron' : 'hover:text-white'}`}
            >
              Documents
            </Link>
            <Link
              to="/tracker"
              className={`whitespace-nowrap transition py-1 ${pathname === '/tracker' ? 'text-white font-semibold border-b-2 border-saffron hover:text-saffron' : 'hover:text-white'}`}
            >
              Track Status
            </Link>
            <Link
              to="/about"
              className={`whitespace-nowrap transition py-1 ${pathname === '/about' ? 'text-white font-semibold border-b-2 border-saffron hover:text-saffron' : 'hover:text-white'}`}
            >
              About Us
            </Link>
          </nav>

          {/* Desktop Right Controls: Language and Search Input */}
          <div className="hidden lg:flex items-center gap-2.5 xl:gap-3 shrink-0">

            {/* Language Selector (Google Translate Auto Switcher) */}
            <div className="flex items-center space-x-1 text-xs text-gray-200 bg-white/10 px-2 py-1.5 rounded-md border border-white/20 shrink-0 whitespace-nowrap">
              <Globe className="w-3.5 h-3.5 text-saffron" />
              <button 
                onClick={() => handleLangSelect('en')} 
                className={`hover:text-white transition cursor-pointer ${activeLang === 'en' ? 'font-bold text-white underline underline-offset-4 decoration-saffron' : 'text-gray-300'}`}
              >
                English
              </button>
              <span className="text-white/30">|</span>
              <button 
                onClick={() => handleLangSelect('hi')} 
                className={`hover:text-white transition cursor-pointer ${activeLang === 'hi' ? 'font-bold text-white underline underline-offset-4 decoration-saffron' : 'text-gray-300'}`}
              >
                हिन्दी
              </button>
              <span className="text-white/30">|</span>
              <button 
                onClick={() => handleLangSelect('mr')} 
                className={`hover:text-white transition cursor-pointer ${activeLang === 'mr' ? 'font-bold text-white underline underline-offset-4 decoration-saffron' : 'text-gray-300'}`}
              >
                मराठी
              </button>
            </div>

            {/* Search Bar Input */}
            <form onSubmit={onSearchSubmit} className="relative w-36 xl:w-40 shrink-0">
              <input
                type="text"
                placeholder="Search schemes..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white text-charcoal text-xs pl-3.5 pr-9 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-saffron shadow-sm"
              />
              <button 
                type="submit" 
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-navy hover:text-saffron transition"
                title="Search Schemes"
              >
                <Search className="w-4 h-4" />
              </button>
              {suggestions.length > 0 && (
                <div className="absolute z-[60] left-0 right-0 top-full mt-1 bg-white rounded-md border border-govborder shadow-xl overflow-hidden">
                  {suggestions.map((scheme) => (
                    <Link
                      key={scheme.name}
                      to={`/schemes?q=${encodeURIComponent(scheme.name)}`}
                      className="block px-3 py-2.5 border-b border-govborder last:border-b-0 hover:bg-alabaster"
                    >
                      <span className="block text-xs font-bold text-navy">{scheme.name}</span>
                      <span className="block text-[10px] text-govmuted mt-0.5 line-clamp-1">{scheme.description}</span>
                    </Link>
                  ))}
                </div>
              )}
            </form>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center space-x-3 lg:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-md bg-white/10 text-white hover:bg-white/20 transition"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>

        {/* Mobile Dropdown Menu with Full Responsive Controls */}
        {mobileMenuOpen && (
          <div className="lg:hidden mt-4 pt-4 border-t border-white/15 space-y-4 animate-in fade-in duration-200">
            {/* Search Input on Mobile */}
            <form onSubmit={(e) => { onSearchSubmit(e); setMobileMenuOpen(false); }} className="relative w-full">
              <input
                type="text"
                placeholder="Search schemes, benefits..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white text-charcoal text-xs pl-3.5 pr-9 py-2.5 rounded-md focus:outline-none focus:ring-2 focus:ring-saffron"
              />
              <button 
                type="submit" 
                className="absolute right-3 top-1/2 -translate-y-1/2 text-navy"
              >
                <Search className="w-4 h-4" />
              </button>
              {suggestions.length > 0 && (
                <div className="absolute z-[60] left-0 right-0 top-full mt-1 bg-white rounded-md border border-govborder shadow-xl overflow-hidden">
                  {suggestions.map((scheme) => (
                    <Link
                      key={scheme.name}
                      to={`/schemes?q=${encodeURIComponent(scheme.name)}`}
                      onClick={() => setMobileMenuOpen(false)}
                      className="block px-3 py-2.5 border-b border-govborder last:border-b-0"
                    >
                      <span className="block text-xs font-bold text-navy">{scheme.name}</span>
                      <span className="block text-[10px] text-govmuted mt-0.5">{scheme.description}</span>
                    </Link>
                  ))}
                </div>
              )}
            </form>

            {/* Mobile Nav Links */}
            <nav className="flex flex-col space-y-2.5 text-sm font-medium">
              <Link 
                to="/" 
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded hover:bg-white/10 text-white font-semibold"
              >
                Home
              </Link>
              <Link 
                to="/schemes" 
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded hover:bg-white/10 text-gray-200"
              >
                Schemes Catalogue
              </Link>
              <Link 
                to="/questionnaire" 
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded hover:bg-white/10 text-gray-200"
              >
                Apply for Scheme
              </Link>
              <Link 
                to="/documents" 
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded hover:bg-white/10 text-gray-200"
              >
                Required Documents
              </Link>
              <Link 
                to="/tracker" 
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded hover:bg-white/10 text-gray-200"
              >
                Track Status
              </Link>
              <Link 
                to="/about" 
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded hover:bg-white/10 text-gray-200"
              >
                About Us
              </Link>
            </nav>

            {/* Language Selector on Mobile */}
            <div className="pt-2 border-t border-white/10 flex items-center justify-between text-xs px-2">
              <span className="text-gray-300 flex items-center space-x-1.5">
                <Globe className="w-3.5 h-3.5 text-saffron" />
                <span>Select Language:</span>
              </span>
              <div className="flex space-x-2">
                <button 
                  onClick={() => handleLangSelect('en')} 
                  className={`px-2 py-1 rounded cursor-pointer ${activeLang === 'en' ? 'bg-saffron text-navy font-bold' : 'text-gray-300'}`}
                >
                  EN
                </button>
                <button 
                  onClick={() => handleLangSelect('hi')} 
                  className={`px-2 py-1 rounded cursor-pointer ${activeLang === 'hi' ? 'bg-saffron text-navy font-bold' : 'text-gray-300'}`}
                >
                  हिन्दी
                </button>
                <button 
                  onClick={() => handleLangSelect('mr')} 
                  className={`px-2 py-1 rounded cursor-pointer ${activeLang === 'mr' ? 'bg-saffron text-navy font-bold' : 'text-gray-300'}`}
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
