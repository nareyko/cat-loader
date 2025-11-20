/**
 * Theme helper for applying design token overrides at runtime
 *
 * @module theme
 */

/**
 * Maps token paths to CSS custom property names
 * @param {string} path - Token path (e.g., "color.cat.fur.primary")
 * @returns {string} CSS custom property name (e.g., "--cat-color-fur-primary")
 */
function tokenPathToCssVar(path) {
  const parts = path.split('.');
  // Remove "cat-loader" prefix if present
  if (parts[0] === 'cat-loader') {
    parts.shift();
  }
  // Remove redundant "cat" from paths (e.g., "color.cat.fur" -> "color.fur")
  // This happens because tokens are structured as color.cat.fur.primary
  // but CSS vars should be --cat-color-fur-primary, not --cat-color-cat-fur-primary
  if (parts.length > 1 && parts[1] === 'cat') {
    parts.splice(1, 1);
  }
  // Handle typography.font paths - keep "font" but remove "typography"
  // e.g., "typography.font.family.label" -> "font.family.label" -> "--cat-font-family-label"
  if (parts[0] === 'typography') {
    parts.shift(); // Remove "typography", keep "font"
  }
  // Convert to kebab-case and prefix with --cat-
  return `--cat-${parts.join('-')}`;
}

/**
 * Validates a color value
 * @param {string} value - Color value to validate
 * @returns {boolean} True if valid
 */
function isValidColor(value) {
  if (typeof value !== 'string') return false;
  // Hex color
  if (/^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/.test(value)) return true;
  // RGB/RGBA
  if (/^rgba?\(/.test(value)) return true;
  // Named colors (basic check)
  if (/^[a-z]+$/i.test(value) && value.length < 20) return true;
  return false;
}

/**
 * Validates a dimension value
 * @param {string} value - Dimension value to validate
 * @returns {boolean} True if valid
 */
function isValidDimension(value) {
  if (typeof value !== 'string') return false;
  // Match values like "12px", "1.5rem", "50%", etc.
  return /^-?\d+(\.\d+)?(px|em|rem|%|vh|vw|ch|ex|cm|mm|in|pt|pc)$/.test(value);
}

/**
 * Validates a duration value
 * @param {string} value - Duration value to validate
 * @returns {boolean} True if valid
 */
function isValidDuration(value) {
  if (typeof value !== 'string') return false;
  return /^\d+(\.\d+)?(ms|s)$/.test(value);
}

/**
 * Validates a cubic bezier value
 * @param {Array<number>} value - Cubic bezier array
 * @returns {boolean} True if valid
 */
function isValidCubicBezier(value) {
  if (!Array.isArray(value) || value.length !== 4) return false;
  return value.every((v) => typeof v === 'number' && !isNaN(v));
}

/**
 * Validates a font family value
 * @param {string|Array<string>} value - Font family value
 * @returns {boolean} True if valid
 */
function isValidFontFamily(value) {
  if (typeof value === 'string') return value.length > 0;
  if (Array.isArray(value)) return value.every((v) => typeof v === 'string' && v.length > 0);
  return false;
}

/**
 * Validates a font weight value
 * @param {string|number} value - Font weight value
 * @returns {boolean} True if valid
 */
function isValidFontWeight(value) {
  if (typeof value === 'number') {
    return value >= 100 && value <= 900 && value % 100 === 0;
  }
  if (typeof value === 'string') {
    return (
      ['normal', 'bold', 'lighter', 'bolder'].includes(value) || /^(100|200|300|400|500|600|700|800|900)$/.test(value)
    );
  }
  return false;
}

/**
 * Validates a number value
 * @param {number} value - Number value
 * @returns {boolean} True if valid
 */
function isValidNumber(value) {
  return typeof value === 'number' && !isNaN(value) && isFinite(value);
}

/**
 * Validates a token value based on its type
 * @param {string} type - Token type
 * @param {*} value - Token value
 * @returns {boolean} True if valid
 */
function validateTokenValue(type, value) {
  switch (type) {
    case 'color':
      return isValidColor(value);
    case 'dimension':
      return isValidDimension(value);
    case 'duration':
      return isValidDuration(value);
    case 'cubicBezier':
      return isValidCubicBezier(value);
    case 'fontFamily':
      return isValidFontFamily(value);
    case 'fontWeight':
      return isValidFontWeight(value);
    case 'number':
      return isValidNumber(value);
    default:
      return false;
  }
}

/**
 * Flattens a nested token object into a flat map of paths to values
 * @param {Object} obj - Token object
 * @param {string} prefix - Current path prefix
 * @param {Object} result - Accumulated result
 * @returns {Object} Flat map of paths to token objects
 */
function flattenTokens(obj, prefix = '', result = {}) {
  if (!obj || typeof obj !== 'object' || Array.isArray(obj)) {
    return result;
  }

  // Skip metadata keys
  if (obj.$type || obj.$value || obj.$schema || obj.version) {
    return result;
  }

  for (const [key, value] of Object.entries(obj)) {
    // Skip metadata keys
    if (key === '$type' || key === '$value' || key === '$schema' || key === 'version') {
      continue;
    }

    const path = prefix ? `${prefix}.${key}` : key;

    if (value && typeof value === 'object' && !Array.isArray(value)) {
      // Check if this is a token object with $type and $value
      if ('$type' in value && '$value' in value) {
        result[path] = value;
      } else {
        // Continue flattening
        flattenTokens(value, path, result);
      }
    }
  }
  return result;
}

/**
 * Validates token structure and values
 * @param {Object} tokens - Token object to validate
 * @returns {{valid: boolean, errors: Array<string>}} Validation result
 */
function validateTokens(tokens) {
  const errors = [];

  if (!tokens || typeof tokens !== 'object' || Array.isArray(tokens)) {
    errors.push('Tokens must be an object');
    return { valid: false, errors };
  }

  // Handle "cat-loader" wrapper if present
  let tokensToProcess = tokens;
  if (tokens['cat-loader']) {
    tokensToProcess = tokens['cat-loader'];
  }

  // Flatten tokens to validate structure
  const flatTokens = flattenTokens(tokensToProcess);

  // If no tokens found, check if structure is invalid
  if (Object.keys(flatTokens).length === 0) {
    // Check if there are any objects that look like tokens but aren't properly structured
    const checkForInvalidTokens = (obj, path = '') => {
      for (const [key, value] of Object.entries(obj)) {
        if (key === '$type' || key === '$value' || key === '$schema' || key === 'version' || key === 'cat-loader') {
          continue;
        }
        const currentPath = path ? `${path}.${key}` : key;
        if (value && typeof value === 'object' && !Array.isArray(value)) {
          if ('$type' in value || '$value' in value) {
            // This looks like a token but might be missing required fields
            if ('$type' in value && !('$value' in value)) {
              errors.push(`Token at path "${currentPath}" is missing $value property`);
            } else if ('$value' in value && !('$type' in value)) {
              errors.push(`Token at path "${currentPath}" is missing $type property`);
            }
          }
          checkForInvalidTokens(value, currentPath);
        }
      }
    };
    checkForInvalidTokens(tokensToProcess);

    if (errors.length > 0) {
      return { valid: false, errors };
    }

    // If still no errors but no tokens found, structure might be wrong
    errors.push('No valid tokens found in the provided structure');
    return { valid: false, errors };
  }

  for (const [path, token] of Object.entries(flatTokens)) {
    if (!token.$type) {
      errors.push(`Token at path "${path}" is missing $type property`);
      continue;
    }

    if (!('$value' in token)) {
      errors.push(`Token at path "${path}" is missing $value property`);
      continue;
    }

    if (!validateTokenValue(token.$type, token.$value)) {
      errors.push(
        `Token at path "${path}" has invalid value for type "${token.$type}": ${JSON.stringify(token.$value)}`
      );
    }
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}

/**
 * Applies design token overrides to CSS custom properties
 *
 * @param {Object} tokens - Token object (can be partial override)
 * @param {Object} options - Configuration options
 * @param {HTMLElement|string} options.target - Target element or selector (default: document.documentElement)
 * @param {string} options.theme - Theme to apply ('light', 'dark', or 'auto')
 * @throws {Error} If tokens are invalid
 *
 * @example
 * applyCatLoaderTheme({
 *   color: {
 *     cat: {
 *       fur: {
 *         primary: { $type: 'color', $value: '#FF5733' }
 *       }
 *     }
 *   }
 * });
 */
export function applyCatLoaderTheme(tokens, options = {}) {
  const { target = document.documentElement, theme = 'auto' } = options;

  // Validate tokens
  const validation = validateTokens(tokens);
  if (!validation.valid) {
    const errorMessage = `Invalid tokens provided:\n${validation.errors.join('\n')}`;
    throw new Error(errorMessage);
  }

  // Get target element
  let targetElement;
  if (typeof target === 'string') {
    targetElement = document.querySelector(target);
    if (!targetElement) {
      throw new Error(`Target element not found: ${target}`);
    }
  } else {
    targetElement = target;
  }

  if (!targetElement || !(targetElement instanceof HTMLElement)) {
    throw new Error('Target must be an HTMLElement or a valid CSS selector');
  }

  // Handle "cat-loader" wrapper if present
  let tokensToProcess = tokens;
  if (tokens['cat-loader']) {
    tokensToProcess = tokens['cat-loader'];
  }

  // Flatten tokens to get all paths
  const flatTokens = flattenTokens(tokensToProcess);

  // Determine which theme values to use
  const themeMode =
    theme === 'auto'
      ? window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
        ? 'dark'
        : 'light'
      : theme;

  // Apply tokens as CSS custom properties
  for (const [path, token] of Object.entries(flatTokens)) {
    const cssVarName = tokenPathToCssVar(path);
    let value = token.$value;

    // If token has theme-specific values, use the appropriate one
    if (token[themeMode] && token[themeMode].$value !== undefined) {
      value = token[themeMode].$value;
    } else if (token.light && token.light.$value !== undefined && themeMode === 'light') {
      value = token.light.$value;
    } else if (token.dark && token.dark.$value !== undefined && themeMode === 'dark') {
      value = token.dark.$value;
    }

    // Convert value to CSS string if needed
    if (token.$type === 'cubicBezier' && Array.isArray(value)) {
      value = `cubic-bezier(${value.join(', ')})`;
    } else if (token.$type === 'fontFamily' && Array.isArray(value)) {
      value = value.map((f) => (f.includes(' ') ? `"${f}"` : f)).join(', ');
    }

    targetElement.style.setProperty(cssVarName, String(value));
  }
}

/**
 * Gets the current theme mode
 * @returns {string} 'light' or 'dark'
 */
export function getCurrentTheme() {
  if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    return 'dark';
  }
  return 'light';
}
// Another test
