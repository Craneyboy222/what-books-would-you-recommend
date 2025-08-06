/* Analytics utilities */

import { log } from './logger';

/**
 * Sends analytics data to the server.
 * @param event - The event name.
 * @param data - The data associated with the event.
 */
export function sendAnalytics(event: string, data: object): void {
    try {
        // Simulate sending analytics data
        console.log(`Analytics Event Sent: ${event}`, data);
        // log data for auditing
        log('info', `Analytics sent: ${event}`, data);
    } catch (err) {
        log('error', 'Failed to send analytics', { event, error: err });
    }
}
