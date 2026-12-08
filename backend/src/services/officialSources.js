import { decodeHtmlEntities } from './webResearchService.js';

const TRUSTED_OFFICIAL_DOMAINS = [
  'gov.in',
  'nic.in',
  'mudra.org.in',
  'standupmitra.in',
  'jansamarth.in',
  'vidyalakshmi.co.in',
  'aicte-india.org',
  'rbi.org.in',
  'nabard.org',
  'sidbi.in',
  'npci.org.in'
];

const STAGING_SUBDOMAIN_PREFIXES = ['uat.', 'staging.', 'dev.', 'test.', 'sandbox.', 'beta.'];

export function getOfficialHost(url) {
  try {
    const parsedUrl = new URL(url);
    const hostname = parsedUrl.hostname.toLowerCase();

    if (parsedUrl.protocol !== 'https:') return null;
    if (STAGING_SUBDOMAIN_PREFIXES.some(prefix => hostname.startsWith(prefix))) {
      return null;
    }

    const isTrusted = TRUSTED_OFFICIAL_DOMAINS.some(
      domain => hostname === domain || hostname.endsWith(`.${domain}`)
    );

    if (!isTrusted) {
      return null;
    }

    return hostname;
  } catch {
    return null;
  }
}

export function normalizeOfficialSearchResult({ title, url, snippet, provider, date }) {
  if (typeof title !== 'string' || typeof url !== 'string') return null;

  const source = getOfficialHost(url);
  const normalizedTitle = decodeHtmlEntities(title).replace(/\s+/g, ' ').trim();
  if (!source || !normalizedTitle) return null;

  return {
    title: normalizedTitle,
    url,
    source,
    snippet: typeof snippet === 'string' ? decodeHtmlEntities(snippet).replace(/\s+/g, ' ').trim() : '',
    provider,
    date: typeof date === 'string' ? date : null
  };
}
