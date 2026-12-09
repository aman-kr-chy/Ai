import test from "node:test";
import assert from "node:assert/strict";
import { calculateIntentScore, classifyIntent, EVENT_POINTS } from "../src/services/intentScoringService.js";

test("event points follow the documented scoring rules", () => {
  assert.equal(EVENT_POINTS.homepage_visit, 5);
  assert.equal(EVENT_POINTS.pricing_page_visit, 20);
  assert.equal(EVENT_POINTS.demo_request, 35);
});

test("intent score is capped at 100", () => {
  assert.equal(calculateIntentScore(95, "demo_request"), 100);
});

test("intent level boundaries are correct", () => {
  assert.equal(classifyIntent(0), "low");
  assert.equal(classifyIntent(39), "low");
  assert.equal(classifyIntent(40), "medium");
  assert.equal(classifyIntent(69), "medium");
  assert.equal(classifyIntent(70), "high");
  assert.equal(classifyIntent(100), "high");
});

test("unknown event types are rejected", () => {
  assert.throws(() => calculateIntentScore(0, "unknown_event"));
});