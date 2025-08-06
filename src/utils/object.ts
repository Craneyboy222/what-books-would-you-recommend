/* Object utilities */

import { cloneDeep, isEqual } from 'lodash';

/**
 * Deep clones an object to ensure no references are shared.
 * @param obj - The object to clone.
 * @returns A deep clone of the object.
 */
export function deepClone<T>(obj: T): T {
    return cloneDeep(obj);
}

/**
 * Compares two objects for deep equality.
 * @param obj1 - The first object.
 * @param obj2 - The second object.
 * @returns True if objects are deeply equal, false otherwise.
 */
export function deepEqual<T>(obj1: T, obj2: T): boolean {
    return isEqual(obj1, obj2);
}
