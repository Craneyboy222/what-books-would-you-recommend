import { test, expect } from '@playwright/test';

test.describe('User Operations', () => {
  test('Profile creation and management', async ({ page }) => {
    await page.goto('/profile');
    await page.fill('input[name="bio"]', 'This is my bio');
    await page.click('button[type="submit"]');
    await expect(page.locator('text=This is my bio')).toBeVisible();
  });

  test('Question submission', async ({ page }) => {
    await page.goto('/ask-question');
    await page.fill('textarea[name="question"]', 'What is Playwright?');
    await page.click('button[type="submit"]');
    await expect(page).toHaveURL(/\/questions\/\d+/);
    await expect(page.locator('text=What is Playwright?')).toBeVisible();
  });

  test('Answer submission', async ({ page }) => {
    await page.goto('/questions/1');
    await page.fill('textarea[name="answer"]', 'Playwright is a testing library.');
    await page.click('button[type="submit"]');
    await expect(page.locator('text=Playwright is a testing library.')).toBeVisible();
  });
});