import { mockUser, mockQuestion, mockAnswer } from './mocks';

export const createMockUser = async (page) => {
  await page.goto('/register');
  await page.fill('input[name="username"]', mockUser.username);
  await page.fill('input[name="email"]', mockUser.email);
  await page.fill('input[name="password"]', mockUser.password);
  await page.click('button[type="submit"]');
};

export const createMockQuestion = async (page) => {
  await page.goto('/ask-question');
  await page.fill('textarea[name="question"]', mockQuestion.content);
  await page.click('button[type="submit"]');
};