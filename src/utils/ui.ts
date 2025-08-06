export function showLoader(isLoading: boolean, elementId: string): void {
    const element = document.getElementById(elementId);
    if (element) {
        element.style.display = isLoading ? 'block' : 'none';
    }
}

export function showAlert(message: string, type: 'success' | 'error'): void {
    console.log(`[${type.toUpperCase()}] ${message}`);
    // Implement further UI logic here, such as displaying a notification on the page
}