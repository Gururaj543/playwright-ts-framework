// tests/sample.test.ts
import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/loginPage';
import { DataFiller } from '../utils/dataFiller';
import data from '../data/sampleData.json';

test('Login test using global utilities and JSON data filler', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const filler = new DataFiller(page);

  await page.goto('https://example.com/login');

  // Fill form fields from JSON
  await filler.fillFields(data);

  // Click login button (if not in JSON)
  await page.click('button[type="submit"]');

  // Assertion (replace with actual dashboard check)
  await expect(page.locator('h1.welcome')).toBeVisible();
});
