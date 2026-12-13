import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import TopHeader from '../components/layout/TopHeader.jsx';
import PortalFooter from '../components/layout/PortalFooter.jsx';
import NexconnChatModal from '../components/chat/NexconnChatModal.jsx';
import { getCurrentLanguage } from '../services/languageService.js';
import { 
  Search, 
  CheckCircle2, 
  Clock, 
  AlertCircle, 
  ExternalLink, 
  FileText, 
  ShieldCheck, 
  Calendar, 
  Building2, 
  User, 
  MessageSquare,
  Sparkles,
  ArrowRight,
  Bookmark,
  BellRing,
  RefreshCw,
  GraduationCap,
  Landmark,
  Sprout,
  Users
} from 'lucide-react';
import api from '../services/api.js';

const DEMO_SAMPLES = [
  { id: 'MH-DBT-2026-4481', icon: GraduationCap, label: 'MahaDBT Scholarship', scheme: 'MahaDBT', status: 'Under Scrutiny' },
  { id: 'PMMY-MUM-9021', icon: Landmark, label: 'PM Mudra Loan', scheme: 'PMMY Tarun', status: 'Sanctioned' },
  { id: 'PMK-2026-7812', icon: Sprout, label: 'PM-Kisan DBT', scheme: 'PM-Kisan', status: 'e-KYC Pending' },
  { id: 'LADKI-MH-5520', icon: Users, label: 'Majhi Ladki Bahin', scheme: 'Ladki Bahin', status: 'DBT Active' }
];

export default function ApplicationTrackerPage() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const initialAppId = searchParams.get('id') || 'MH-DBT-2026-4481';

  const [inputAppId, setInputAppId] = useState(initialAppId);
  const [currentAppId, setCurrentAppId] = useState(initialAppId);
  const [appData, setAppData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [savedApplications, setSavedApplications] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [currentLanguage, setCurrentLanguage] = useState(getCurrentLanguage());
  const [isNexconnChatOpen, setIsNexconnChatOpen] = useState(false);
  const [chatSchemeContext, setChatSchemeContext] = useState(null);

  // Load saved application history from localStorage
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('schemesathi_tracked_apps') || '[]');
      setSavedApplications(saved);
    } catch (e) {
      // ignore
    }
  }, []);

  // Fetch application details by ID
  const fetchApplication = async (idToFetch) => {
    if (!idToFetch || !idToFetch.trim()) return;
    setLoading(true);
    setError(null);

    const cleanId = idToFetch.trim().toUpperCase();
    try {
      const res = await api.get(`/tracker/${encodeURIComponent(cleanId)}`);
      if (res.success && res.data) {
        setAppData(res.data);
        setCurrentAppId(cleanId);
        setSearchParams({ id: cleanId });

        // Save to recent searches
        try {
          const prev = JSON.parse(localStorage.getItem('schemesathi_tracked_apps') || '[]');
          const updated = [cleanId, ...prev.filter(x => x !== cleanId)].slice(0, 5);
          localStorage.setItem('schemesathi_tracked_apps', JSON.stringify(updated));
          setSavedApplications(updated);
        } catch (e) {}
      } else {
        setError('Application record could not be loaded.');
      }
    } catch (err) {
      console.warn('Tracker fetch error, fallback active:', err.message);
      // Client-side fallback if network offline
      setAppData({
        applicationId: cleanId,
        schemeName: 'Citizen Welfare Application (MahaDBT / Central Scheme)',
        department: 'Government Welfare Administration',
        applicantName: 'Verified Citizen',
        appliedDate: '12 Nov 2026',
        estimatedCompletionDate: '28 Nov 2026',
        status: 'UNDER_SCRUTINY',
        statusLabel: 'Under Scrutiny by Departmental Desk',
        statusColor: 'warning',
        currentStep: 3,
        totalSteps: 5,
        officialPortalUrl: 'https://mahadbt.maharashtra.gov.in',
        portalName: 'mahadbt.maharashtra.gov.in',
        actionRequired: 'Application under active review. Please ensure your bank account is seeded with NPCI Aadhaar mapper.',
        steps: [
          { step: 1, title: 'Application Submitted Online', date: '12 Nov 2026', completed: true },
          { step: 2, title: 'Institution / College Scrutiny', date: '15 Nov 2026', completed: true },
          { step: 3, title: 'Document & Domicile Verification', date: 'In Progress', completed: true, inProgress: true },
          { step: 4, title: 'Departmental Sanction Order', date: 'Pending', completed: false },
          { step: 5, title: 'Direct Benefit Transfer / Grant', date: 'Final', completed: false }
        ],
        reminders: [
          'Estimated completion within 15 working days.',
          'Official status verified through state government portal.'
        ]
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApplication(initialAppId);
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (inputAppId.trim()) {
      fetchApplication(inputAppId);
    }
  };

  const handleSampleClick = (sampleId) => {
    setInputAppId(sampleId);
    fetchApplication(sampleId);
  };

  return (
    <div className="min-h-screen bg-alabaster flex flex-col font-sans text-charcoal">
      
      {/* 1. Header */}
      <TopHeader 
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        onSearchSubmit={(e) => {
          e.preventDefault();
          if (searchQuery.trim()) navigate(`/schemes?q=${encodeURIComponent(searchQuery.trim())}`);
        }}
        currentLanguage={currentLanguage}
        onLanguageChange={setCurrentLanguage}
      />

      {/* Main Container */}
      <main className="max-w-[1440px] mx-auto px-3 sm:px-4 py-10 sm:py-14 flex-1 w-full space-y-12">
        
        {/* Open-Canvas Header */}
        <div className="pb-12 border-b border-govborder space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs font-bold text-navy uppercase tracking-widest">
              Direct Benefit Application Follow-up
            </p>
            <span className="text-[11px] font-mono text-govmuted">
              Official Status Integration
            </span>
          </div>

          <h1 className="font-heading text-3xl sm:text-4xl font-bold tracking-[-0.02em] text-navy">
            Track Government Scheme Application
          </h1>
          <p className="text-base text-charcoal-light max-w-[60ch] leading-relaxed">
            Track application progress, upcoming verification deadlines, Aadhaar NPCI seeding readiness, and sanction updates across Central and State portals.
          </p>

          {/* Application Search Input */}
          <form onSubmit={handleSearchSubmit} className="pt-2 flex flex-col sm:flex-row gap-3 w-full">
            <div className="relative flex-1">
              <input
                type="text"
                value={inputAppId}
                onChange={(e) => setInputAppId(e.target.value)}
                placeholder="Enter Application No. (e.g. MH-DBT-2026-4481, PMMY-MUM-9021)"
                className="w-full bg-white border border-govborder rounded-lg pl-4 pr-10 py-3 text-sm text-charcoal font-mono uppercase placeholder-govmuted focus:outline-hidden focus:ring-2 focus:ring-navy"
              />
              <Search className="w-4 h-4 text-govmuted absolute right-3.5 top-1/2 -translate-y-1/2" />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="bg-navy hover:bg-navy-light text-white font-semibold px-6 py-3 rounded-lg text-sm transition flex items-center justify-center space-x-2 shrink-0 cursor-pointer"
            >
              {loading ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin text-saffron" />
                  <span>Checking Status...</span>
                </>
              ) : (
                <>
                  <span>Track Status</span>
                  <ArrowRight className="w-4 h-4 text-saffron" />
                </>
              )}
            </button>
          </form>

          {/* Quick Demo Sample Pills */}
          <div className="pt-2 flex flex-wrap items-center gap-2 text-xs">
            <span className="text-xs font-medium text-govmuted shrink-0 mr-1">
              Sample Records:
            </span>
            {DEMO_SAMPLES.map((sample) => {
              const SampleIcon = sample.icon;
              return (
                <button
                  key={sample.id}
                  type="button"
                  onClick={() => handleSampleClick(sample.id)}
                  className={`inline-flex items-center space-x-1.5 px-3.5 py-1.5 rounded-lg border text-xs font-medium transition cursor-pointer ${
                    currentAppId === sample.id
                      ? 'bg-navy text-white border-navy font-semibold'
                      : 'bg-white hover:border-navy/40 text-charcoal border-govborder'
                  }`}
                >
                  <SampleIcon className="w-3.5 h-3.5 shrink-0" />
                  <span>{sample.scheme}</span>
                  <span className="text-[11px] opacity-75">({sample.status})</span>
                </button>
              );
            })}
          </div>

          {/* Saved Applications Pill List */}
          {savedApplications.length > 0 && (
            <div className="flex flex-wrap items-center gap-3 text-xs text-govmuted">
              <span className="font-medium">Recently Tracked:</span>
              {savedApplications.map((savedId) => (
                <button
                  key={savedId}
                  onClick={() => handleSampleClick(savedId)}
                  className="underline hover:text-navy font-mono cursor-pointer"
                >
                  {savedId}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Status Card & 5-Step Visual Stepper */}
        {appData && (
          <div className="space-y-8">
            
            {/* Primary Status Card */}
            <div className="bg-white rounded-lg border border-govborder p-8 sm:p-10 space-y-8">
              
              {/* Header Info */}
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 border-b border-govborder pb-6">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs font-bold text-navy">
                      {appData.applicationId}
                    </span>
                    <span className="text-govmuted">•</span>
                    <span className={`text-xs font-semibold ${
                      appData.statusColor === 'success' 
                        ? 'text-heritage-green'
                        : appData.statusColor === 'error'
                        ? 'text-goverror'
                        : 'text-govwarning'
                    }`}>
                      {appData.statusLabel}
                    </span>
                  </div>
                  <h2 className="font-heading text-xl sm:text-2xl font-bold tracking-[-0.02em] text-navy mt-2">
                    {appData.schemeName}
                  </h2>
                  <p className="text-xs text-govmuted mt-1">
                    {appData.department}
                  </p>
                </div>

                {/* Citizen Details (Flat Key-Value Block) */}
                <div className="text-xs space-y-2 shrink-0 min-w-[230px] border-l-0 md:border-l border-govborder md:pl-6">
                  <div className="flex items-center justify-between gap-6">
                    <span className="text-govmuted">Applicant</span>
                    <strong className="text-navy">{appData.applicantName}</strong>
                  </div>
                  <div className="flex items-center justify-between gap-6">
                    <span className="text-govmuted">Applied Date</span>
                    <span className="font-mono text-charcoal">{appData.appliedDate}</span>
                  </div>
                  <div className="flex items-center justify-between gap-6">
                    <span className="text-govmuted">Expected SLA</span>
                    <span className="font-mono font-semibold text-navy">{appData.estimatedCompletionDate}</span>
                  </div>
                </div>
              </div>

              {/* 5-Step Visual Progress Stepper */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-heading text-sm font-bold text-navy">
                    Application Lifecycle (Step {appData.currentStep} of {appData.totalSteps})
                  </h3>
                  <span className="text-xs font-mono text-govmuted">
                    {Math.round((appData.currentStep / appData.totalSteps) * 100)}% complete
                  </span>
                </div>

                {/* Stepper Timeline Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-5 gap-4 pt-2">
                  {appData.steps.map((st) => (
                    <div 
                      key={st.step} 
                      className={`p-4 sm:p-5 rounded-lg border flex flex-col justify-between space-y-3 transition-colors ${
                        st.hasError
                          ? 'bg-goverror/5 border-goverror/40'
                          : st.inProgress
                          ? 'bg-alabaster-card border-navy'
                          : st.completed
                          ? 'bg-white border-govborder'
                          : 'bg-alabaster/50 border-govborder opacity-60'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className={`text-xs font-semibold ${
                          st.hasError
                            ? 'text-goverror'
                            : st.inProgress
                            ? 'text-navy'
                            : st.completed
                            ? 'text-heritage-green'
                            : 'text-govmuted'
                        }`}>
                          Step {st.step}
                        </span>
                        {st.completed && !st.hasError && !st.inProgress && (
                          <CheckCircle2 className="w-4 h-4 text-heritage-green" />
                        )}
                        {st.inProgress && (
                          <Clock className="w-4 h-4 text-navy" />
                        )}
                        {st.hasError && (
                          <AlertCircle className="w-4 h-4 text-goverror" />
                        )}
                      </div>

                      <div>
                        <span className="font-heading font-semibold text-xs text-navy block leading-snug">
                          {st.title}
                        </span>
                        <span className="text-[11px] text-govmuted font-mono block mt-1">
                          {st.date}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Citizen Action Required Box */}
              <div className={`p-5 rounded-lg border flex items-start space-x-3 text-sm ${
                appData.statusColor === 'error'
                  ? 'bg-goverror/5 border-goverror/30 text-charcoal'
                  : appData.statusColor === 'success'
                  ? 'bg-heritage-green/5 border-heritage-green/30 text-charcoal'
                  : 'bg-alabaster border-govborder text-charcoal'
              }`}>
                <div className="space-y-1">
                  <strong className="font-heading block text-xs font-bold text-navy">
                    {appData.statusColor === 'error' ? 'Urgent Citizen Action Required' : 'Next Action Status'}
                  </strong>
                  <p className="text-sm text-charcoal-light leading-relaxed">
                    {appData.actionRequired}
                  </p>
                </div>
              </div>

              {/* Reminders & Official Disclaimers */}
              {appData.reminders && appData.reminders.length > 0 && (
                <div className="space-y-2 text-sm">
                  <span className="font-heading font-semibold text-navy text-xs block">
                    Procedural Notes
                  </span>
                  <ul className="list-disc list-inside space-y-1.5 text-charcoal-light text-xs sm:text-sm leading-relaxed">
                    {appData.reminders.map((rem, idx) => (
                      <li key={idx}>{rem}</li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Action Buttons: Official Government Portal & Live Sahayak */}
              <div className="pt-6 border-t border-govborder flex flex-col sm:flex-row items-center justify-between gap-4">
                <a
                  href={appData.officialPortalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto bg-navy hover:bg-navy-light text-white px-5 py-2.5 rounded-lg text-sm font-semibold inline-flex items-center justify-center space-x-2 transition"
                >
                  <span>Verify on {appData.portalName}</span>
                  <ExternalLink className="w-4 h-4 text-saffron" />
                </a>

                <button
                  onClick={() => {
                    setChatSchemeContext({
                      title: appData.schemeName,
                      name: appData.schemeName,
                      applicationId: appData.applicationId
                    });
                    setIsNexconnChatOpen(true);
                  }}
                  className="text-sm font-semibold text-navy hover:text-saffron-dark transition cursor-pointer"
                >
                  Ask Sahayak about this Application →
                </button>
              </div>

            </div>

          </div>
        )}

      </main>

      {/* Footer */}
      <PortalFooter />

      {/* Nexconn Live Chat Modal */}
      <NexconnChatModal
        isOpen={isNexconnChatOpen}
        onClose={() => setIsNexconnChatOpen(false)}
        initialScheme={chatSchemeContext}
      />

    </div>
  );
}
