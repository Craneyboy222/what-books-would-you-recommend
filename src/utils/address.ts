/* Address utilities */

/**
 * Validates an address object with basic checks.
 * @param address - The address object to validate.
 * @returns True if address is valid, false otherwise.
 */
export function validateAddress(address: { street: string; city: string; postalCode: string; country: string; }): boolean {
    if (!address.street || !address.city || !address.postalCode || !address.country) {
        return false;
    }
    // Add more complex validation as needed
    return true;
}
