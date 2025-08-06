/* Error types */

/**
 * Represents an API error.
 */
export interface ApiError {
  statusCode: number;
  message: string;
}

/**
 * Represents a user-facing error message.
 */
export interface UserError {
  title: string;
  description: string;
}
