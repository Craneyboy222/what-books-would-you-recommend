/* User types */

/**
 * Represents a user in the application.
 */
export interface User {
  id: number;
  username: string;
  email: string;
  region: string;
}

/**
 * Represents a user profile with additional information.
 */
export interface UserProfile extends User {
  questions: number[]; // Array of question IDs
  answers: number[];   // Array of answer IDs
}

/**
 * Represents analytics data for a user.
 */
export interface UserAnalytics {
  userId: number;
  questionsAsked: number;
  answersGiven: number;
  votesReceived: number;
}
