/* Indexes migration */

CREATE INDEX idx_users_username ON Users(username);
CREATE INDEX idx_users_email ON Users(email);
CREATE INDEX idx_questions_user_id ON Questions(user_id);
CREATE INDEX idx_answers_question_id ON Answers(question_id);
CREATE INDEX idx_answers_user_id ON Answers(user_id);
CREATE INDEX idx_comments_answer_id ON Comments(answer_id);
CREATE INDEX idx_comments_user_id ON Comments(user_id);
CREATE INDEX idx_book_recommendations_user_id ON BookRecommendations(user_id);