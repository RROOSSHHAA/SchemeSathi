import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import TopHeader from '../components/layout/TopHeader.jsx';
import PortalFooter from '../components/layout/PortalFooter.jsx';
import NexconnChatModal from '../components/chat/NexconnChatModal.jsx';
import { getCurrentLanguage } from '../services/languageService.js';
import { 
  ExternalLink, 
  CheckCircle2, 
  FileText, 
  ShieldCheck, 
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

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 lg:py-20 flex-1 w-full space-y-12 sm:space-y-16">
        
        {/* Open-Canvas Header */}
        <div className="pb-8 sm:pb-10 lg:pb-12 border-b border-govborder space-y-4 sm:space-y-5">
          <p className="text-xs font-bold text-teal uppercase tracking-widest">
            Official Government Scheme Application Portal
          </p>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <h1 className="font-heading text-xl sm:text-2xl lg:text-3xl font-bold tracking-[-0.02em] text-charcoal border-l-4 border-sapphire pl-4">
              Apply for Welfare Schemes
            </h1>
            <button
              onClick={() => {
                setChatSchemeContext(null);
                setIsNexconnChatOpen(true);
              }}
              className="w-full sm:w-auto px-5 py-2.5 bg-sapphire hover:bg-sapphire-dark text-white text-sm font-semibold rounded-xl shadow-sm flex items-center justify-center space-x-2 transition cursor-pointer shrink-0 sm:self-auto"
            >
              <MessageSquare className="w-4 h-4 text-white" />
              <span>Live Sahayak Desk</span>
            </button>
          </div>
          <p className="text-sm text-charcoal-light max-w-[60ch] leading-relaxed">
            Enter your details, select your welfare category (Education, Loans, Healthcare, Farmers, Women), and access official government portals directly.
          </p>
        </div>

        {/* Section 1: Form Inputs */}
        <div className="space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-govborder pb-4">
            <h2 className="font-heading text-xl sm:text-2xl font-bold tracking-[-0.02em] text-charcoal">
              Step 1: Enter Citizen Details &amp; Choose &quot;Scheme For&quot;
            </h2>
            <span className="text-xs text-teal bg-teal-soft border border-teal/25 px-3 py-1 rounded-full font-semibold flex items-center space-x-1">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Zero Aadhaar OTP / Bank PIN Collected</span>
            </span>
          </div>

          <div className="bg-white p-5 sm:p-6 lg:p-8 rounded-xl border border-govborder shadow-sm space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            
            {/* Name */}
            <div>
              <label className="block text-xs font-semibold text-charcoal mb-2">
                Full Name
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => handleInputChange('name', e.target.value)}
                placeholder="e.g. Sharwari Narvekar"
                className="w-full bg-alabaster border border-govborder rounded-lg px-3.5 py-2.5 text-sm text-charcoal placeholder-govmuted focus:outline-hidden focus:ring-2 focus:ring-sapphire focus:border-sapphire"
              />
            </div>

            {/* Age */}
            <div>
              <label className="block text-xs font-semibold text-charcoal mb-2">
                Age
              </label>
              <input
                type="number"
                min="1"
                max="120"
                value={formData.age}
                onChange={(e) => handleInputChange('age', e.target.value)}
                placeholder="e.g. 21"
                className="w-full bg-alabaster border border-govborder rounded-lg px-3.5 py-2.5 text-sm text-charcoal placeholder-govmuted focus:outline-hidden focus:ring-2 focus:ring-sapphire focus:border-sapphire"
              />
            </div>

            {/* Occupation */}
            <div>
              <label className="block text-xs font-semibold text-charcoal mb-2">
                Occupation
              </label>
              <select
                value={formData.occupation}
                onChange={(e) => handleInputChange('occupation', e.target.value)}
                className="w-full bg-alabaster border border-govborder rounded-lg px-3.5 py-2.5 text-sm text-charcoal focus:outline-hidden focus:ring-2 focus:ring-sapphire focus:border-sapphire"
              >
                <option value="Student">Student</option>
                <option value="Small Business Owner">Small Business / Trader</option>
                <option value="Farmer">Farmer</option>
                <option value="Hospitality / Worker">Hospitality &amp; Healthcare Worker</option>
                <option value="Salaried Employee">Salaried / Private Employee</option>
                <option value="Homemaker">Homemaker / Self-Help Group</option>
                <option value="Daily Wage Labor">Daily Wage Labor</option>
                <option value="Unemployed">Seeking Job / Unemployed</option>
              </select>
            </div>

            {/* Scheme For (Dropdown) */}
            <div>
              <label className="block text-xs font-semibold text-charcoal mb-2">
                Scheme For
              </label>
              <select
                value={formData.schemeCategory}
                onChange={(e) => handleInputChange('schemeCategory', e.target.value)}
                className="w-full bg-white border border-sapphire font-semibold text-sapphire rounded-lg px-3.5 py-2.5 text-sm focus:outline-hidden focus:ring-2 focus:ring-sapphire"
              >
                <option value="education">Education &amp; Scholarships</option>
                <option value="loan">Loan, MSME &amp; Business</option>
                <option value="hospitality">Hospitality &amp; Healthcare</option>
                <option value="agriculture">Agriculture &amp; Farming</option>
                <option value="women">Women &amp; Child Welfare</option>
              </select>
            </div>

          </div>

            {/* Quick Helper Info */}
            <div className="pt-4 border-t border-govborder flex flex-wrap items-center justify-between gap-2 text-xs text-govmuted">
              <span>
                Showing Verified Schemes for: <strong className="text-charcoal">{currentCategoryData.categoryName}</strong>
              </span>
              <span className="font-mono text-teal font-semibold bg-teal-soft border border-teal/25 px-2.5 py-0.5 rounded-full">
                {schemesList.length} Official Schemes Listed
              </span>
            </div>
          </div>
        </div>

        {/* Section 2: Schemes Cards with Clickable Official Links */}
        <div className="space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-govborder pb-4">
            <h2 className="font-heading text-xl sm:text-2xl font-bold tracking-[-0.02em] text-charcoal">
              Step 2: Official Government Schemes &amp; Direct Links
            </h2>
            <span className="text-xs text-govmuted font-mono">
              Traceable .gov.in portals
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {schemesList.map((scheme) => (
              <div 
                key={scheme.id}
                className="bg-white rounded-xl border border-govborder shadow-sm p-5 sm:p-6 lg:p-8 transition-colors flex flex-col justify-between space-y-5 sm:space-y-6 hover:border-sapphire/40 min-w-0"
              >
                {/* Header of Scheme Card */}
                <div className="space-y-2.5 min-w-0">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[11px] font-bold text-sapphire uppercase tracking-wider break-all sm:break-normal max-w-full">
                      {scheme.portalName}
                    </span>
                    <span className="text-[11px] font-semibold text-teal bg-teal-soft border border-teal/25 px-2.5 py-0.5 rounded-full shrink-0">
                      Certified Portal
                    </span>
                  </div>

                  <h3 className="font-heading font-bold text-charcoal text-lg sm:text-xl leading-snug">
                    {scheme.name}
                  </h3>

                  <p className="text-xs text-govmuted">
                    {scheme.department}
                  </p>
                </div>

                {/* Personalized Eligibility Badge */}
                {formData.name && (
                  <div className="bg-teal-soft border border-teal/25 text-teal px-3.5 py-2.5 rounded-lg text-xs font-medium flex items-center space-x-2">
                    <CheckCircle2 className="w-4 h-4 text-teal shrink-0" />
                    <span>
                      Eligible Citizen: <strong>{formData.name}</strong> ({formData.age ? `${formData.age} years old, ` : ''}{formData.occupation})
                    </span>
                  </div>
                )}

                {/* Benefits */}
                <div className="space-y-1 text-sm">
                  <span className="font-semibold text-charcoal text-xs block">
                    Assistance &amp; Key Benefit
                  </span>
                  <p className="text-charcoal-light leading-relaxed">
                    {scheme.benefits}
                  </p>
                </div>

                {/* Required Documents */}
                <div className="space-y-1 text-xs">
                  <span className="font-semibold text-charcoal block">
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
                    className="w-full sm:w-auto bg-sapphire hover:bg-sapphire-dark text-white px-5 py-2.5 rounded-xl shadow-sm text-xs sm:text-sm font-semibold inline-flex items-center justify-center space-x-2 transition cursor-pointer min-w-0 text-center"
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
                    className="text-sm font-semibold text-sapphire hover:text-sapphire-dark transition cursor-pointer shrink-0"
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
