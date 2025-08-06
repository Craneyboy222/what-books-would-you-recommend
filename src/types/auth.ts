export type User = {
  id: number;
  username: string;
  passwordHash: string;
  email: string;
  role: Role;
};

export type Role = 'admin' | 'user' | 'moderator';