export function addEventListenerSafe(element: Element | null, eventType: string, handler: EventListenerOrEventListenerObject): void {
    if (element) {
        element.addEventListener(eventType, handler);
    }
}

export function removeEventListenerSafe(element: Element | null, eventType: string, handler: EventListenerOrEventListenerObject): void {
    if (element) {
        element.removeEventListener(eventType, handler);
    }
}