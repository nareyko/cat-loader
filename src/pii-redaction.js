/**
 * PII (Personally Identifiable Information) Redaction Utility
 *
 * Provides utilities for redacting sensitive information from event payloads
 * before sending to analytics platforms.
 *
 * @module pii-redaction
 */

/**
 * Default fields to redact from payloads
 */
const DEFAULT_REDACTED_FIELDS = ['userId', 'sessionId', 'email', 'phone', 'ipAddress', 'userAgent'];

/**
 * Simple hash function for hashing strings
 * @param {string} str - String to hash
 * @returns {string} Hashed string
 */
function hashString(str) {
  if (typeof str !== 'string') {
    return str;
  }
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash = hash & hash; // Convert to 32-bit integer
  }
  return Math.abs(hash).toString(36);
}

/**
 * Redacts PII from a payload object
 * @param {Object} payload - Payload object to redact
 * @param {Object} options - Redaction options
 * @param {Array<string>} [options.fieldsToRedact] - Fields to redact (default: DEFAULT_REDACTED_FIELDS)
 * @param {boolean} [options.hashInstanceId=false] - Whether to hash instanceId
 * @param {boolean} [options.removeRedacted=true] - Whether to remove redacted fields (false = set to '[REDACTED]')
 * @param {Function} [options.customRedactor] - Custom redaction function (payload) => redactedPayload
 * @returns {Object} Redacted payload
 */
export function redactPII(payload, options = {}) {
  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
    return payload;
  }

  const {
    fieldsToRedact = DEFAULT_REDACTED_FIELDS,
    hashInstanceId = false,
    removeRedacted = true,
    customRedactor = null,
  } = options;

  // Apply custom redactor first if provided
  let redacted = customRedactor ? customRedactor({ ...payload }) : { ...payload };

  // Hash instanceId if requested
  if (hashInstanceId && redacted.instanceId) {
    redacted.instanceId = hashString(redacted.instanceId);
  }

  // Redact specified fields
  fieldsToRedact.forEach((field) => {
    if (field in redacted) {
      if (removeRedacted) {
        delete redacted[field];
      } else {
        redacted[field] = '[REDACTED]';
      }
    }
  });

  // Recursively redact nested objects (skip arrays)
  Object.keys(redacted).forEach((key) => {
    if (
      redacted[key] &&
      typeof redacted[key] === 'object' &&
      !Array.isArray(redacted[key]) &&
      redacted[key].constructor === Object
    ) {
      redacted[key] = redactPII(redacted[key], options);
    }
  });

  return redacted;
}

/**
 * Creates a redaction function for use with onEvent callback
 * @param {Object} options - Redaction options (same as redactPII)
 * @returns {Function} Redaction function (eventName, payload) => void
 */
export function createRedactedEventHandler(options = {}) {
  return (eventName, payload) => {
    const redacted = redactPII(payload, options);
    // This function can be used as onEvent callback
    // Users should call their analytics function here
    return { eventName, payload: redacted };
  };
}
