export interface User {
  id: number;
  username: string;
  email: string;
  region?: string;
}

export interface Question {
  id: number;
  user_id: number;
  content: string;
  created_at: Date;
}

export interface Answer {
  id: number;
  question_id: number;
  user_id: number;
  content: string;
  votes: number;
  created_at: Date;
}

export interface Comment {
  id: number;
  answer_id: number;
  user_id: number;
  content: string;
  created_at: Date;
}