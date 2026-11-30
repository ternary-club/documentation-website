import { defineConfig, devices } from '@playwright/test';

const port = 4721;

export default defineConfig({
  testDir: 'e2e',
  reporter: 'list',
  fullyParallel: true,
  use: {
    baseURL: `http://127.0.0.1:${port}`,
    headless: true,
    ...devices['Desktop Chrome'],
  },
  webServer: {
    command: `npx docusaurus serve --no-open --host 127.0.0.1 --port ${port}`,
    url: `http://127.0.0.1:${port}`,
    reuseExistingServer: false,
  },
});
