import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import TopHeader from '../components/layout/TopHeader.jsx';
import PortalFooter from '../components/layout/PortalFooter.jsx';
import NexconnChatModal from '../components/chat/NexconnChatModal.jsx';
import { getCurrentLanguage } from '../services/languageService.js';
import { 
  ShieldCheck, 
  Sparkles, 
  CheckCircle2, 
  Lock, 
  Users, 
  Compass, 
  FileText, 
  Cpu, 
  MessageSquare,
  ArrowRight,
  Landmark,
  Scale
} from 'lucide-react';

export default function AboutUsPage() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [currentLanguage, setCurrentLanguage] = useState(getCurrentLanguage());
  const [isNexconnChatOpen, setIsNexconnChatOpen] = useState(false);
  const [startWithVoice, setStartWithVoice] = useState(false);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/schemes?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  const corePillars = [
    {
      icon: Cpu,
      title: '1. Deterministic Eligibility Engine',
      subtitle: 'Zero Generative Hallucination',
      description: 'Unlike generic chatbots that guess scheme rules, Scheme Saathi evaluates verified logical criteria (age, annual income, domicile, student/farmer status, and occupation) with strict mathematical outcomes: LIKELY_MATCH, DOES_NOT_MATCH, or NEEDS_MORE_INFO.'
    },
    {
      icon: MessageSquare,
      title: '2. Nexconn Multi-Agent AI Council',
      subtitle: 'Real-Time Grounded Citizen Assistance',
      description: 'Integrated with the Nexconn Chat SDK v26.5, citizens receive coordinated guidance from 3 specialized personas: Priya Sharma (Compliance & Verification Officer), Ramesh Patel (Verified Beneficiary Mentor), and Anand Verma (Jan Seva Kendra / CSC Operator).'
    },
    {
      icon: Compass,
      title: '3. Official Source Citations',
      subtitle: 'Traceable Government Portals (.gov.in / .nic.in)',
      description: 'Every scheme includes direct links to authorized state and central portals (such as mahadbt.maharashtra.gov.in, mudra.org.in, and pmjay.gov.in) with official publication timestamps and verified issuing department metadata.'
    },
    {
      icon: Lock,
      title: '4. Ephemeral Zero-Knowledge Privacy',
      subtitle: 'Zero OTP & Zero Banking Credentials',
      description: 'Built in strict accordance with Indian citizen privacy principles. We strictly do not collect Aadhaar OTPs, bank passwords, or UPI PINs. Temporary session buffers exist in volatile RAM only with cryptographic zero-fill sweeps.'
    },
    {
      icon: Landmark,
      title: '5. Jan Seva Kendra (CSC) Locator',
      subtitle: 'Bridging the Digital Divide',
      description: 'For rural and elderly citizens facing biometric failures or lacking digital devices, Scheme Saathi provides geolocation-based discovery of nearest Common Service Centers (CSC) for offline assisted filing.'
    },
    {
      icon: Scale,
      title: '6. Anti-Fraud & Direct Benefit Transfer',
      subtitle: 'Zero Intermediary Commissions',
      description: 'Educates citizens on statutory government fees (e.g. ₹25 e-KYC statutory fee), collateral-free loan provisions under Section 4 of Mudra directives, and NPCI Aadhaar bank seeding to prevent middleman exploitation.'
    }
  ];

  const targetBeneficiaries = [
    { label: 'College Students & Youth', desc: 'MahaDBT tuition fee waivers, NSP central sector scholarships, and apprenticeship stipends.' },
    { label: 'Small Business Owners & MSMEs', desc: 'PM Mudra collateral-free loans, PMEGP capital subsidies, and PM SVANidhi micro-credit.' },
    { label: 'Farmers & Agricultural Labor', desc: 'PM-Kisan income support, Namo Shetkari Mahasanman Nidhi, and ₹1 crop insurance.' },
    { label: 'Women & Self-Help Groups (SHGs)', desc: 'Mukhyamantri Majhi Ladki Bahin Yojana, Lakhpati Didi, and Sukanya Samriddhi Yojana.' },
    { label: 'Low-Income Families & Seniors', desc: 'Ayushman Bharat PM-JAY ₹5 Lakh cashless hospital cover and MJPJAY health assurance.' }
  ];

  return (
    <div className="min-h-screen bg-alabaster flex flex-col font-sans text-charcoal">
      
      {/* 1. Header & Navigation */}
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
            Project Mission &amp; Technical Architecture
          </p>

          <h1 className="font-heading text-xl sm:text-2xl lg:text-3xl font-bold tracking-[-0.02em] text-charcoal border-l-4 border-sapphire pl-4 leading-tight">
            About Scheme Saathi
          </h1>

          <p className="text-sm text-charcoal-light leading-relaxed max-w-[65ch]">
            <strong>Scheme Saathi</strong> is a citizen-centric, AI-assisted public service discovery and eligibility evaluation platform. India hosts thousands of central and state welfare programs, yet millions of eligible citizens miss out due to information fragmentation, complex departmental jargon, and lack of verified procedural guidance.
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-4 sm:gap-8">
            <Link 
              to="/questionnaire" 
              className="inline-flex items-center space-x-1.5 text-sm font-semibold text-sapphire hover:text-sapphire-dark underline-offset-4 hover:underline transition"
            >
              <span>Apply for Schemes</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link 
              to="/schemes" 
              className="inline-flex items-center space-x-1.5 text-sm font-semibold text-sapphire hover:text-sapphire-dark underline-offset-4 hover:underline transition"
            >
              <span>Browse Schemes Directory</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* 6 Core Pillars Grid */}
        <div className="space-y-8">
          <div className="border-b border-govborder pb-4">
            <h2 className="font-heading text-xl sm:text-2xl font-bold tracking-[-0.02em] text-charcoal">
              Key Features &amp; Architectural Pillars
            </h2>
            <p className="text-sm text-govmuted mt-1.5 leading-relaxed">
              Engineered with deterministic logic, verified citations, and multi-agent coordination.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {corePillars.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <div 
                  key={idx}
                  className="bg-white p-5 sm:p-6 lg:p-8 rounded-xl border border-govborder shadow-sm transition-colors flex flex-col justify-between space-y-4 hover:border-sapphire/40 min-w-0"
                >
                  <div className="space-y-3">
                    <div className="w-10 h-10 rounded-lg bg-sapphire-soft text-sapphire flex items-center justify-center">
                      <Icon className="w-5 h-5 text-sapphire" />
                    </div>
                    <div>
                      <h3 className="font-heading font-bold text-charcoal text-lg leading-snug">{pillar.title}</h3>
                      <span className="text-xs font-semibold text-teal block mt-1">{pillar.subtitle}</span>
                    </div>
                    <p className="text-sm sm:text-base text-charcoal-light leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Target Beneficiaries */}
        <div className="bg-white p-5 sm:p-6 lg:p-8 rounded-xl border border-govborder shadow-sm space-y-6">
          <h2 className="font-heading text-xl sm:text-2xl font-bold tracking-[-0.02em] text-charcoal flex items-center space-x-2">
            <Users className="w-5 h-5 text-teal shrink-0" />
            <span>Who Scheme Saathi Serves</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 pt-2">
            {targetBeneficiaries.map((b, idx) => (
              <div key={idx} className="bg-alabaster p-4 sm:p-5 lg:p-6 rounded-xl border border-govborder space-y-2 min-w-0">
                <span className="font-heading font-bold text-sm sm:text-base text-charcoal block flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-teal shrink-0" />
                  <span>{b.label}</span>
                </span>
                <p className="text-sm text-charcoal-light leading-relaxed">
                  {b.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Legal & Neutrality Disclaimer */}
        <div className="bg-white border border-govborder shadow-sm p-8 rounded-xl text-sm sm:text-base space-y-2.5">
          <div className="flex items-center space-x-2 text-charcoal font-bold uppercase tracking-wider text-xs">
            <ShieldCheck className="w-4 h-4 text-teal" />
            <span>Public Service Transparency Note</span>
          </div>
          <p className="text-charcoal-light leading-relaxed">
            Scheme Saathi is an independent, non-governmental public assistance technology project. We do not approve, sanction, or disburse welfare funds. All statutory applications are finalized exclusively through authorized government portals (<code>.gov.in</code>, <code>.nic.in</code>, <code>maharashtra.gov.in</code>).
          </p>
        </div>

      </main>

      {/* Footer */}
      <PortalFooter />

      <NexconnChatModal
        isOpen={isNexconnChatOpen}
        onClose={() => {
          setIsNexconnChatOpen(false);
          setStartWithVoice(false);
        }}
        startWithVoice={startWithVoice}
      />

    </div>
  );
}
