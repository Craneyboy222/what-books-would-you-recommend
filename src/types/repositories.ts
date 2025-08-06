import { User, Question, Answer, Comment } from './models';

export interface UserRepository {
  createUser(user: User): Promise<User>;
  getUserById(id: number): Promise<User | null>;
  getUserByUsername(username: string): Promise<User | null>;
}

export interface QuestionRepository {
  createQuestion(question: Question): Promise<Question>;
  getQuestions(): Promise<Question[]>;
  getQuestionById(id: number): Promise<Question | null>;
}

export interface AnswerRepository {
  createAnswer(answer: Answer): Promise<Answer>;
  getAnswersForQuestion(questionId: number): Promise<Answer[]>;
}

export interface CommentRepository {
  createComment(comment: Comment): Promise<Comment>;
  getCommentsForAnswer(answerId: number): Promise<Comment[]>;
}