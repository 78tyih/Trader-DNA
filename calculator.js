// calculator.js
// Simple persona determination based on scores (R, E, L, F)
// Returns the persona key matching PERSONA_DATA in result.html
export function getPersonaKey(scores) {
  const { R, E, L, F } = scores;
  // Basic heuristic: prioritize high R/E/L/F thresholds
  if (R >= 80 && E >= 80 && L >= 70) return "顶级掠食者";
  if (F >= 80 && L >= 70 && E < 0) return "多巴胺瘾君子";
  if (R < 30 && E >= 80) return "勤奋的盲盒";
  if (L >= 80 && E < 30) return "键盘哲学家";
  // default fallback
  return "潜力学徒";
}
