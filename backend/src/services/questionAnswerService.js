import { searchQuestionWithYouCom } from './youService.js';
import { getNearestCSCCenters, searchQuestionWithSerpApi } from './serpService.js';
import {
  enrichResultsWithWebResearch,
  extractStructuredSignals,
  searchDuckDuckGoOfficial
} from './webResearchService.js';
import { FALLBACK_SCHEMES } from './demoShield.js';

const STOP_WORDS = new Set([
  'a', 'an', 'and', 'are', 'as', 'at', 'about', 'for', 'from', 'has', 'have', 'he',
  'hey', 'how', 'in', 'info', 'information', 'is', 'it', 'me', 'my', 'of', 'on', 'or',
  'please', 'tell', 'the', 'to', 'was', 'what', 'when', 'where', 'which', 'who', 'why', 'with',
  'kya', 'koi', 'hai', 'ki', 'ka', 'ke', 'ko', 'mein', 'mujhe', 'liye', 'chahiye',
  'batao', 'bataiye', 'bataye', 'kare', 'karein', 'karu', 'kaise', 'kese', 'aai', 'aayi', 'aaya',
  'milega', 'milegi', 'banwaye', 'banane', 'banao', 'sarkari', 'details', 'detail', 'hota', 'hoti',
  'baare', 'bare', 'aap', 'sakte', 'sakta', 'ho', 'hain',
  'scheme', 'schemes', 'yojana', 'yojanas'
]);

const RESEARCH_CACHE = new Map();
const RESEARCH_CACHE_TTL_MS = 5 * 60 * 1000;

const TERM_GROUPS = [
  ['new', 'newly', 'latest', 'recent', 'recently', 'launch', 'launched', 'announce', 'announced', 'introduce', 'introduced', 'naya', 'nayi', 'naye'],
  ['scheme', 'schemes', 'yojana', 'yojanas', 'programme', 'program', 'initiative', 'initiatives'],
  ['farmer', 'farmers', 'agriculture', 'krishi', 'kheti', 'fasal'],
  ['ghar', 'awas', 'housing', 'home', 'makan', 'pmay'],
  ['mahila', 'women', 'woman', 'female', 'ladki', 'ladaki', 'ladli', 'behna', 'bahin', 'girl', 'didi', 'shg'],
  ['padhai', 'student', 'students', 'scholarship', 'scholarships', 'education', 'college', 'fees', 'vidyarthi', 'nsp', 'mahadbt'],
  ['loan', 'loans', 'credit', 'mudra', 'pmmy', 'msme', 'business', 'dukaan', 'enterprise', 'karz', 'pmegp'],
  ['health', 'hospital', 'ayushman', 'pmjay', 'medical', 'ilaj', 'bimari', 'swasthya', 'insurance', 'mjpjay'],
  ['pension', 'senior', 'vriddha', 'apy', 'atal', 'retirement'],
  ['vendor', 'svanidhi', 'thela', 'hawker', 'street'],
  ['bijli', 'solar', 'surya', 'electricity', 'rooftop'],
  ['document', 'documents', 'kagaz', 'eligibility', 'criteria', 'apply', 'benefit', 'benefits']
];

const TERM_ALIASES = new Map(
  TERM_GROUPS.flatMap(group => group.map(term => [term, group]))
);

function cleanQuestionForSearch(question) {
  return (question || '')
    .replace(/[\/|]+/g, ' ')
    .replace(/[?!.,]+/g, ' ')
    .trim()
    .replace(/\s+/g, ' ')
    .slice(0, 400);
}

const HINGLISH_SEARCH_NOISE = new Set([
  'kya', 'koi', 'hai', 'he', 'ki', 'ka', 'ke', 'ko', 'mein', 'me', 'mujhe', 'liye', 'chahiye',
  'batao', 'bataiye', 'bataye', 'kare', 'karein', 'karu', 'kaise', 'kese', 'aai', 'aayi', 'aaya',
  'milega', 'milegi', 'banwaye', 'banane', 'banao', 'baare', 'bare', 'aap', 'sakte', 'sakta',
  'ho', 'hain', 'please', 'tell', 'about', 'can', 'you'
]);

function stripHinglishNoiseForSearch(question) {
  const cleaned = cleanQuestionForSearch(question);
  const tokens = cleaned
    .split(/\s+/)
    .filter(tok => tok && !HINGLISH_SEARCH_NOISE.has(tok.toLowerCase()));
  return (tokens.length ? tokens.join(' ') : cleaned).slice(0, 300);
}

export function buildGovernmentSearchQuery(question, intent) {
  const currentYear = new Date().getFullYear();
  const normalizedQuestion = cleanQuestionForSearch(question);
  const searchCore = stripHinglishNoiseForSearch(question);
  const lower = normalizedQuestion.toLowerCase();

  if (intent === 'NEW_SCHEMES') {
    return `${searchCore} newly launched recently announced government schemes India ${currentYear} site:pib.gov.in OR site:gov.in OR site:nic.in`;
  }

  if (intent === 'SCHEME_MUDRA') {
    return `${searchCore} Pradhan Mantri Mudra Yojana PMMY eligibility documents benefits site:mudra.org.in OR site:jansamarth.in OR site:gov.in`;
  }

  if (intent === 'SCHEME_SOLAR') {
    return `${searchCore} PM Surya Ghar Muft Bijli Yojana eligibility subsidy apply site:gov.in OR site:nic.in`;
  }

  if (intent === 'SCHEME_PMKISAN' && !/\bpm.?kisan\b/i.test(lower)) {
    return `PM Kisan Samman Nidhi farmer welfare scheme India eligibility benefits documents site:gov.in OR site:nic.in`;
  }

  if (intent === 'SCHEME_HOUSING' && !/\bpmay|awas\b/i.test(lower)) {
    return `Pradhan Mantri Awas Yojana PMAY housing scheme India eligibility benefits documents site:gov.in OR site:nic.in`;
  }

  if (intent === 'SCHEME_AYUSHMAN' && !/\bayushman|pm.?jay\b/i.test(lower)) {
    return `Ayushman Bharat PM-JAY health insurance scheme India eligibility benefits documents site:gov.in OR site:nic.in`;
  }

  if (intent === 'SCHEME_WOMEN' && /\b(mahila|women|woman)\b/i.test(lower) && !/\bladki|ladaki|ladli|lakhpati|sukanya\b/i.test(lower)) {
    return `Mukhyamantri Majhi Ladki Bahin Lakhpati Didi Sukanya Samriddhi women scheme India site:gov.in OR site:nic.in`;
  }

  if (intent === 'SCHEME_WOMEN' && /\b(ladki|ladaki|ladli|bahin|behna)\b/i.test(lower)) {
    const hasLadki = /\b(ladki|ladaki|bahin|maharashtra)\b/i.test(lower);
    const hasLadli = /\b(ladli|behna|madhya pradesh|\bmp\b)\b/i.test(lower);
    if (hasLadki && hasLadli) {
      return `("Majhi Ladki Bahin" OR "Ladli Behna") Yojana eligibility documents benefits site:gov.in OR site:nic.in`;
    }
    if (hasLadli && !hasLadki) {
      return `"Ladli Behna Yojana" Madhya Pradesh eligibility documents benefits site:gov.in OR site:nic.in`;
    }
    return `"Majhi Ladki Bahin Yojana" Maharashtra eligibility documents benefits site:gov.in OR site:nic.in`;
  }

  if (intent === 'SCHEME_SCHOLARSHIP' && /\b(padhai|student)\b/i.test(lower) && !/\bmahadbt|nsp|aicte|vidya\b/i.test(lower)) {
    return `${searchCore} National Scholarship Portal NSP MahaDBT eligibility documents site:gov.in OR site:nic.in`;
  }

  return `${searchCore} eligibility benefits documents site:gov.in OR site:nic.in`;
}

export function buildBroadFallbackQuery(question, intent) {
  const currentYear = new Date().getFullYear();
  const searchCore = stripHinglishNoiseForSearch(question);

  if (intent === 'NEW_SCHEMES') {
    return `new central government welfare schemes launched India ${currentYear} site:pib.gov.in OR site:myscheme.gov.in`;
  }
  if (intent === 'SCHEME_PMKISAN') {
    return `PM Kisan Samman Nidhi PMFBY farmer scheme India site:myscheme.gov.in OR site:gov.in`;
  }
  if (intent === 'SCHEME_WOMEN') {
    if (/\bladli\b/i.test(searchCore) && !/\bladki|ladaki\b/i.test(searchCore)) {
      return `Mukhyamantri Ladli Behna Yojana MP site:myscheme.gov.in OR site:gov.in`;
    }
    if (/\bladki|ladaki|bahin\b/i.test(searchCore)) {
      return `Mukhyamantri Majhi Ladki Bahin Yojana Maharashtra site:myscheme.gov.in OR site:gov.in`;
    }
    return `Lakhpati Didi Majhi Ladki Bahin Sukanya Samriddhi site:myscheme.gov.in OR site:gov.in`;
  }
  if (intent === 'SCHEME_MUDRA') {
    return `PM Mudra Yojana PMMY loan eligibility documents site:mudra.org.in OR site:myscheme.gov.in OR site:gov.in`;
  }
  if (intent === 'SCHEME_SOLAR') {
    return `PM Surya Ghar Muft Bijli Yojana subsidy apply site:pmsuryaghar.gov.in OR site:myscheme.gov.in OR site:gov.in`;
  }
  return `${searchCore} government scheme India site:myscheme.gov.in OR site:gov.in OR site:org.in`;
}

export async function collectQuestionEvidence(
  question,
  intent,
  providers = {
    youcom: searchQuestionWithYouCom,
    serpapi: searchQuestionWithSerpApi
  }
) {
  const searchQuery = buildGovernmentSearchQuery(question, intent);
  const providerEntries = Object.entries(providers);
  const settledResults = await Promise.allSettled(
    providerEntries.map(([, search]) => Promise.resolve().then(() => search(searchQuery)))
  );
  const sourceStatus = {};
  const resultsByUrl = new Map();

  settledResults.forEach((settled, index) => {
    const [providerName] = providerEntries[index];

    if (settled.status === 'rejected') {
      sourceStatus[providerName] = 'error';
      console.warn(`${providerName} government search failed:`, settled.reason?.message || 'Unknown error');
      return;
    }

    const response = settled.value;
    if (!response?.configured) {
      sourceStatus[providerName] = 'unconfigured';
      return;
    }

    const providerResults = Array.isArray(response.results) ? response.results : [];
    sourceStatus[providerName] = providerResults.length ? 'ok' : 'no_results';

    for (const result of providerResults) {
      const key = result.url?.replace(/\/+$/, '').toLowerCase();
      if (!key || resultsByUrl.has(key)) continue;
      resultsByUrl.set(key, result);
    }
  });

  return {
    results: [...resultsByUrl.values()],
    sourceStatus
  };
}

function getQuestionTerms(question) {
  const terms = new Set(
    (question.toLowerCase().match(/[\p{L}\p{N}]+/gu) || [])
      .filter(term => term.length > 2 && !STOP_WORDS.has(term))
      .map(normalizeTerm)
  );

  // Broad Hinglish "kisan" query without specific "PM Kisan" identifiers can match farmer schemes too
  if (
    terms.has('kisan') &&
    !/\b(pm.?kisan|samman|installment|status|ekyc|e-kyc)\b/i.test(question)
  ) {
    terms.add('farmer');
  }

  return terms;
}

function normalizeTerm(term) {
  if (term.length > 4 && term.endsWith('ies')) return `${term.slice(0, -3)}y`;
  if (term.length > 4 && term.endsWith('s')) return term.slice(0, -1);
  return term;
}

function getTerms(text) {
  return new Set((String(text || '').toLowerCase().match(/[\p{L}\p{N}]+/gu) || []).map(normalizeTerm));
}

function includesQuestionTerm(contentTerms, term) {
  const aliases = TERM_ALIASES.get(term) || [term];
  return aliases.some(alias => contentTerms.has(normalizeTerm(alias)));
}

function hasRecentSchemeSignal(result) {
  const searchTerms = getTerms(`${result.title} ${result.snippet} ${result.date || ''}`);
  const currentYear = new Date().getFullYear();
  const recentYear = new Set([String(currentYear), String(currentYear - 1)]);

  return includesQuestionTerm(searchTerms, 'new') ||
    [...searchTerms].some(term => recentYear.has(term));
}

function rankResults(question, results, intent) {
  const questionTerms = getQuestionTerms(question);

  return results
    .map((result, index) => {
      const titleTerms = getTerms(result.title);
      const contentTerms = getTerms(`${result.snippet} ${result.url}`);
      const score = [...questionTerms].reduce(
        (total, term) => total +
          (includesQuestionTerm(titleTerms, term) ? 3 : 0) +
          (includesQuestionTerm(contentTerms, term) ? 1 : 0),
        0
      );

      return { result, index, score };
    })
    .filter(item =>
      (questionTerms.size === 0 || item.score > 0) &&
      (intent !== 'NEW_SCHEMES' || hasRecentSchemeSignal(item.result))
    )
    .sort((left, right) => right.score - left.score || left.index - right.index)
    .slice(0, 4)
    .map(item => item.result);
}

export function buildQuestionAnswer(question, evidence, intent = 'GENERAL_QUERY') {
  const relevantResults = rankResults(question, evidence.results || [], intent);
  if (!relevantResults.length) {
    const statuses = Object.values(evidence.sourceStatus || {});
    const allUnconfigured = statuses.length > 0 && statuses.every(status => status === 'unconfigured');
    const anyError = statuses.includes('error');
    const searchCompleted = statuses.some(status => status === 'ok' || status === 'no_results');

    let text = intent === 'NEW_SCHEMES'
      ? 'Available official search results mein koi aisi nayi ya haal hi mein announced yojana verify nahi hui jise main confirmed new scheme keh sakun. General scheme directory ko nayi scheme nahi maanunga; apna state ya category batakar poochhein.'
      : 'Official sources par is sawal ka relevant jawab nahi mila. Main bina source ke andaza nahi lagaunga; scheme ka naam ya apna state batakar dobara poochhein.';
    if (allUnconfigured) {
      text = 'Live official search abhi configure nahi hai, isliye main verified jawab nahi de sakta. Backend mein You.com aur SerpAPI credentials configure karne honge.';
    } else if (anyError && !searchCompleted) {
      text = 'Live official search sources se abhi data nahi mil paaya. Thodi der baad dobara try karein; main bina source ke jawab nahi banaunga.';
    } else if (anyError) {
      text += '\n\nEk search source unavailable tha, isliye results limited ho sakte hain.';
    }

    return { text, citations: [] };
  }

  const citations = relevantResults.map((result, index) => ({
    citation_id: `[[${index + 1}]]`,
    source: result.source,
    url: result.url,
    snippet: result.snippet
  }));
  const answerItems = relevantResults.map((result) =>
    `• ${result.title}\n${result.snippet || 'Official source par poori jaankari dekhein.'}`
  );
  const statuses = Object.values(evidence.sourceStatus || {});
  const hasUnavailableSource = statuses.some(status => status === 'error' || status === 'unconfigured');
  const availabilityNote = hasUnavailableSource
    ? '\n\nNote: Kuch search sources unavailable the; yeh jawab available official results par based hai.'
    : '';

  return {
    text: `Official sources se relevant jaankari:\n\n${answerItems.join('\n\n')}\n\nEligibility, dates aur benefits ko source page par verify karein.${availabilityNote}`,
    citations
  };
}

function findVerifiedKnowledgeFallback(question, intent) {
  const lower = (question || '').toLowerCase();
  const keywordMap = [
    { key: 'MUDRA_SHISHU', match: /mudra|pmmy|shishu|tarun|kishor/i },
    { key: 'AYUSHMAN_BHARAT', match: /ayushman|pm.?jay|health|hospital|ilaj/i },
    { key: 'PM_KISAN', match: /kisan|farmer|kheti/i },
    { key: 'PM_SVANIDHI', match: /svanidhi|vendor|hawker|thela/i },
    { key: 'STANDUP_INDIA', match: /stand.?up india/i },
    { key: 'LAKHPATI_DIDI', match: /lakhpati|didi|shg/i },
    { key: 'POST_MATRIC_SCHOLARSHIP', match: /scholarship|mahadbt|nsp|student|padhai/i },
    { key: 'SUKANYA_SAMRIDDHI', match: /sukanya|ssy/i }
  ];

  const intentFallback = {
    SCHEME_MUDRA: 'MUDRA_SHISHU',
    SCHEME_AYUSHMAN: 'AYUSHMAN_BHARAT',
    SCHEME_PMKISAN: 'PM_KISAN',
    SCHEME_SVANIDHI: 'PM_SVANIDHI',
    SCHEME_SCHOLARSHIP: 'POST_MATRIC_SCHOLARSHIP'
  };

  const matchedCode =
    keywordMap.find(item => item.match.test(lower))?.key ||
    intentFallback[intent];

  if (!matchedCode) return null;
  return FALLBACK_SCHEMES.find(s => s.code === matchedCode) || null;
}

function uniqueItems(items, limit = 4) {
  const seen = new Set();
  const out = [];
  for (const item of items) {
    const clean = String(item || '').trim();
    if (!clean) continue;
    const key = clean.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(clean);
    if (out.length >= limit) break;
  }
  return out;
}

function buildSynthesizedPrimaryText(question, enrichedResults, intent, fallbackScheme = null) {
  if (!enrichedResults.length && fallbackScheme) {
    return [
      `Verified Scheme Reference: ${fallbackScheme.title} (${fallbackScheme.ministry})`,
      `• Key Benefit: ${fallbackScheme.max_benefit_amount} — ${fallbackScheme.benefit_summary}`,
      `• Basic Eligibility: Age ${fallbackScheme.min_age}–${fallbackScheme.max_age} years` +
        (fallbackScheme.max_income_limit ? `, Family Income ≤ ₹${Number(fallbackScheme.max_income_limit).toLocaleString('en-IN')}` : ''),
      `• Official Portal: ${fallbackScheme.official_portal_url}`,
      `Note: Live search se abhi extra results nahi mile; yeh jaankari SchemeSathi ke verified registry par based hai.`
    ].join('\n\n');
  }

  const allBenefits = [];
  const allEligibility = [];
  const allDocuments = [];
  const allApplySteps = [];
  const highlights = [];

  for (const item of enrichedResults) {
    const pageSignals = item.pageResearch?.signals;
    const snippetSignals = extractStructuredSignals(`${item.title}. ${item.snippet}`);
    const cleanTitle =
      (item.title && item.title.replace(/[:|\-\s]+$/g, '').length >= 8)
        ? item.title.replace(/[:|\-\s]+$/g, '').trim()
        : (item.pageResearch?.title || item.title);

    if (item.snippet) {
      highlights.push(`• ${cleanTitle} (${item.source})\n  ${item.snippet}`);
    } else if (item.pageResearch?.description) {
      highlights.push(`• ${cleanTitle} (${item.source})\n  ${item.pageResearch.description}`);
    } else {
      highlights.push(`• ${cleanTitle} (${item.source})`);
    }

    if (pageSignals) {
      allBenefits.push(...pageSignals.benefits);
      allEligibility.push(...pageSignals.eligibility);
      allDocuments.push(...pageSignals.documents);
      allApplySteps.push(...pageSignals.applySteps);
    }
    allBenefits.push(...snippetSignals.benefits);
    allEligibility.push(...snippetSignals.eligibility);
    allDocuments.push(...snippetSignals.documents);
    allApplySteps.push(...snippetSignals.applySteps);
  }

  const benefitsList = uniqueItems(allBenefits, 3);
  const eligibilityList = uniqueItems(allEligibility, 3);
  const docsList = uniqueItems(allDocuments, 8);
  const applyList = uniqueItems(allApplySteps, 2);

  const sections = [];
  sections.push(`Official Web Research (${enrichedResults.length} verified sources):\n\n${highlights.join('\n\n')}`);

  if (benefitsList.length) {
    sections.push(`Key Benefits & Details:\n${benefitsList.map(b => `• ${b}`).join('\n')}`);
  }
  if (eligibilityList.length) {
    sections.push(`Eligibility Indicators:\n${eligibilityList.map(e => `• ${e}`).join('\n')}`);
  }
  if (docsList.length) {
    sections.push(`Commonly Required Documents:\n• ${docsList.join(', ')}`);
  }
  if (applyList.length) {
    sections.push(`Application / Portal Notes:\n${applyList.map(a => `• ${a}`).join('\n')}`);
  }

  if (intent !== 'NEW_SCHEMES') {
    sections.push('Exact eligibility, deadlines aur form submission ke liye neeche diye official portal links check karein.');
  }

  return sections.join('\n\n');
}

function buildBeneficiaryTip(intent, enrichedResults) {
  if (intent === 'SCHEME_MUDRA' || intent === 'BENEFICIARY_EXPERIENCE') {
    return 'Ground Reality Tip: PM Mudra (up to ₹10–20 Lakh) aur SVANidhi collateral-free hain — agar bank manager collateral ya guarantor maange, toh Reserve Bank / Mudra guidelines dikha kar JanSamarth (jansamarth.in) par online application submit karein aur kisi agent ko commission na dein.';
  }
  if (intent === 'SCHEME_PMKISAN') {
    return 'Ground Reality Tip: Installment atakne ka sabse bada reason e-KYC aur NPCI bank Aadhaar seeding mismatch hota hai. Apne bank branch me "NPCI Aadhaar Mapper Seeding" zaroor confirm karwayein aur 7/12 land record par naam Aadhaar jaisa exact match hona chahiye.';
  }
  if (intent === 'SCHEME_WOMEN') {
    return 'Ground Reality Tip: DBT scheme (jaise Ladki Bahin / Lakhpati Didi) me paisa seedhe Aadhaar-seeded bank account me aata hai. Joint account ke bajay single Aadhaar-seeded savings account use karein aur domicile/income certificate QR-verified rakhein.';
  }
  if (intent === 'SCHEME_SCHOLARSHIP') {
    return 'Ground Reality Tip: Scholarship apply karne ke turant baad apne college nodal officer se institute verification complete karwayein, kyunki aadhe applications college scrutiny pending hone ki wajah se atak jaate hain.';
  }
  if (intent === 'SCHEME_AYUSHMAN') {
    return 'Ground Reality Tip: Empaneled hospital me admit hone par Ayushman Mitra desk par apna Golden Card aur Aadhaar dikhayein — cashless treatment ke liye kisi middleman ya extra registration fee ki zaroorat nahi hoti.';
  }
  const topSource = enrichedResults[0]?.source || 'official portal';
  return `Ground Reality Tip: Apply karne se pehle apne Aadhaar, bank passbook (NPCI seeded) aur mobile number ka naam spelling exact match kar lein, aur sirf verified portal (${topSource}) ya Jan Seva Kendra par hi form bharein.`;
}

function buildCscTip(intent, cscCenters = []) {
  if (cscCenters.length > 0) {
    const list = cscCenters
      .slice(0, 3)
      .map(c => `• ${c.name} (${c.distance}) — ${c.address} | ${c.operating_hours}`)
      .join('\n');
    return `Nearest Jan Seva Kendra (CSC) Centres:\n${list}\n\nNote: Biometric e-KYC ke liye statutory fee ₹25–₹30 hoti hai; original Aadhaar aur mobile saath le jayein.`;
  }

  if (intent === 'LOCATION_CSC') {
    return 'CSC Helpdesk Guide: Kisi bhi nazdeeki Jan Seva Kendra (CSC) par jaakar Aadhaar biometric e-KYC, Golden Card print, ya online portal registration karwa sakte hain. Biometric e-KYC ka sarkari shulk lagbhag ₹25–₹30 hai.';
  }

  return 'CSC Offline Assistance: Agar Aadhaar OTP nahi aa raha ya fingerprint scan fail ho raha ho, toh nazdeeki Jan Seva Kendra (CSC) par IRIS/biometric authentication se form bharwaya ja sakta hai. Application receipt aur tracking ID zaroor lein.';
}

export async function researchQuestionAndBuildCouncil(question, intent, options = {}) {
  const { pincode = '400072', district = 'Mumbai', schemeTitle = '' } = options;

  // Handle CSC location queries directly with Google Maps / DemoShield CSC centers
  if (intent === 'LOCATION_CSC') {
    const centers = await getNearestCSCCenters(`${district} ${pincode}`.trim());
    const cscMessage = buildCscTip(intent, centers);
    const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    return {
      intent,
      sourceStatus: { serpapi: 'ok' },
      citations: [
        { citation_id: '[[1]]', source: 'csc.gov.in', url: 'https://csc.gov.in', snippet: 'Common Service Centres (CSC) Official Portal' }
      ],
      messages: [
        {
          id: `msg-${Date.now()}-1`,
          sender: 'Anand Verma',
          role: 'Jan Seva Kendra (CSC) Lead',
          avatarBadge: '📍 CSC Desk',
          themeColor: 'amber',
          timestamp: now,
          text: cscMessage
        },
        {
          id: `msg-${Date.now()}-2`,
          sender: 'Priya Sharma',
          role: 'Compliance & Verification Officer',
          avatarBadge: '🛡️ Officer',
          themeColor: 'cyan',
          timestamp: now,
          text: 'CSC center jaane se pehle original Aadhaar card, bank passbook, aur Aadhaar-linked mobile phone saath le jayein. Statutory e-KYC receipt zaroor maangein.'
        },
        {
          id: `msg-${Date.now()}-3`,
          sender: 'Ramesh Patel',
          role: 'Verified Beneficiary Mentor',
          avatarBadge: '✅ Mentor',
          themeColor: 'emerald',
          timestamp: now,
          text: 'Agar ek CSC center par biometric server slow ho, toh subah 10 baje se pehle visit karein aur extra agent commission bilkul na dein.'
        }
      ]
    };
  }

  // Only use schemeTitle for short, topic-less follow-up queries ("documents?", "eligibility?")
  const meaningfulTerms = [...getQuestionTerms(question)].filter(
    t => !['document', 'eligibility', 'apply', 'benefit', 'detail', 'rule', 'status', 'form', 'fee', 'online'].includes(t)
  );
  const hasOwnTopic = meaningfulTerms.length > 0 || /\b(yojana|scheme|card|pension|loan|bima|scholarship|kisan|mahila|student|awas|ghar|solar|bijli|vishwakarma|ujjwala|eshram|e-shram|ration|skill|startup|nrega|mgnrega|beti|matru|atal|sukanya|mudra|ayushman|svanidhi|new|nayi|latest)\b/i.test(question);
  const isHardcodedMudraDefault = /^pm mudra yojana$/i.test((schemeTitle || '').trim());
  const effectiveQuery = !hasOwnTopic && schemeTitle && schemeTitle.trim() && !isHardcodedMudraDefault
    ? `${schemeTitle.trim()} ${question}`
    : question;

  const cacheKey = `${intent}::${effectiveQuery.toLowerCase().trim()}`;
  const cached = RESEARCH_CACHE.get(cacheKey);
  if (cached && Date.now() - cached.ts < RESEARCH_CACHE_TTL_MS) {
    return {
      ...cached.payload,
      messages: cached.payload.messages.map((m, i) => ({
        ...m,
        id: `msg-${Date.now()}-${i + 1}`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }))
    };
  }

  // 1. Primary search (You.com + SerpAPI)
  let evidence = await collectQuestionEvidence(effectiveQuery, intent);
  let relevantResults = rankResults(effectiveQuery, evidence.results || [], intent);

  // 2. Broad fallback search (SerpAPI without strict site: + DuckDuckGo official) if primary found nothing
  if (!relevantResults.length) {
    const fallbackQuery = buildBroadFallbackQuery(effectiveQuery, intent);
    const fallbackProviders = {
      serpapi_broad: async () => searchQuestionWithSerpApi(fallbackQuery),
      duckduckgo: async () => searchDuckDuckGoOfficial(`${fallbackQuery} site:gov.in OR site:nic.in OR site:myscheme.gov.in`)
    };
    const fallbackEvidence = await collectQuestionEvidence(effectiveQuery, intent, fallbackProviders);
    const mergedResults = new Map();
    for (const r of [...(evidence.results || []), ...(fallbackEvidence.results || [])]) {
      const k = r.url?.replace(/\/+$/, '').toLowerCase();
      if (k && !mergedResults.has(k)) mergedResults.set(k, r);
    }
    evidence = {
      results: [...mergedResults.values()],
      sourceStatus: { ...evidence.sourceStatus, ...fallbackEvidence.sourceStatus }
    };
    relevantResults = rankResults(effectiveQuery, evidence.results, intent);
  }

  // 3. Live webpage fetching & research on top official results
  const enrichedResults = await enrichResultsWithWebResearch(relevantResults);
  const fallbackScheme = !enrichedResults.length ? findVerifiedKnowledgeFallback(effectiveQuery, intent) : null;

  const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  if (!enrichedResults.length && !fallbackScheme) {
    const answer = buildQuestionAnswer(effectiveQuery, evidence, intent);
    return {
      intent,
      sourceStatus: evidence.sourceStatus,
      citations: answer.citations,
      messages: [
        {
          id: `msg-${Date.now()}-1`,
          sender: 'Priya Sharma',
          role: 'Compliance & Verification Officer',
          avatarBadge: '🛡️ Officer',
          themeColor: 'cyan',
          timestamp: now,
          text: answer.text
        }
      ]
    };
  }

  const citations = enrichedResults.length
    ? enrichedResults.map((result, index) => ({
        citation_id: `[[${index + 1}]]`,
        source: result.source,
        url: result.url,
        snippet: result.snippet || result.pageResearch?.description || ''
      }))
    : [
        {
          citation_id: '[[1]]',
          source: fallbackScheme.official_portal_url.replace(/^https?:\/\//, ''),
          url: fallbackScheme.official_portal_url,
          snippet: fallbackScheme.benefit_summary
        }
      ];

  const primaryText = buildSynthesizedPrimaryText(effectiveQuery, enrichedResults, intent, fallbackScheme);
  const beneficiaryTip = buildBeneficiaryTip(intent, enrichedResults);
  const cscTip = buildCscTip(intent);

  const payload = {
    intent,
    sourceStatus: evidence.sourceStatus,
    citations,
    messages: [
      {
        id: `msg-${Date.now()}-1`,
        sender: 'Priya Sharma',
        role: 'Compliance & Verification Officer',
        avatarBadge: '🛡️ Officer',
        themeColor: 'cyan',
        timestamp: now,
        text: primaryText
      },
      {
        id: `msg-${Date.now()}-2`,
        sender: 'Ramesh Patel',
        role: 'Verified Beneficiary Mentor',
        avatarBadge: '✅ Mentor',
        themeColor: 'emerald',
        timestamp: now,
        text: beneficiaryTip
      },
      {
        id: `msg-${Date.now()}-3`,
        sender: 'Anand Verma',
        role: 'Jan Seva Kendra (CSC) Lead',
        avatarBadge: '📍 CSC Desk',
        themeColor: 'amber',
        timestamp: now,
        text: cscTip
      }
    ]
  };

  if (RESEARCH_CACHE.size > 100) {
    const oldestKey = RESEARCH_CACHE.keys().next().value;
    if (oldestKey) RESEARCH_CACHE.delete(oldestKey);
  }
  RESEARCH_CACHE.set(cacheKey, { ts: Date.now(), payload });

  return payload;
}
