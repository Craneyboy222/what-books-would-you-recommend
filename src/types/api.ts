/* API types */

/**
 * Represents a generic API response.
 */
export interface ApiResponse<T> {
  success: boolean;
  data: T;
  error?: string;
}

/**
 * Represents the data for a new question submission.
 */
export interface QuestionSubmission {
  content: string;
}

/**
 * Represents the data for a new answer submission.
 */
export interface AnswerSubmission {
  questionId: number;
  content: string;
}

/**
 * Represents the data for a new comment submission.
 */
export interface CommentSubmission {
  answerId: number;
  content: string;
}
