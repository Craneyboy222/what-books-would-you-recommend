/* Color utilities */

/**
 * Converts a hex color to an RGB string.
 * @param hex - The hex color code (e.g., '#FFFFFF').
 * @returns The RGB representation (e.g., 'rgb(255, 255, 255)').
 */
export function hexToRgb(hex: string): string {
    const bigint = parseInt(hex.slice(1), 16);
    const r = (bigint >> 16) & 255;
    const g = (bigint >> 8) & 255;
    const b = bigint & 255;

    return `rgb(${r}, ${g}, ${b})`;
}
