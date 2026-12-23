import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import TopHeader from '../components/layout/TopHeader.jsx';
import PortalFooter from '../components/layout/PortalFooter.jsx';
import NexconnChatModal from '../components/chat/NexconnChatModal.jsx';
import { getCurrentLanguage } from '../services/languageService.js';
import { 
  FileText, 
  ExternalLink, 
  ShieldCheck, 
  CheckCircle2, 
  Sparkles, 
  Building2, 
  Clock, 
  AlertCircle,
  MessageSquare,
  HelpCircle,
  FileCheck2,
  Landmark
} from 'lucide-react';

const DOCUMENT_CATEGORIES = [
  {
    categoryTitle: '1. Identity & Domicile Documents',
    categoryDesc: 'Mandatory proof of citizen residency, age, and individual identity.',
    documents: [
      {
        name: 'Aadhaar Card',
        importance: 'Primary UIDAI digital identity mandatory for 99% of welfare schemes.',
        issuingAuthority: 'Unique Identification Authority of India (UIDAI)',
        howToGet: 'Official Portal: uidai.gov.in or any authorized Aadhaar Seva Kendra / Bank branch.',
        validity: 'Lifetime (Biometric update recommended every 10 years).',
        crucialTip: 'Ensure your active mobile number is linked to Aadhaar for receiving OTP e-KYC.'
      },
      {
        name: 'Maharashtra Domicile Certificate',
        importance: 'Proof of continuous residence in Maharashtra (required for MahaDBT scholarships, Ladki Bahin, etc.).',
        issuingAuthority: 'Revenue Department / Tahsildar Office',
        howToGet: 'Apply online on Aaple Sarkar: aaplesarkar.mahaonline.gov.in or nearest CSC Setu Kendra.',
        validity: 'Lifetime once verified.',
        crucialTip: 'Requires 10-15 years proof of residence (e.g. ration card, school leaving certificate, electricity bill).'
      },
      {
        name: 'Ration Card (Yellow / Orange / White / AAY)',
        importance: 'Determines priority poverty categorization for Ayushman Bharat, MJPJAY, food subsidies, and PDS.',
        issuingAuthority: 'Food, Civil Supplies and Consumer Protection Department, Maharashtra',
        howToGet: 'District Supply Office / Tahsil Supply Office or rcms.mahafood.gov.in',
        validity: 'Perpetual until family member addition / deletion.',
        crucialTip: 'Yellow & Orange ration card holders receive automatic ₹5 Lakh cashless hospital cover under MJPJAY.'
      },
      {
        name: 'Voter ID (EPIC)',
        importance: 'Standard age and photo identity proof issued by Election Commission.',
        issuingAuthority: 'Election Commission of India (ECI)',
        howToGet: 'voters.eci.gov.in or National Voters’ Services Portal.',
        validity: 'Lifetime.',
        crucialTip: 'Can be fetched digitally in seconds via DigiLocker.'
      }
    ]
  },
  {
    categoryTitle: '2. Income & Financial Proofs',
    categoryDesc: 'Certificates establishing economic eligibility and direct benefit bank seeding.',
    documents: [
      {
        name: 'Annual Income Certificate',
        importance: 'Mandatory for tuition fee waivers, EWS quota, social pensions, and interest subsidies.',
        issuingAuthority: 'Sub-Divisional Officer (SDO) / Tahsildar with Digital QR Code',
        howToGet: 'Aaple Sarkar portal (aaplesarkar.mahaonline.gov.in) or CSC Kendra.',
        validity: 'Valid for 1 or 3 financial years as indicated on certificate.',
        crucialTip: 'Must declare all household income sources (salary, agriculture, business). Avoid outdated certificates.'
      },
      {
        name: 'Bank Passbook with Active NPCI Aadhaar Seeding',
        importance: 'Crucial for direct DBT cash transfers (PM-Kisan, Ladki Bahin, MahaDBT scholarships).',
        issuingAuthority: 'Any Nationalized / Scheduled Commercial Bank',
        howToGet: 'Visit your home bank branch and submit the "NPCI Aadhaar Seeding Consent Form".',
        validity: 'Active account.',
        crucialTip: 'Having Aadhaar linked is NOT enough; ensure "NPCI Mapper Seeding" is active to prevent payment failure.'
      },
      {
        name: 'Non-Creamy Layer (NCL) Certificate',
        importance: 'Required for OBC, VJNT, and SBC category candidates to claim fee reimbursement and reservation.',
        issuingAuthority: 'Sub-Divisional Officer (SDO) / Tahsildar',
        howToGet: 'Aaple Sarkar portal or Tahsil office.',
        validity: 'Valid for 3 Financial Years.',
        crucialTip: 'Annual family gross income must be below ₹8,00,000 for the preceding 3 consecutive years.'
      }
    ]
  },
  {
    categoryTitle: '3. Category & Social Justice Documents',
    categoryDesc: 'Affirmative action verification for backward, tribal, and special categories.',
    documents: [
      {
        name: 'Caste Certificate',
        importance: 'Certifies membership in SC, ST, VJNT, OBC, or SBC communities.',
        issuingAuthority: 'Competent Authority / Sub-Divisional Officer (SDO)',
        howToGet: 'Aaple Sarkar Portal or District Social Welfare Department.',
        validity: 'Lifetime.',
        crucialTip: 'Requires genealogy and pre-1967/pre-1961 historical documentary evidence.'
      },
      {
        name: 'Caste Validity Certificate',
        importance: 'Mandatory in Maharashtra for claiming reserved category scholarship benefits and college admissions.',
        issuingAuthority: 'Divisional Caste Scrutiny Committee (CCVIS / BARTI)',
        howToGet: 'Online application via ccvis.mahaonline.gov.in',
        validity: 'Lifetime.',
        crucialTip: 'Apply immediately upon Class 12 completion to avoid last-minute scholarship rejection.'
      },
      {
        name: 'EWS Certificate',
        importance: '10% quota and educational fee concessions for General category citizens with income ≤ ₹8 Lakhs.',
        issuingAuthority: 'Tahsildar / Competent Revenue Officer',
        howToGet: 'Aaple Sarkar or Tahsildar Office.',
        validity: 'Valid for current financial year.',
        crucialTip: 'Applicable only to candidates not covered under SC/ST/OBC quotas.'
      }
    ]
  },
  {
    categoryTitle: '4. Agriculture & Land Records',
    categoryDesc: 'Landholder proofs required for PM-Kisan, Namo Shetkari, and Crop Insurance.',
    documents: [
      {
        name: '7/12 Land Record (Digital Satbara Utara)',
        importance: 'Proof of cultivable landholding in Maharashtra required for PM-Kisan, Namo Shetkari, and PMFBY.',
        issuingAuthority: 'Revenue Department, Government of Maharashtra (Mahabhumi)',
        howToGet: 'Official Digital Portal: digital712.mahabhumi.gov.in or Talathi office.',
        validity: 'Requires digitally signed version (valid indefinitely unless crop/ownership changes).',
        crucialTip: 'Ensure landholder name matches character-for-character with Aadhaar card.'
      },
      {
        name: '8-A Land Extract',
        importance: 'Summary of all landholdings of a farmer family across a specific village.',
        issuingAuthority: 'Talathi / Revenue Department (Mahabhumi)',
        howToGet: 'digital712.mahabhumi.gov.in',
        validity: 'Updated annually.',
        crucialTip: 'Essential for consolidating farmer holdings when applying for tractor and drip irrigation subsidies.'
      },
      {
        name: 'Crop Sowing Proof / e-Pik Pahani',
        importance: 'Self-reporting of sown crops on digital portal required for claim settlement under PM Fasal Bima.',
        issuingAuthority: 'Mobile App: e-Pik Pahani Project',
        howToGet: 'Submit geotagged crop photo through official e-Pik Pahani Android app within 30 days of sowing.',
        validity: 'Per agricultural season (Kharif / Rabi).',
        crucialTip: 'Must be completed before deadline to be eligible for ₹1 crop insurance compensation.'
      }
    ]
  },
  {
    categoryTitle: '5. Business & Self-Employment Proofs',
    categoryDesc: 'Micro-enterprise and street vendor certifications for collateral-free loans.',
    documents: [
      {
        name: 'Udyam Registration Certificate',
        importance: 'Government MSME certification required for PM Mudra, PMEGP, and interest subsidies.',
        issuingAuthority: 'Ministry of Micro, Small and Medium Enterprises (MSME), GoI',
        howToGet: '100% Free & Online: udyamregistration.gov.in (Beware of fake private portals charging fees!).',
        validity: 'Lifetime with dynamic turnover updates.',
        crucialTip: 'Official registration is completely FREE. Never pay private agents for Udyam.'
      },
      {
        name: 'Certificate of Vending / Letter of Recommendation (LOR)',
        importance: 'Required for urban street vendors to receive ₹10,000 to ₹50,000 micro-credit under PM SVANidhi.',
        issuingAuthority: 'Municipal Corporation / Urban Local Body (ULB)',
        howToGet: 'Town Vending Committee (TVC) or Municipal Ward Office.',
        validity: 'Periodically renewed by Municipal authority.',
        crucialTip: 'If your name is in the municipal survey list, you can download the Letter of Recommendation directly.'
      }
    ]
  }
];

export default function DocumentsPage() {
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

  return (
    <div className="min-h-screen bg-alabaster flex flex-col font-sans text-charcoal">
      
      {/* 1. Header */}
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
            Standard Verification Manual
          </p>
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <h1 className="font-heading text-xl sm:text-2xl lg:text-3xl font-bold tracking-[-0.02em] text-charcoal border-l-4 border-sapphire pl-4">
              Documents Required for Government Schemes
            </h1>
            <div className="flex flex-wrap items-center gap-3 shrink-0 self-start lg:self-auto w-full sm:w-auto">
              <a 
                href="https://www.digilocker.gov.in"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2.5 bg-white hover:bg-alabaster-dark border border-govborder text-charcoal rounded-xl shadow-sm text-sm font-semibold inline-flex items-center space-x-1.5 transition"
              >
                <span>DigiLocker Portal</span>
                <ExternalLink className="w-3.5 h-3.5 text-sapphire" />
              </a>
              <button
                onClick={() => setIsNexconnChatOpen(true)}
                className="px-5 py-2.5 bg-sapphire hover:bg-sapphire-dark text-white rounded-xl shadow-sm text-sm font-semibold inline-flex items-center space-x-1.5 transition cursor-pointer"
              >
                <MessageSquare className="w-3.5 h-3.5 text-white" />
                <span>Ask Document Sahayak</span>
              </button>
            </div>
          </div>
          <p className="text-sm text-charcoal-light max-w-[60ch] leading-relaxed">
            Complete reference directory of essential identification, income, category, land, and business certificates required across Central and Maharashtra welfare schemes.
          </p>
        </div>

        {/* Categories of Documents */}
        <div className="space-y-16">
          {DOCUMENT_CATEGORIES.map((cat, idx) => (
            <section key={idx} className="space-y-6">
              <div className="border-b border-govborder pb-4">
                <h2 className="font-heading text-xl sm:text-2xl font-bold tracking-[-0.02em] text-charcoal">
                  {cat.categoryTitle}
                </h2>
                <p className="text-sm text-govmuted mt-1.5">
                  {cat.categoryDesc}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
                {cat.documents.map((doc, dIdx) => (
                  <div 
                    key={dIdx}
                    className="bg-white rounded-xl border border-govborder shadow-sm p-5 sm:p-6 lg:p-8 transition-colors flex flex-col justify-between space-y-5 hover:border-sapphire/40 min-w-0"
                  >
                    <div className="space-y-2.5">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-heading font-bold text-charcoal text-base sm:text-lg leading-snug">
                          {doc.name}
                        </h3>
                        <span className="text-[11px] font-semibold text-teal bg-teal-soft border border-teal/25 px-2.5 py-0.5 rounded-full shrink-0">
                          Verified Format
                        </span>
                      </div>

                      <p className="text-sm text-charcoal-light leading-relaxed">
                        {doc.importance}
                      </p>
                    </div>

                    {/* Metadata Specs */}
                    <div className="space-y-2.5 bg-alabaster p-4 rounded-xl border border-govborder text-sm">
                      <div>
                        <span className="font-semibold text-charcoal text-xs block">
                          Issuing Authority
                        </span>
                        <span className="text-charcoal-light text-sm">{doc.issuingAuthority}</span>
                      </div>

                      <div>
                        <span className="font-semibold text-charcoal text-xs block">
                          How to Obtain
                        </span>
                        <span className="text-charcoal-light font-mono text-xs break-all sm:break-words">{doc.howToGet}</span>
                      </div>
                    </div>

                    {/* Crucial Tip */}
                    <div className="pt-4 border-t border-govborder text-xs text-charcoal-light flex items-start space-x-2">
                      <AlertCircle className="w-4 h-4 text-sapphire shrink-0 mt-0.5" />
                      <span className="leading-relaxed"><strong className="text-charcoal">Key Tip:</strong> {doc.crucialTip}</span>
                    </div>

                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>

        {/* Official Portals for Document Services */}
        <div className="bg-white p-5 sm:p-6 lg:p-8 rounded-xl border border-govborder shadow-sm space-y-6">
          <h2 className="font-heading text-lg sm:text-xl font-bold tracking-[-0.02em] text-charcoal flex items-center space-x-2">
            <Building2 className="w-5 h-5 text-teal shrink-0" />
            <span>Authorized Portals to Apply for Certificates in Maharashtra &amp; India</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 text-sm pt-1">
            <a 
              href="https://aaplesarkar.mahaonline.gov.in"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-alabaster p-5 rounded-xl border border-govborder hover:border-navy/40 flex items-center justify-between transition"
            >
              <div>
                <strong className="font-heading text-navy block">Aaple Sarkar Portal</strong>
                <span className="text-xs text-govmuted mt-1 block">Income, Domicile, Caste Certificates</span>
              </div>
              <ExternalLink className="w-4 h-4 text-navy shrink-0 ml-2" />
            </a>

            <a 
              href="https://digital712.mahabhumi.gov.in"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-alabaster p-5 rounded-xl border border-govborder hover:border-navy/40 flex items-center justify-between transition"
            >
              <div>
                <strong className="font-heading text-navy block">Mahabhumi (Digital 7/12)</strong>
                <span className="text-xs text-govmuted mt-1 block">Digital Satbara &amp; 8A Land Records</span>
              </div>
              <ExternalLink className="w-4 h-4 text-navy shrink-0 ml-2" />
            </a>

            <a 
              href="https://udyamregistration.gov.in"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-alabaster p-5 rounded-xl border border-govborder hover:border-navy/40 flex items-center justify-between transition"
            >
              <div>
                <strong className="font-heading text-navy block">Udyam MSME Portal</strong>
                <span className="text-xs text-govmuted mt-1 block">100% Free MSME Certificate</span>
              </div>
              <ExternalLink className="w-4 h-4 text-navy shrink-0 ml-2" />
            </a>
          </div>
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
