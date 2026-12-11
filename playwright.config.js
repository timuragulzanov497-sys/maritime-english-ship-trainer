import {defineConfig} from '@playwright/test';
import fs from 'node:fs';
export default defineConfig({
  testDir: './tests/browser', timeout: 30000,
  use: {baseURL: 'http://127.0.0.1:3100', launchOptions: {executablePath: fs.existsSync('/usr/bin/chromium') ? '/usr/bin/chromium' : undefined, args: ['--no-sandbox']}},
  webServer: {command: 'node scripts/serve.js', port: 3100, reuseExistingServer: false},
});
