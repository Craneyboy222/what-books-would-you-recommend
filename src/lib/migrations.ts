export const migrations = [
  {
    id: 1,
    up: 'CREATE TABLE Users (id SERIAL PRIMARY KEY, username VARCHAR(255) UNIQUE NOT NULL, password_hash VARCHAR(255) NOT NULL, email VARCHAR(255) UNIQUE NOT NULL, region VARCHAR(255));',
    down: 'DROP TABLE IF EXISTS Users;'
  },
  {
    id: 2,
    up: 'CREATE TABLE Questions (id SERIAL PRIMARY KEY, user_id INT REFERENCES Users(id), content TEXT NOT NULL, created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP);',
    down: 'DROP TABLE IF EXISTS Questions;'
  },
  {
    id: 3,
    up: 'CREATE TABLE Answers (id SERIAL PRIMARY KEY, question_id INT REFERENCES Questions(id), user_id INT REFERENCES Users(id), content TEXT NOT NULL, votes INT DEFAULT 0, created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP);',
    down: 'DROP TABLE IF EXISTS Answers;'
  },
  {
    id: 4,
    up: 'CREATE TABLE Comments (id SERIAL PRIMARY KEY, answer_id INT REFERENCES Answers(id), user_id INT REFERENCES Users(id), content TEXT NOT NULL, created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP);',
    down: 'DROP TABLE IF EXISTS Comments;'
  },
  {
    id: 5,
    up: 'CREATE TABLE BookRecommendations (id SERIAL PRIMARY KEY, user_id INT REFERENCES Users(id), book_title VARCHAR(255), author VARCHAR(255), genre VARCHAR(255));',
    down: 'DROP TABLE IF EXISTS BookRecommendations;'
  }
];
