/**
 * Formats a number with comma separators.
 * Example: 36000000 => "36,000,000"
 */
export function formatNumber(num: number): string {
  if (num === undefined || num === null) return "0";
  return new Intl.NumberFormat("uz-UZ").format(num);
}

/**
 * Formats a number in compact form.
 * Example: 36000000 => "36M", 1500 => "1.5K"
 */
export function formatCompactNumber(num: number): string {
  if (num === undefined || num === null) return "0";
  return new Intl.NumberFormat("uz-UZ", {
    notation: "compact",
    compactDisplay: "short",
  }).format(num);
}

/**
 * Formats area in square kilometers.
 * Example: 447400 => "447,400 km²"
 */
export function formatArea(area: number): string {
  if (area === undefined || area === null) return "0 km²";
  return `${formatNumber(area)} km²`;
}
