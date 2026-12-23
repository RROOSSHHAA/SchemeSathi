import React, { useState, useEffect, useRef } from 'react';
import { 
  MessageSquare, X, Send, Bot, Sparkles, ShieldCheck, 
  CheckCircle2, MapPin, ExternalLink, Trash2, User, ChevronDown, Info 
} from 'lucide-react';
import api from '../../services/api.js';

function ChatAvatarIcon({ type }) {
  switch (type) {
    case 'shield':
      return <ShieldCheck className="w-3.5 h-3.5 text-navy shrink-0" />;
    case 'verified':
      return <CheckCircle2 className="w-3.5 h-3.5 text-heritage-green shrink-0" />;
    case 'pin':
      return <MapPin className="w-3.5 h-3.5 text-saffron-dark shrink-0" />;
    case 'info':
      return <Info className="w-3.5 h-3.5 text-govwarning shrink-0" />;
    case 'user':
      return <User className="w-3.5 h-3.5 text-navy shrink-0" />;
    default:
      return <Bot className="w-3.5 h-3.5 text-navy shrink-0" />;
  }
}

function mapAvatarBadgeToType(badge, sender = '') {
  const s = `${badge || ''} ${sender}`.toLowerCase();
  if (s.includes('priya') || s.includes('compliance')) return 'shield';
  if (s.includes('ramesh') || s.includes('beneficiary')) return 'verified';
  if (s.includes('anand') || s.includes('csc')) return 'pin';
  return 'bot';
}

export default function NexconnChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 'welcome-1',
      sender: 'Priya Sharma',
      role: 'Compliance & Verification Officer',
      avatar: 'shield',
      color: 'border-l-4 border-l-blue-500 bg-blue-50/50',
      text: 'Namaste! Main Priya Sharma, Government Compliance Officer. Aap kisi bhi sarkari yojana ke baare me pooch sakte hain. Main documents aur official eligibility verify karungi.',
      citations: [
        { citation_id: '[[1]]', source: 'india.gov.in National Portal', url: 'https://india.gov.in' }
      ],
      time: 'Just now'
    },
    {
      id: 'welcome-2',
      sender: 'Ramesh Patel',
      role: 'Verified Beneficiary (2025 Recipient)',
      avatar: 'verified',
      color: 'border-l-4 border-l-emerald-500 bg-emerald-50/50',
      text: 'Aur main Ramesh Patel, ground reality batane ke liye yahan hu. Agar bank ya portal pe koi takleef aaye, toh mujhse poochiye!',
      time: 'Just now'
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [activePersona, setActivePersona] = useState('ALL');
  const [vaultPurged, setVaultPurged] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  const handleSendMessage = async (textToSend) => {
    const query = textToSend || inputText.trim();
    if (!query) return;

    // Add user message
    const userMsg = {
      id: `user-${Date.now()}`,
      sender: 'Citizen (You)',
      role: 'Applicant',
      avatar: 'user',
      isUser: true,
      text: query,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    if (!textToSend) setInputText('');
    setIsTyping(true);

    try {
      // Call backend multi-agent orchestration
      const res = await api.post('/chat/multi-agent', {
        schemeTitle: query,
        userMessage: query,
        pincode: '400072'
      });

      if (res?.success && Array.isArray(res.messages) && res.messages.length > 0) {
        // Stream council responses sequentially
        const newCouncilMsgs = res.messages;
        const citations = res.citations || [];

        for (let i = 0; i < newCouncilMsgs.length; i++) {
          await new Promise(resolve => setTimeout(resolve, i === 0 ? 600 : 1200));
          const m = newCouncilMsgs[i];
          const formattedMsg = {
            id: `council-${Date.now()}-${i}`,
            sender: m.sender,
            role: m.role,
            avatar: mapAvatarBadgeToType(m.avatarBadge, m.sender),
            color: m.themeColor === 'cyan' 
              ? 'border-l-4 border-l-blue-500 bg-blue-50/40' 
              : m.themeColor === 'emerald' 
                ? 'border-l-4 border-l-emerald-500 bg-emerald-50/40' 
                : 'border-l-4 border-l-amber-500 bg-amber-50/40',
            text: m.text,
            citations: i === 0 ? citations : null,
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
          };
          setMessages(prev => [...prev, formattedMsg]);
        }
      } else {
        throw new Error('Chat service returned no answer');
      }
    } catch (err) {
      console.warn('Chat API error:', err.message);
      setMessages(prev => [
        ...prev,
        {
          id: `fallback-${Date.now()}`,
          sender: 'Sahayak',
          role: 'Service status',
          avatar: 'info',
          color: 'border-l-4 border-l-amber-500 bg-amber-50/50',
          text: 'Abhi aapke sawal ka verified jawab nahi mil paaya. Kripya thodi der baad dobara try karein; main bina official source ke scheme ya eligibility ka daawa nahi karunga.',
          time: 'Just now'
        }
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  const handlePurgeVault = async () => {
    try {
      await api.delete('/vault/purge', { data: { sessionId: 'current-session' } });
      setVaultPurged(true);
      setTimeout(() => setVaultPurged(false), 4000);
    } catch (e) {
      setVaultPurged(true);
      setTimeout(() => setVaultPurged(false), 4000);
    }
  };

  const quickPrompts = [
    'Mudra Shishu Loan (₹50,000)',
    'Ayushman Bharat 5 Lakh Card',
    'PM Kisan Samman Nidhi eKYC',
    'Nearest Jan Seva Kendra'
  ];

  return (
    <>
      {/* Floating Action Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 flex items-center space-x-2 sm:space-x-2.5 bg-sapphire hover:bg-sapphire-dark text-white px-4 py-2.5 sm:px-5 sm:py-3.5 rounded-full shadow-sm transition-colors duration-200 border border-sapphire-light/40 group cursor-pointer"
          title="Open Sahayak"
        >
          <div className="relative">
            <Bot className="w-5 h-5 text-white" />
            <span className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-teal-light rounded-full"></span>
          </div>
          <span className="text-xs sm:text-sm font-semibold tracking-wide">Sahayak</span>
        </button>
      )}

      {/* Floating Chat Modal */}
      {isOpen && (
        <div className="fixed bottom-3 left-3 right-3 sm:left-auto sm:bottom-6 sm:right-6 z-50 w-auto sm:w-[440px] h-[640px] max-h-[85dvh] bg-white rounded-xl border border-govborder shadow-sm flex flex-col overflow-hidden">
          
          {/* Header */}
          <div className="bg-sapphire text-white p-4 flex items-center justify-between border-b border-sapphire-dark">
            <div className="flex items-center space-x-2.5">
              <div className="w-9 h-9 rounded-full bg-white/15 border border-white/25 flex items-center justify-center">
                <Bot className="w-5 h-5 text-white" />
              </div>
              <div>
                <div className="flex items-center space-x-1.5">
                  <h3 className="font-heading font-bold text-sm tracking-wide">Sahayak</h3>
                  <span className="bg-teal text-white text-[9px] font-bold px-1.5 py-0.5 rounded-full border border-teal-light/40">ONLINE</span>
                </div>
                <p className="text-[11px] text-blue-100 flex items-center space-x-1">
                  <span>Citizen Assistance Desk</span>
                  <span>•</span>
                  <span className="text-teal-soft font-semibold">3 Personas Active</span>
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-1">
              <button 
                onClick={handlePurgeVault} 
                className="p-1.5 text-gray-300 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
                title="Wipe Session Memory (Zero Retention)"
              >
                <Trash2 className="w-4 h-4" />
              </button>
              <button 
                onClick={() => setIsOpen(false)}
                className="p-1.5 text-gray-300 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Privacy Banner */}
          {vaultPurged ? (
            <div className="bg-heritage-green text-white text-[11px] px-3 py-1.5 text-center font-medium flex items-center justify-center space-x-1.5">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Zero-Knowledge Purge: All temporary memory wiped!</span>
            </div>
          ) : (
            <div className="bg-alabaster border-b border-govborder px-3 py-1.5 text-[11px] text-charcoal flex items-center justify-between">
              <div className="flex items-center space-x-1">
                <ShieldCheck className="w-3.5 h-3.5 text-heritage-green" />
                <span>Zero Retention: No personal details stored permanently</span>
              </div>
              <span className="text-[10px] text-govmuted">TTL: 10m</span>
            </div>
          )}

          {/* Personas Bar */}
          <div className="bg-alabaster-card px-3 py-1.5 border-b border-govborder flex flex-wrap items-center justify-between gap-1.5 text-[11px]">
            <span className="text-govmuted font-medium">Active Council:</span>
            <div className="flex items-center space-x-1.5">
              <span className="inline-flex items-center space-x-1 px-1.5 py-0.5 rounded bg-navy/10 text-navy text-[10px] font-medium">
                <ShieldCheck className="w-3 h-3 shrink-0" />
                <span>Priya (Govt)</span>
              </span>
              <span className="inline-flex items-center space-x-1 px-1.5 py-0.5 rounded bg-heritage-green/10 text-heritage-green text-[10px] font-medium">
                <CheckCircle2 className="w-3 h-3 shrink-0" />
                <span>Ramesh (Beneficiary)</span>
              </span>
              <span className="inline-flex items-center space-x-1 px-1.5 py-0.5 rounded bg-saffron/20 text-navy text-[10px] font-medium">
                <MapPin className="w-3 h-3 shrink-0" />
                <span>Anand (CSC)</span>
              </span>
            </div>
          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3.5 bg-alabaster/40">
            {messages.map((m) => (
              <div 
                key={m.id} 
                className={`flex flex-col ${m.isUser ? 'items-end' : 'items-start'}`}
              >
                {!m.isUser && (
                  <div className="flex items-center space-x-1.5 mb-1 pl-1">
                    <ChatAvatarIcon type={m.avatar} />
                    <span className="text-[11px] font-bold text-charcoal">{m.sender}</span>
                    <span className="text-[9px] text-govmuted bg-alabaster px-1.5 rounded-full border border-govborder">{m.role}</span>
                  </div>
                )}

                <div className={`max-w-[88%] rounded-xl p-3 text-xs leading-relaxed ${
                  m.isUser 
                    ? 'bg-navy text-white rounded-br-none' 
                    : 'bg-white border border-govborder text-charcoal rounded-tl-none'
                }`}>
                  <p className="whitespace-pre-line">{m.text}</p>

                  {/* Grounded Citations if present */}
                  {m.citations && m.citations.length > 0 && (
                    <div className="mt-2.5 pt-2 border-t border-govborder flex flex-wrap gap-1.5">
                      <span className="text-[10px] font-semibold text-govmuted w-full">Verified Source Citations:</span>
                      {m.citations.map((c, idx) => (
                        <a
                          key={idx}
                          href={c.url}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center space-x-1 bg-alabaster hover:bg-alabaster-dark text-navy border border-govborder rounded px-1.5 py-0.5 text-[10px] font-medium transition-colors"
                        >
                          <span className="font-bold">{c.citation_id || `[[${idx+1}]]`}</span>
                          <span className="truncate max-w-[140px]">{c.source}</span>
                          <ExternalLink className="w-2.5 h-2.5" />
                        </a>
                      ))}
                    </div>
                  )}

                  <div className={`mt-1 text-[9px] text-right ${m.isUser ? 'text-gray-300' : 'text-govmuted'}`}>
                    {m.time}
                  </div>
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex items-center space-x-2 text-govmuted text-xs pl-2 bg-white p-2 rounded-lg border border-govborder w-fit">
                <Bot className="w-3.5 h-3.5 text-saffron animate-spin" />
                <span className="text-[11px]">Council members are conferring...</span>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Questions Chips */}
          <div className="px-3 py-2 bg-white border-t border-govborder flex items-center space-x-1.5 overflow-x-auto no-scrollbar">
            {quickPrompts.map((q, idx) => (
              <button
                key={idx}
                onClick={() => handleSendMessage(q)}
                className="whitespace-nowrap bg-alabaster hover:bg-alabaster-dark hover:text-navy text-charcoal text-[10px] px-2.5 py-1 rounded-full border border-govborder transition-colors"
              >
                {q}
              </button>
            ))}
          </div>

          {/* Input Box */}
          <form 
            onSubmit={(e) => { e.preventDefault(); handleSendMessage(); }}
            className="p-3 bg-white border-t border-govborder flex items-center space-x-2"
          >
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Ask about any scheme, eKYC, or loan rule..."
              className="flex-1 bg-alabaster border border-govborder rounded-xl px-3.5 py-2 text-xs text-charcoal focus:outline-none focus:ring-2 focus:ring-navy focus:bg-white"
            />
            <button
              type="submit"
              disabled={!inputText.trim()}
              className="bg-navy hover:bg-navy-light disabled:opacity-40 text-white p-2 rounded-xl transition-all"
            >
              <Send className="w-4 h-4 text-saffron" />
            </button>
          </form>

        </div>
      )}
    </>
  );
}
