import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://freelance-learn-automation.vercel.app/login');
  const page1Promise = page.waitForEvent('popup');
  await page.getByRole('link').filter({ hasText: /^$/ }).nth(3).click();
  const page1 = await page1Promise;
  await page1.getByRole('textbox', { name: 'Email address or phone number' }).click();
  await page1.getByRole('textbox', { name: 'Email address or phone number' }).fill('abc@gm.com');
});