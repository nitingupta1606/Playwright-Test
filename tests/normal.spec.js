import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://www.youtube.com/watch?v=bgxQ3PXJdIM');
  await page.getByRole('button', { name: 'Guide' }).click();
  await page.getByRole('link', { name: 'Home', description: 'Home', exact: true }).getByRole('link').click();
  await page.getByRole('combobox', { name: 'Search' }).click();
  await page.getByRole('combobox', { name: 'Search' }).fill('bekhyali');
  await page.goto('https://www.youtube.com/watch?v=VOLKJJvfAbg&list=RDVOLKJJvfAbg&start_radio=1');
});