import axios from 'axios';
import { getOfficialHost, normalizeOfficialSearchResult } from './officialSources.js';

const DOCUMENT_PATTERNS = [
  { label: 'Aadhaar Card', pattern: /\baadhaa?r\b/i },
  { label: 'PAN Card', pattern: /\bpan\s*card\b|\bpan\b/i },
  { label: 'Ration Card', pattern: /\bration\s*card\b/i },
  { label: 'Income Certificate', pattern: /\bincome\s*(certificate|proof)\b/i },
  { label: 'Domicile / Residence Certificate', pattern: /\b(domicile|residence)\s*(certificate|proof)\b/i },
  { label: 'Caste / Category Certificate', pattern: /\b(caste|category)\s*certificate\b/i },
  { label: 'Bank Passbook / Account Details (NPCI Aadhaar-seeded)', pattern: /\b(bank\s*(passbook|account|statement)|ifsc)\b/i },
  { label: 'Udyam / Business Registration', pattern: /\b(udyam|business\s*(proof|registration)|shop\s*act)\b/i },
  { label: 'Land Record (7/12 / Khasra / Khatauni)', pattern: /\b(land\s*(record|holding|document)|7\/12|satbara|khasra|khatauni)\b/i },
  { label: 'Educational Marksheet / Bonafide Certificate', pattern: /\b(marksheet|bonafide|admission\s*(letter|receipt|proof)|passing\s*certificate)\b/i },
  { label: 'Passport-size Photographs', pattern: /\b(passport[\s-]*size\s*photo|photograph)\b/i },
  { label: 'Active Mobile Number (Aadhaar-linked)', pattern: /\bmobile\s*number\b/i },
  { label: 'Voter ID / Address Proof', pattern: /\b(voter\s*id|address\s*proof)\b/i },
  { label: 'Detailed Project Report (DPR) / Quotation', pattern: /\b(project\s*report|dpr|quotation)\b/i },
  { label: 'Certificate of Vending / ULB Survey Card', pattern: /\b(vending\s*certificate|certificate\s*of\s*vending)\b/i }
];

export function decodeHtmlEntities(text) {
  if (typeof text !== 'string' || !text) return '';
  return text
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/^[\s\S]{0,160}-->[\s.]*/g, '')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;|&rsquo;|&lsquo;/gi, "'")
    .replace(/&ldquo;|&rdquo;/gi, '"')
    .replace(/&ndash;/gi, '–')
    .replace(/&mdash;/gi, '—')
    .replace(/&hellip;/gi, '...')
    .replace(/&bull;/gi, '•')
    .replace(/&rarr;/gi, '→')
    .replace(/&#8377;/g, '₹')
    .replace(/&#(\d+);/g, (_, code) => {
      const n = Number(code);
      return Number.isFinite(n) && n > 31 && n < 65535 ? String.fromCharCode(n) : ' ';
    });
}

export function extractTextFromHtml(html) {
  if (typeof html !== 'string' || !html) return { title: '', description: '', bodyText: '' };

  const titleMatch = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  const descMatch =
    html.match(/<meta[^>]+name=["']description["'][^>]+content=["']([^"']+)["']/i) ||
    html.match(/<meta[^>]+content=["']([^"']+)["'][^>]+name=["']description["']/i);

  const cleanedHtml = html
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<noscript[\s\S]*?<\/noscript>/gi, ' ')
    .replace(/<svg[\s\S]*?<\/svg>/gi, ' ')
    .replace(/<(nav|header|footer|aside)[\s\S]*?<\/\1>/gi, ' ')
    .replace(/<\/(p|div|li|tr|h1|h2|h3|h4|h5|br)>/gi, '. ')
    .replace(/<[^>]+>/g, ' ');

  const bodyText = decodeHtmlEntities(cleanedHtml)
    .replace(/\s+/g, ' ')
    .trim();

  return {
    title: titleMatch ? decodeHtmlEntities(titleMatch[1]).replace(/\s+/g, ' ').trim() : '',
    description: descMatch ? decodeHtmlEntities(descMatch[1]).replace(/\s+/g, ' ').trim() : '',
    bodyText: bodyText.slice(0, 18000)
  };
}

function splitCleanSentences(text) {
  if (!text) return [];
  return text
    .split(/(?<=[.!?])\s+|\s*\|\s*|\s*•\s*/)
    .map(s => s.replace(/\s+/g, ' ').trim())
    .filter(s =>
      s.length >= 30 &&
      s.length <= 280 &&
      !/cookie|javascript|skip to main|screen reader|copyright|all rights reserved|menu|login here|forgot password/i.test(s)
    );
}

export function extractStructuredSignals(text) {
  const sentences = splitCleanSentences(text);

  const benefits = sentences.filter(s =>
    /₹|\brs\.?\b|\blakh\b|\bcrore\b|subsidy|assistance|cover|insurance|loan|interest|installment|scholarship|stipend|pension|grant|per\s*(year|month|annum)|collateral/i.test(s)
  ).slice(0, 4);

  const eligibility = sentences.filter(s =>
    /\beligib|criteria|qualif|\bage\b|\bincome\b|resident|domicile|citizen|family|farmer|student|woman|women|female|girl|entrepreneur|vendor|senior|shg|entitled|applicable\b/i.test(s)
  ).slice(0, 4);

  const applySteps = sentences.filter(s =>
    /\bapply\b|\bportal\b|register|registration|e-?kyc|ekyc|\bcsc\b|online|step|verify|application\s*form/i.test(s)
  ).slice(0, 3);

  const documents = DOCUMENT_PATTERNS
    .filter(item => item.pattern.test(text))
    .map(item => item.label);

  const overview = sentences.slice(0, 3);

  return { overview, benefits, eligibility, applySteps, documents };
}

export async function fetchOfficialPageResearch(url) {
  const host = getOfficialHost(url);
  if (!host) return null;

  if (/\.pdf(\?|$)/i.test(url)) {
    return {
      url,
      host,
      isPdf: true,
      fetched: false,
      title: '',
      description: '',
      signals: { overview: [], benefits: [], eligibility: [], applySteps: [], documents: [] }
    };
  }

  try {
    const response = await axios.get(url, {
      timeout: 2800,
      maxContentLength: 500 * 1024,
      responseType: 'text',
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) SchemeSathi-Research/1.0',
        'Accept': 'text/html,application/xhtml+xml'
      }
    });

    const contentType = String(response.headers?.['content-type'] || '');
    if (contentType && !contentType.includes('text/html') && !contentType.includes('xhtml')) {
      return null;
    }

    const { title, description, bodyText } = extractTextFromHtml(response.data);
    const combinedText = `${description}. ${bodyText}`;
    const signals = extractStructuredSignals(combinedText);

    return {
      url,
      host,
      isPdf: false,
      fetched: Boolean(bodyText),
      title,
      description,
      signals
    };
  } catch {
    return null;
  }
}

export async function enrichResultsWithWebResearch(results, pageFetcher = fetchOfficialPageResearch) {
  const candidates = (results || []).slice(0, 3);
  if (!candidates.length) return [];

  const settled = await Promise.allSettled(
    candidates.map(item => Promise.resolve().then(() => pageFetcher(item.url)))
  );

  return candidates.map((item, idx) => {
    const page = settled[idx]?.status === 'fulfilled' ? settled[idx].value : null;
    return {
      ...item,
      pageResearch: page
    };
  });
}

export async function searchDuckDuckGoOfficial(query) {
  try {
    const response = await axios.get('https://html.duckduckgo.com/html/', {
      params: { q: query },
      timeout: 3800,
      responseType: 'text',
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120.0.0.0 Safari/537.36',
        'Accept-Language': 'en-IN,en;q=0.9'
      }
    });

    const html = String(response.data || '');
    const results = [];
    const blockRegex = /<a[^>]+class="[^"]*result__a[^"]*"[^>]+href="([^"]+)"[^>]*>([\s\S]*?)<\/a>[\s\S]*?(?:class="[^"]*result__snippet[^"]*"[^>]*>([\s\S]*?)<\/a>)?/gi;

    let match;
    while ((match = blockRegex.exec(html)) !== null && results.length < 10) {
      let href = match[1];
      if (href.includes('uddg=')) {
        try {
          const u = new URL(href.startsWith('http') ? href : `https://duckduckgo.com${href}`);
          const uddg = u.searchParams.get('uddg');
          if (uddg) href = uddg;
        } catch {
          // ignore malformed redirect URL
        }
      }
      const title = decodeHtmlEntities(match[2].replace(/<[^>]+>/g, '')).replace(/\s+/g, ' ').trim();
      const snippet = match[3]
        ? decodeHtmlEntities(match[3].replace(/<[^>]+>/g, '')).replace(/\s+/g, ' ').trim()
        : '';

      const normalized = normalizeOfficialSearchResult({
        title,
        url: href,
        snippet,
        provider: 'DuckDuckGo',
        date: null
      });

      if (normalized) {
        results.push(normalized);
      }
    }

    return { configured: true, results };
  } catch {
    return { configured: true, results: [] };
  }
}
