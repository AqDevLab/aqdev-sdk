/**
 * Truncate a string to a specified maximum length.
 *
 * Adds a suffix when the original string exceeds the limit.
 */
export function truncate(
  input: string,
  maxLength: number,
  suffix = "..."
): string {
  if (!Number.isInteger(maxLength) || maxLength < 0) {
    throw new RangeError("maxLength must be a non-negative integer");
  }

  if (input.length <= maxLength) {
    return input;
  }

  if (suffix.length >= maxLength) {
    return suffix.slice(0, maxLength);
  }

  return input.slice(0, maxLength - suffix.length) + suffix;
}
