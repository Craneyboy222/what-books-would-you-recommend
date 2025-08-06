/* Phone utilities */

/**
 * Formats a phone number to a standardized format.
 * @param phoneNumber - Raw phone number string.
 * @returns Formatted phone number string.
 */
export function formatPhoneNumber(phoneNumber: string): string {
    const cleaned = ('' + phoneNumber).replace(/\D/g, '');
    const match = cleaned.match(/^(\d{3})(\d{3})(\d{4})$/);
    if (match) {
        return `(${match[1]}) ${match[2]}-${match[3]}`;
    }
    return phoneNumber;
}
