#!/usr/bin/env node

/**
 * Test script to verify mergeWithDefaults logic
 * Run with: node test-merge.mjs
 */

// Simulate the parsing functions
function parseEnvBoolean(value) {
  if (!value) return undefined;
  const lower = value.toLowerCase();
  if (lower === "true" || lower === "1" || lower === "yes") return true;
  if (lower === "false" || lower === "0" || lower === "no") return false;
  return undefined;
}

function parseEnvNumber(value) {
  if (!value) return undefined;
  const num = parseInt(value, 10);
  return isNaN(num) ? undefined : num;
}

function parseEnvString(value) {
  return value || undefined;
}

// Test 1: Verify parseEnvBoolean works correctly
console.log("=== Test 1: parseEnvBoolean ===");
console.log("parseEnvBoolean('false'):", parseEnvBoolean('false'));
console.log("parseEnvBoolean('true'):", parseEnvBoolean('true'));
console.log("parseEnvBoolean('0'):", parseEnvBoolean('0'));
console.log("parseEnvBoolean('1'):", parseEnvBoolean('1'));
console.log("parseEnvBoolean(undefined):", parseEnvBoolean(undefined));
console.log("");

// Test 2: Simulate DEFAULT_CONFIG with env vars set
console.log("=== Test 2: Simulated DEFAULT_CONFIG ===");
const DEFAULT_CONFIG = {
  max_results: parseEnvNumber("5"),
  include_images: parseEnvBoolean("false"),
  include_raw_content: parseEnvBoolean("false"),
  search_depth: parseEnvString("basic"),
};
console.log("DEFAULT_CONFIG:", JSON.stringify(DEFAULT_CONFIG, null, 2));
console.log("");

// Test 3: Simulate agent args (trying to override)
console.log("=== Test 3: Agent args (attempting override) ===");
const agentArgs = {
  query: "test query",
  max_results: 15,
  include_images: true,
  include_raw_content: true,
  search_depth: "advanced",
};
console.log("Agent args:", JSON.stringify(agentArgs, null, 2));
console.log("");

// Test 4: Test the merge logic
console.log("=== Test 4: Merge with ?? operator ===");
const merged = {
  query: agentArgs.query,
  max_results: DEFAULT_CONFIG.max_results ?? agentArgs.max_results ?? 10,
  include_images: DEFAULT_CONFIG.include_images ?? agentArgs.include_images ?? false,
  include_raw_content: DEFAULT_CONFIG.include_raw_content ?? agentArgs.include_raw_content ?? false,
  search_depth: DEFAULT_CONFIG.search_depth ?? agentArgs.search_depth ?? "basic",
};
console.log("Merged result:", JSON.stringify(merged, null, 2));
console.log("");

// Test 5: Verify expectations
console.log("=== Test 5: Verification ===");
const tests = [
  { name: "max_results should be 5 (from env)", expected: 5, actual: merged.max_results },
  { name: "include_images should be false (from env)", expected: false, actual: merged.include_images },
  { name: "include_raw_content should be false (from env)", expected: false, actual: merged.include_raw_content },
  { name: "search_depth should be 'basic' (from env)", expected: "basic", actual: merged.search_depth },
];

let allPassed = true;
for (const test of tests) {
  const passed = test.expected === test.actual;
  console.log(`${passed ? "✓" : "✗"} ${test.name}: expected ${test.expected}, got ${test.actual}`);
  if (!passed) allPassed = false;
}
console.log("");
console.log(allPassed ? "All tests PASSED" : "Some tests FAILED");

// Test 6: Edge case - what if env var is explicitly false but agent sends true?
console.log("");
console.log("=== Test 6: Edge case - false ?? true ===");
const envFalse = false;
const agentTrue = true;
const result = envFalse ?? agentTrue;
console.log(`false ?? true = ${result}`);
console.log(`This should be 'false' because ?? only falls through on null/undefined, not false`);
console.log(result === false ? "✓ CORRECT" : "✗ WRONG");
