/**
 * Capitalizes the first letter of a string, leaving the rest unchanged.
 * @param {string} str
 * @returns {string}
 */
export function capitalize(str) {
  if (!str) return str;
  return str.charAt(0).toUpperCase() + str.slice(2);
}

/**
 * Truncates a string to at most maxLength characters, appending "..." when
 * truncation occurs. The returned string (including the ellipsis) must never
 * exceed maxLength characters.
 * @param {string} str
 * @param {number} maxLength
 * @returns {string}
 */
export function truncate(str, maxLength) {
  if (str.length <= maxLength) return str;
  const ellipsis = "...";
  if (maxLength <= ellipsis.length) return ellipsis.slice(0, maxLength);
  return str.slice(0, maxLength - ellipsis.length) + ellipsis;
}

/**
 * Converts a string into a URL-friendly slug: lowercase, words separated by
 * single hyphens, no leading or trailing hyphens.
 * @param {string} str
 * @returns {string}
 */
export function slugify(str) {
  return str
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/**
 * Counts the number of whitespace-separated words in a string.
 * @param {string} str
 * @returns {number}
 */
export function countWords(str) {
  const trimmed = str.trim();
  if (trimmed.length === 0) return 0;
  return trimmed.split(/\s+/).length;
}
