/* Common types */

/**
 * Pagination information for API responses.
 */
export interface Pagination {
  page: number;
  pageSize: number;
  totalCount: number;
}

/**
 * Represents server-side validation errors.
 */
export interface ValidationError {
  field: string;
  message: string;
}
