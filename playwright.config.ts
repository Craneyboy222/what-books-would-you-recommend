import { PlaywrightTestConfig } from '@playwright/test';

const config: PlaywrightTestConfig = {
  use: {
    baseURL: 'http://localhost:3000',
    headless: true,
    viewport: { width: 1280, height: 720 },
    ignoreHTTPSErrors: true,
    video: 'retain-on-failure',
  },
  reporter: [ ['list'], ['json', { outputFile: 'test-results.json' }] ],
  retries: 2,
  timeout: 30 * 1000,
};

export default config;