const {
  EMPTY_RESPONSE_MESSAGE,
  DEFAULT_ERROR_MESSAGE,
  isEmptyResponse,
  parseApiResponse,
  getUserFriendlyError,
} = require("../src/api-handler");

let passed = 0;
let failed = 0;

function assert(name, actual, expected) {
  const a = JSON.stringify(actual);
  const e = JSON.stringify(expected);
  if (a === e) {
    console.log(`  PASS ${name}`);
    passed++;
  } else {
    console.log(`  FAIL ${name}`);
    console.log(`     Expected: ${e}`);
    console.log(`     Actual:   ${a}`);
    failed++;
  }
}

console.log("\nAPI Handler Tests\n");

// --- isEmptyResponse ---

assert("detects null", isEmptyResponse(null), true);
assert("detects undefined", isEmptyResponse(undefined), true);
assert("detects blank string", isEmptyResponse("   "), true);
assert("detects empty string", isEmptyResponse(""), true);
assert("non-empty string is not empty", isEmptyResponse("hello"), false);
assert("number 0 is not empty", isEmptyResponse(0), false);
assert("object is not empty", isEmptyResponse({ key: "val" }), false);
assert("array is not empty (non-empty)", isEmptyResponse([1, 2]), false);

// --- parseApiResponse ---

assert(
  "returns error for null",
  parseApiResponse(null),
  { ok: false, data: null, error: EMPTY_RESPONSE_MESSAGE }
);

assert(
  "returns error for undefined",
  parseApiResponse(undefined),
  { ok: false, data: null, error: EMPTY_RESPONSE_MESSAGE }
);

assert(
  "returns error for blank string",
  parseApiResponse("   "),
  { ok: false, data: null, error: EMPTY_RESPONSE_MESSAGE }
);

assert(
  "returns ok for valid data object",
  parseApiResponse({ bounties: [{ id: 1 }] }),
  { ok: true, data: { bounties: [{ id: 1 }] }, error: null }
);

assert(
  "returns ok for valid array",
  parseApiResponse([1, 2, 3]),
  { ok: true, data: [1, 2, 3], error: null }
);

assert(
  "returns ok for number",
  parseApiResponse(42),
  { ok: true, data: 42, error: null }
);

assert(
  "returns ok for boolean false",
  parseApiResponse(false),
  { ok: true, data: false, error: null }
);

// --- getUserFriendlyError ---

assert(
  "returns friendly message for TypeError",
  getUserFriendlyError(new TypeError("Cannot read property of undefined")),
  "Something went wrong with the data format. Please try again."
);

assert(
  "returns message for regular Error",
  getUserFriendlyError(new Error("Not found")),
  "Not found"
);

assert(
  "returns error string directly",
  getUserFriendlyError("Something broke"),
  "Something broke"
);

assert(
  "returns default for unknown type",
  getUserFriendlyError(42),
  DEFAULT_ERROR_MESSAGE
);

assert(
  "returns default for null error",
  getUserFriendlyError(null),
  DEFAULT_ERROR_MESSAGE
);

console.log(`\nResults: ${passed} passed, ${failed} failed\n`);
process.exit(failed > 0 ? 1 : 0);
