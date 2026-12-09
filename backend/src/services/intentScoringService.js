export const EVENT_POINTS = Object.freeze({
  homepage_visit: 5,
  product_page_visit: 10,
  pricing_page_visit: 20,
  brochure_download: 15,
  contact_form_submit: 30,
  repeat_visit: 10,
  demo_request: 35
});

export function calculateIntentScore(currentScore, eventType) {
  const points = EVENT_POINTS[eventType];
  if (typeof points !== "number") throw new Error("Unsupported activity event type.");
  return Math.min(100, Math.max(0, Number(currentScore) || 0) + points);
}

export function classifyIntent(score) {
  if (score >= 70) return "high";
  if (score >= 40) return "medium";
  return "low";
}