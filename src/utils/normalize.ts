/**
 * Options for string normalization.
 */
export interface NormalizeOptions {
  trim?: boolean;
  lowercase?: boolean;
  collapseWhitespace?: boolean;
}

/**
 * Normalize a string using configurable options.
 */
export function normalizeString(
  input: string,
  options: NormalizeOptions = {}
): string {
  const {
    trim = true,
    lowercase = false,
    collapseWhitespace = true
  } = options;

  let result = input;

  if (trim) {
    result = result.trim();
  }

  if (collapseWhitespace) {
    result = result.replace(/\s+/g, " ");
  }

  if (lowercase) {
    result = result.toLowerCase();
  }

  return result;
}
