/* TypeScript types */
export type User = {
  id: number;
  username: string;
  email: string;
  region: string;
};

export type Question = {
  id: number;
  userId: number;
  content: string;
  createdAt: Date;
};

export type Answer = {
  id: number;
  questionId: number;
  userId: number;
  content: string;
  votes: number;
  createdAt: Date;
};

export type Comment = {
  id: number;
  answerId: number;
  userId: number;
  content: string;
  createdAt: Date;
};