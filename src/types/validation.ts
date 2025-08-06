/* Validation types */

/**
 * Represents a validation function.
 */
export type Validator<T> = (input: T) => boolean;

/**
 * Represents the result of a validation check.
 */
export interface ValidationResult {
  valid: boolean;
  errors: ValidationError[];
}
