export interface User {
  id: number;
  username: string;
  email: string;
  region: string;
}

export interface Question {
  id: number;
  userId: number;
  content: string;
  createdAt: string;
}

export interface Answer {
  id: number;
  questionId: number;
  userId: number;
  content: string;
  votes: number;
  createdAt: string;
}

export interface Comment {
  id: number;
  answerId: number;
  userId: number;
  content: string;
  createdAt: string;
}
