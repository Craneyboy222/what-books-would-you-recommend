import { chromium } from 'playwright';

describe('End-to-End Database Tests', () => {
  let browser;
  let page;

  beforeAll(async () => {
    browser = await chromium.launch();
    page = await browser.newPage();
  });

  afterAll(async () => {
    await browser.close();
  });

  test('User should be able to register and log in', async () => {
    await page.goto('http://localhost:3000/register');
    await page.fill('input[name="username"]', 'e2euser');
    await page.fill('input[name="email"]', 'e2euser@example.com');
    await page.fill('input[name="password"]', 'password123');
    await page.click('button[type="submit"]');
    await page.waitForSelector('text=Registration successful');

    await page.goto('http://localhost:3000/login');
    await page.fill('input[name="username"]', 'e2euser');
    await page.fill('input[name="password"]', 'password123');
    await page.click('button[type="submit"]');
    await page.waitForSelector('text=Welcome, e2euser');
  });
});