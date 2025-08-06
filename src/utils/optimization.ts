import { Pool } from 'pg';

const pool = new Pool({
  max: 20, // Connection pooling
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 2000
});

export const queryWithOptimization = async (text, params) => {
  const start = Date.now();
  const res = await pool.query(text, params);
  const duration = Date.now() - start;
  console.log('executed query', { text, duration, rows: res.rowCount });
  return res;
};

export const addIndexes = async () => {
  await pool.query('CREATE INDEX IF NOT EXISTS idx_questions_user_id ON Questions(user_id);');
  await pool.query('CREATE INDEX IF NOT EXISTS idx_answers_question_id ON Answers(question_id);');
  await pool.query('CREATE INDEX IF NOT EXISTS idx_comments_answer_id ON Comments(answer_id);');
  await pool.query('CREATE INDEX IF NOT EXISTS idx_users_region ON Users(region);');
};