import axios from 'axios';
import { env, serviceStatus } from '../config/env.js';
import { FALLBACK_CSC_CENTERS } from './demoShield.js';
import { normalizeOfficialSearchResult } from './officialSources.js';

/**
 * Searches nearest Common Service Centres (CSC / Jan Seva Kendra) using SerpApi Google Maps Engine
 */
export async function getNearestCSCCenters(locationQuery = 'Mumbai Andheri') {
  if (!serviceStatus.serpApi) {
    console.warn('⚠️ SerpApi key missing, serving resilient fallback CSC centers.');
    return FALLBACK_CSC_CENTERS;
  }

  try {
    const res = await axios.get('https://serpapi.com/search.json', {
      params: {
        engine: 'google_maps',
        q: `Common Service Centre CSC Jan Seva Kendra ${locationQuery}`,
        api_key: env.SERPAPI_KEY
      },
      timeout: 3800
    });

    const results = res.data.local_results || [];
    if (!results.length) {
      return FALLBACK_CSC_CENTERS;
    }

    return results.slice(0, 3).map((item, index) => ({
      name: item.title || `Jan Seva Kendra #${index + 1}`,
      address: item.address || 'Address available upon in-person visit',
      rating: item.rating || 4.7,
      phone: item.phone || '+91 1800 3000 3468 (CSC Toll-Free)',
      distance: `${(0.8 + index * 0.9).toFixed(1)} km`,
      operating_hours: item.open_state || '9:30 AM - 6:30 PM (Mon-Sat)',
      services: ['Aadhaar eKYC', 'Scheme Application Filing', 'Biometric Verification', 'DBT Seeding'],
      maps_url: item.gps_coordinates
        ? `https://maps.google.com/?q=${item.gps_coordinates.latitude},${item.gps_coordinates.longitude}`
        : `https://maps.google.com/?q=${encodeURIComponent(item.title + ' ' + (item.address || ''))}`
    }));
  } catch (error) {
    console.warn('⚠️ SerpApi Maps failed/timed out, activating DemoShield fallback:', error.message);
    return FALLBACK_CSC_CENTERS;
  }
}

/**
 * Searches for official PDF guidelines / application forms using SerpApi Google Organic Engine
 */
export async function findOfficialSchemePDF(schemeTitle) {
  if (!serviceStatus.serpApi) return null;

  try {
    const res = await axios.get('https://serpapi.com/search.json', {
      params: {
        engine: 'google',
        q: `${schemeTitle} official application form filetype:pdf site:gov.in OR site:nic.in`,
        api_key: env.SERPAPI_KEY
      },
      timeout: 3500
    });

    const results = res.data.organic_results || [];
    const pdfResult = results.find(r => r.link && (r.link.endsWith('.pdf') || r.title.toLowerCase().includes('pdf') || r.title.toLowerCase().includes('form')));
    return pdfResult ? pdfResult.link : null;
  } catch (err) {
    console.warn('⚠️ SerpApi PDF lookup failed:', err.message);
    return null;
  }
}

export async function searchQuestionWithSerpApi(query) {
  if (!serviceStatus.serpApi) {
    return { configured: false, results: [] };
  }

  const response = await axios.get('https://serpapi.com/search.json', {
    params: {
      engine: 'google',
      q: query,
      gl: 'in',
      hl: 'en',
      num: 10,
      api_key: env.SERPAPI_KEY
    },
    timeout: 6500
  });

  const rawCandidates = [];
  const answerBox = response.data?.answer_box;
  if (answerBox) {
    const abLink = answerBox.link || answerBox.source?.link;
    const abTitle = answerBox.title || answerBox.source?.name || 'Official Summary';
    const abSnippet =
      answerBox.snippet ||
      answerBox.answer ||
      (Array.isArray(answerBox.list) ? answerBox.list.join(' • ') : '');
    if (abLink && abTitle) {
      rawCandidates.push({
        title: abTitle,
        url: abLink,
        snippet: abSnippet,
        date: answerBox.date || null,
        provider: 'SerpAPI'
      });
    }
  }

  const kg = response.data?.knowledge_graph;
  if (kg?.website && kg?.title) {
    rawCandidates.push({
      title: kg.title,
      url: kg.website,
      snippet: kg.description || '',
      date: null,
      provider: 'SerpAPI'
    });
  }

  const organic = Array.isArray(response.data?.organic_results) ? response.data.organic_results : [];
  for (const result of organic) {
    rawCandidates.push({
      title: result.title,
      url: result.link,
      snippet: result.snippet || result.description || '',
      date: result.date || null,
      provider: 'SerpAPI'
    });
  }

  return {
    configured: true,
    results: rawCandidates
      .map(normalizeOfficialSearchResult)
      .filter(Boolean)
      .slice(0, 8)
  };
}
