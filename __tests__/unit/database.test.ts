import { db } from '../src/db';
import { User, Question, Answer, Comment, BookRecommendation } from '../src/models';

describe('Database Unit Tests', () => {
  beforeAll(async () => {
    await db.connect();
  });

  afterAll(async () => {
    await db.disconnect();
  });

  test('should create a new user', async () => {
    const user = new User({ username: 'testuser', password_hash: 'hashedpassword', email: 'test@example.com', region: 'US' });
    await user.save();
    expect(user.id).toBeDefined();
  });

  test('should not allow duplicate usernames', async () => {
    expect.assertions(1);
    const user1 = new User({ username: 'duplicateuser', password_hash: 'hashedpassword', email: 'unique@example.com', region: 'US' });
    const user2 = new User({ username: 'duplicateuser', password_hash: 'hashedpassword', email: 'unique2@example.com', region: 'US' });
    await user1.save();
    try {
      await user2.save();
    } catch (e) {
      expect(e).toBeDefined();
    }
  });

  test('should create a question and associate with a user', async () => {
    const user = await User.findOne({ username: 'testuser' });
    const question = new Question({ user_id: user.id, content: 'How does database testing work?' });
    await question.save();
    expect(question.id).toBeDefined();
  });
});