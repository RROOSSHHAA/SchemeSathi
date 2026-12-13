import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import TopHeader from '../components/layout/TopHeader.jsx';
import SubNavBar from '../components/layout/SubNavBar.jsx';
import PortalFooter from '../components/layout/PortalFooter.jsx';
import NexconnChatModal from '../components/chat/NexconnChatModal.jsx';
import { getCurrentLanguage } from '../services/languageService.js';
import { 
  ExternalLink, 
  CheckCircle2, 
  FileText, 
  ShieldCheck, 
  Sparkles, 
  Building2, 
  MessageSquare,
  ArrowRight,
  Info,
  Mic
} from 'lucide-react';
import { SCHEMES_BY_CATEGORY } from '../data/schemesCatalogue.js';

export default function ApplySchemePage() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    occupation: 'Student',
    schemeCategory: 'education'
  });

  const [searchQuery, setSearchQuery] = useState('');
  const [currentLanguage, setCurrentLanguage] = useState(getCurrentLanguage());
  const [isNexconnChatOpen, setIsNexconnChatOpen] = useState(false);
  const [startWithVoice, setStartWithVoice] = useState(false);
  const [chatSchemeContext, setChatSchemeContext] = useState(null);

  const currentCategoryData = SCHEMES_BY_CATEGORY[formData.schemeCategory] || SCHEMES_BY_CATEGORY.education;
  const schemesList = currentCategoryData.schemes || [];

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const query = searchQuery.trim();
    if (query) navigate(`/schemes?q=${encodeURIComponent(query)}`);
  };

  return (
    <div className="min-h-screen bg-alabaster flex flex-col font-sans text-charcoal">
      
      {/* 1. Header & SubNav */}
      <TopHeader 
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        onSearchSubmit={handleSearchSubmit}
        currentLanguage={currentLanguage}
        onLanguageChange={setCurrentLanguage}
      />
      <SubNavBar onOpenApply={() => window.scrollTo({ top: 150, behavior: 'smooth' })} />

      {/* Main Container */}
      <main className="max-w-5xl mx-auto px-6 sm:px-8 py-16 sm:py-24 flex-1 w-full space-y-16">
        
        {/* Open-Canvas Header */}
        <div className="pb-10 border-b border-govborder flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="min-w-0">
            <p className="text-xs font-bold text-navy uppercase tracking-widest mb-2">
              Official Government Scheme Application Portal
            </p>
            <h1 className="font-heading text-3xl sm:text-4xl font-bold tracking-[-0.02em] text-navy">
              Apply for Welfare Schemes
            </h1>
            <p className="text-base text-charcoal-light mt-3 max-w-[60ch] leading-relaxed">
              Enter your details, select your welfare category (Education, Loans, Healthcare, Farmers, Women), and access official government portals directly.
            </p>
          </div>

          <div className="flex items-center space-x-2 shrink-0">
            <button
              onClick={() => {
                setChatSchemeContext(null);
                setIsNexconnChatOpen(true);
              }}
              className="px-5 py-2.5 bg-navy hover:bg-navy-light text-white text-sm font-semibold rounded-lg flex items-center space-x-2 transition cursor-pointer"
            >
              <MessageSquare className="w-4 h-4 text-saffron" />
              <span>Live Sahayak Desk</span>
            </button>
          </div>
        </div>

        {/* Section 1: Form Inputs */}
        <div className="bg-white p-8 sm:p-10 rounded-lg border border-govborder space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-govborder pb-4">
            <h2 className="font-heading text-sm sm:text-base font-bold text-navy uppercase tracking-wider flex items-center space-x-2">
              <Sparkles className="w-4 h-4 text-saffron" />
              <span>Step 1: Enter Citizen Details &amp; Choose &quot;Scheme For&quot;</span>
            </h2>
            <span className="text-xs text-heritage-green font-medium flex items-center space-x-1">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Zero Aadhaar OTP / Bank PIN Collected</span>
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            
            {/* Name */}
            <div>
              <label className="block text-xs font-semibold text-navy mb-2">
                Full Name (पूर्ण नाव)
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => handleInputChange('name', e.target.value)}
                placeholder="e.g. Sharwari Narvekar"
                className="w-full bg-white border border-govborder rounded-lg px-3.5 py-2.5 text-sm text-charcoal placeholder-govmuted focus:outline-hidden focus:ring-1 focus:ring-navy focus:border-navy"
              />
            </div>

            {/* Age */}
            <div>
              <label className="block text-xs font-semibold text-navy mb-2">
                Age (वय)
              </label>
              <input
                type="number"
                min="1"
                max="120"
                value={formData.age}
                onChange={(e) => handleInputChange('age', e.target.value)}
                placeholder="e.g. 21"
                className="w-full bg-white border border-govborder rounded-lg px-3.5 py-2.5 text-sm text-charcoal placeholder-govmuted focus:outline-hidden focus:ring-1 focus:ring-navy focus:border-navy"
              />
            </div>

            {/* Occupation */}
            <div>
              <label className="block text-xs font-semibold text-navy mb-2">
                Occupation (व्यवसाय)
              </label>
              <select
                value={formData.occupation}
                onChange={(e) => handleInputChange('occupation', e.target.value)}
                className="w-full bg-white border border-govborder rounded-lg px-3.5 py-2.5 text-sm text-charcoal focus:outline-hidden focus:ring-1 focus:ring-navy focus:border-navy"
              >
                <option value="Student">Student (विद्यार्थी)</option>
                <option value="Small Business Owner">Small Business / Trader (लघु व्यावसायिक)</option>
                <option value="Farmer">Farmer (शेतकरी)</option>
                <option value="Hospitality / Worker">Hospitality &amp; Healthcare Worker</option>
                <option value="Salaried Employee">Salaried / Private Employee</option>
                <option value="Homemaker">Homemaker / Self-Help Group</option>
                <option value="Daily Wage Labor">Daily Wage Labor (कामगार)</option>
                <option value="Unemployed">Seeking Job / Unemployed</option>
              </select>
            </div>

            {/* Scheme For (Dropdown) */}
            <div>
              <label className="block text-xs font-semibold text-navy mb-2">
                Scheme For (योजनेचा प्रकार)
              </label>
              <select
                value={formData.schemeCategory}
                onChange={(e) => handleInputChange('schemeCategory', e.target.value)}
                className="w-full bg-white border border-navy font-semibold text-navy rounded-lg px-3.5 py-2.5 text-sm focus:outline-hidden focus:ring-2 focus:ring-navy"
              >
                <option value="education">🎓 Education &amp; Scholarships</option>
                <option value="loan">🏛️ Loan, MSME &amp; Business</option>
                <option value="hospitality">🏥 Hospitality &amp; Healthcare</option>
                <option value="agriculture">🌾 Agriculture &amp; Farming</option>
                <option value="women">👩 Women &amp; Child Welfare</option>
              </select>
            </div>

          </div>

          {/* Quick Helper Info */}
          <div className="pt-4 border-t border-govborder flex flex-wrap items-center justify-between gap-2 text-xs text-govmuted">
            <span>
              Showing Verified Schemes for: <strong className="text-navy">{currentCategoryData.categoryName}</strong>
            </span>
            <span className="font-mono text-navy font-semibold">
              {schemesList.length} Official Schemes Listed
            </span>
          </div>
        </div>

        {/* Section 2: Schemes Cards with Clickable Official Links */}
        <div className="space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-govborder pb-4">
            <h2 className="font-heading text-base sm:text-lg font-bold text-navy flex items-center space-x-2">
              <Building2 className="w-4 h-4 text-heritage-green shrink-0" />
              <span>Step 2: Official Government Schemes &amp; Direct Links</span>
            </h2>
            <span className="text-xs text-govmuted font-mono">
              Traceable .gov.in portals
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {schemesList.map((scheme) => (
              <div 
                key={scheme.id}
                className="bg-white rounded-lg border border-govborder p-8 transition-colors flex flex-col justify-between space-y-6 hover:border-navy/40 min-w-0"
              >
                {/* Header of Scheme Card */}
                <div className="space-y-2.5 min-w-0">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[11px] font-bold text-navy uppercase tracking-wider break-all sm:break-normal max-w-full">
                      {scheme.portalName}
                    </span>
                    <span className="text-[11px] font-medium text-heritage-green shrink-0">
                      Certified Portal
                    </span>
                  </div>

                  <h3 className="font-heading font-bold text-navy text-lg sm:text-xl leading-snug">
                    {scheme.name}
                  </h3>

                  <p className="text-xs text-govmuted">
                    {scheme.department}
                  </p>
                </div>

                {/* Personalized Eligibility Badge */}
                {formData.name && (
                  <div className="bg-heritage-green/10 text-heritage-green px-3.5 py-2.5 rounded-lg text-xs font-medium flex items-center space-x-2">
                    <CheckCircle2 className="w-4 h-4 text-heritage-green shrink-0" />
                    <span>
                      Eligible Citizen: <strong>{formData.name}</strong> ({formData.age ? `${formData.age} years old, ` : ''}{formData.occupation})
                    </span>
                  </div>
                )}

                {/* Benefits */}
                <div className="space-y-1 text-sm">
                  <span className="font-semibold text-navy text-xs block">
                    Assistance &amp; Key Benefit
                  </span>
                  <p className="text-charcoal-light leading-relaxed">
                    {scheme.benefits}
                  </p>
                </div>

                {/* Required Documents */}
                <div className="space-y-1 text-xs">
                  <span className="font-semibold text-navy block">
                    Standard Checklist
                  </span>
                  <p className="text-govmuted leading-relaxed">
                    {scheme.documents.join(' • ')}
                  </p>
                </div>

                {/* CLICKABLE OFFICIAL GOVERNMENT PORTAL LINK BUTTON */}
                <div className="pt-5 border-t border-govborder flex flex-col sm:flex-row items-center justify-between gap-4">
                  
                  {/* The Official Clickable URL */}
                  <a
                    href={scheme.officialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto bg-navy hover:bg-navy-light text-white px-5 py-2.5 rounded-lg text-xs sm:text-sm font-semibold inline-flex items-center justify-center space-x-2 transition cursor-pointer min-w-0 text-center"
                  >
                    <span className="truncate">Visit {scheme.portalName} Official Portal</span>
                    <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                  </a>

                  {/* Ask Sahayak */}
                  <button
                    onClick={() => {
                      setChatSchemeContext(scheme);
                      setIsNexconnChatOpen(true);
                    }}
                    className="text-sm font-semibold text-navy hover:text-saffron-dark transition cursor-pointer shrink-0"
                    title="Ask AI Mentor about this scheme"
                  >
                    Ask Sahayak →
                  </button>

                </div>

              </div>
            ))}
          </div>
        </div>

      </main>

      {/* Footer */}
      <PortalFooter />

      {/* Nexconn Live Chat Modal */}
      <NexconnChatModal
        isOpen={isNexconnChatOpen}
        onClose={() => {
          setIsNexconnChatOpen(false);
          setStartWithVoice(false);
        }}
        initialScheme={chatSchemeContext}
        startWithVoice={startWithVoice}
      />

    </div>
  );
}
