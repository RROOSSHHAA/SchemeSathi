export function classifyIntent(text) {
  const lower = (text || '').toLowerCase().trim();
  const mentionsSpecificScheme = /\b(mudra|pmmy|shishu|tarun|kishor|ayushman|pm.?jay|pm.?kisan|kisan samman|svanidhi|lakhpati didi|ladki bahin|ladakibahin|ladli behna|pm.?awas|pmay|sukanya|ssy|pmegp|stand.?up india|jan dhan|pmjdy|surya ghar|vishwakarma|fasal bima|pmfby|atal pension|apy|mahadbt|nsp|scholarship)\b/i.test(lower);

  if (
    !mentionsSpecificScheme &&
    /\b(new|newly|latest|recent|recently|launched|launch|announced|introduced|nayi|naya|naye|abhi|haal hi mein)\b|नई|नयी|नया|नए/i.test(lower) &&
    /\b(schemes?|yojanas?|programmes?|programs?|initiatives?)\b|योजना/i.test(lower)
  ) {
    return 'NEW_SCHEMES';
  }

  // Greetings
  if (/^(hi|hello|hey|namaste|pranam|salam|kese ho|kaise ho|help|shuru|start|good morning|good evening)\b[!.\s]*$/i.test(lower) || lower.length <= 3) {
    return 'GREETING';
  }

  // CSC / Location / Offline
  if (/\b(csc|kendra|jan seva|seva kendra|offline|pincode|nearest|biometric)\b/i.test(lower)) {
    return 'LOCATION_CSC';
  }

  // Specific Schemes (check Surya Ghar before generic "ghar" housing match)
  if (/\b(surya\s*ghar|muft\s*bijli|solar\s*rooftop)\b/i.test(lower)) return 'SCHEME_SOLAR';
  if (/\b(mudra|pmmy|shishu|tarun|kishor)\b/i.test(lower)) return 'SCHEME_MUDRA';
  if (/\b(ayushman|pm.?jay|golden card|mjpjay)\b/i.test(lower) || /\b(health|hospital|ilaj|bimari)\b/i.test(lower)) return 'SCHEME_AYUSHMAN';
  if (/\b(pm.?kisan|kisan samman|kisan|farmer|kheti|fasal|krishi)\b/i.test(lower)) return 'SCHEME_PMKISAN';
  if (/\b(svanidhi|street vendor|thela|hawker)\b/i.test(lower)) return 'SCHEME_SVANIDHI';
  if (/\b(scholarship|mahadbt|nsp|vidya.?lakshmi|pragati|student|padhai|fees|college)\b/i.test(lower)) return 'SCHEME_SCHOLARSHIP';
  if (/\b(ladki bahin|ladakibahin|ladli behna|lakhpati|didi|sukanya|mahila|women|shg)\b/i.test(lower)) return 'SCHEME_WOMEN';
  if (/\b(awas|pmay|housing|ghar|makan)\b/i.test(lower)) return 'SCHEME_HOUSING';
  if (/\b(pension|atal|apy|senior|vriddha|old age)\b/i.test(lower)) return 'SCHEME_PENSION';

  // Bank / Rejection / Bribe / Practical tips
  if (/\b(bank|manager|guarantor|collateral|bribe|ghoos|rejection|delay|npci|seeding)\b/i.test(lower)) {
    return 'BENEFICIARY_EXPERIENCE';
  }

  // General Eligibility / Documents
  if (/\b(document|documents|kagaz|eligibility|yogyata|apply|registration|criteria)\b/i.test(lower)) {
    return 'DOCUMENTS_ELIGIBILITY';
  }

  return 'GENERAL_QUERY';
}
