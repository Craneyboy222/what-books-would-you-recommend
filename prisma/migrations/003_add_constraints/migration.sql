/* Constraints migration */

ALTER TABLE Answers ADD CONSTRAINT fk_answers_question_id FOREIGN KEY (question_id) REFERENCES Questions(id) ON DELETE CASCADE;
ALTER TABLE Answers ADD CONSTRAINT fk_answers_user_id FOREIGN KEY (user_id) REFERENCES Users(id) ON DELETE SET NULL;
ALTER TABLE Comments ADD CONSTRAINT fk_comments_answer_id FOREIGN KEY (answer_id) REFERENCES Answers(id) ON DELETE CASCADE;
ALTER TABLE Comments ADD CONSTRAINT fk_comments_user_id FOREIGN KEY (user_id) REFERENCES Users(id) ON DELETE SET NULL;