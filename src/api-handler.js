/**
 * API Response Handler
 * Safely handles null/undefined/empty API responses
 * Returns user-friendly error messages instead of crashing
 */

const DEFAULT_ERROR_MESSAGE = "An unexpected error occurred. Please try again.";
const EMPTY_RESPONSE_MESSAGE = "We couldn't load that data. Please try again later.";

/**
 * Check if an API response body is empty (null, undefined, blank string, etc.)
 * @param {*} responseBody
 * @returns {boolean}
 */
function isEmptyResponse(responseBody) {
  if (responseBody === null || responseBody === undefined) {
    return true;
  }
  if (typeof responseBody === "string" && responseBody.trim() === "") {
    return true;
  }
  return false;
}

/**
 * Safely parse an API response, returning a structured result.
 * Prevents crashes from null/undefined responses.
 *
 * @param {*} responseBody - The raw API response body
 * @returns {{ ok: boolean, data: *, error: string|null }}
 */
function parseApiResponse(responseBody) {
  if (isEmptyResponse(responseBody)) {
    console.warn("[api-handler] Empty API response detected");
    return {
      ok: false,
      data: null,
      error: EMPTY_RESPONSE_MESSAGE,
    };
  }

  return {
    ok: true,
    data: responseBody,
    error: null,
  };
}

/**
 * Get a user-friendly error message from any error value.
 * Use this in catch blocks to show friendly toast messages.
 *
 * @param {unknown} error
 * @returns {string} User-friendly error message
 */
function getUserFriendlyError(error) {
  if (error instanceof TypeError) {
    return "Something went wrong with the data format. Please try again.";
  }
  if (error instanceof Error) {
    return error.message || DEFAULT_ERROR_MESSAGE;
  }
  if (typeof error === "string") {
    return error;
  }
  return DEFAULT_ERROR_MESSAGE;
}

module.exports = {
  EMPTY_RESPONSE_MESSAGE,
  DEFAULT_ERROR_MESSAGE,
  isEmptyResponse,
  parseApiResponse,
  getUserFriendlyError,
};
