import { KEYWORDS, UNIVERSITIES } from "../data/constants.js";

export function classifyText(text) {
  const t = text.toLowerCase();
  const scores = {};
  for (const cat of Object.keys(KEYWORDS)) {
    scores[cat] = KEYWORDS[cat].reduce((acc, kw) => acc + (t.includes(kw) ? 1 : 0), 0);
  }
  const best = Object.entries(scores).sort((a, b) => b[1] - a[1])[0];
  const category = best && best[1] > 0 ? best[0] : "publicadmin";
  const matchedKeywords = KEYWORDS[category].filter((kw) => t.includes(kw));
  return { category, matchedKeywords, scores };
}

export function matchUniversities(category) {
  return UNIVERSITIES.map((u) => ({ ...u, matchScore: Math.round((u.strengths[category] || 0.28) * 100) }))
    .sort((a, b) => b.matchScore - a.matchScore);
}

export function computeAIAnalysis(draft, existing) {
  const fullText = `${draft.title} ${draft.shortDesc} ${draft.description}`;
  const { category, matchedKeywords } = classifyText(fullText);
  const urgentWords = ["emergency", "urgent", "critical", "died", "death", "severe", "outbreak", "collapsed", "flood"];
  const lower = fullText.toLowerCase();
  const urgencyBoost = urgentWords.reduce((a, w) => a + (lower.includes(w) ? 7 : 0), 0);
  const population = draft.affectedPopulation ? Number(draft.affectedPopulation) : 1200 + ((draft.title.length * 137) % 6000);
  const impact = Math.min(100, 42 + Math.round(population / 180) + matchedKeywords.length * 4);
  const urgency = Math.min(100, 44 + urgencyBoost + matchedKeywords.length * 3);
  const govPriority = 58;
  const priorityScore = Math.round(impact * 0.4 + urgency * 0.3 + Math.min(100, population / 90) * 0.2 + govPriority * 0.1);
  const severity = priorityScore > 85 ? "Critical" : priorityScore > 70 ? "High" : priorityScore > 50 ? "Medium" : "Low";
  const duplicates = existing.filter((c) => {
    if (c.category !== category) return false;
    const overlap = matchedKeywords.filter((k) => (c.title + " " + c.description).toLowerCase().includes(k)).length;
    return overlap >= 1;
  }).slice(0, 3);
  const universities = matchUniversities(category).slice(0, 5);
  return { category, severity, urgency, priorityScore, population, matchedKeywords, duplicates, universities, impact };
}
