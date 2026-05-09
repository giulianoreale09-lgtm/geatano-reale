import { test, expect } from '@playwright/test';

test('visual check of the landing page', async ({ page }) => {
  await page.goto('http://localhost:3000');
  
  // Wait for some content to load
  await expect(page.locator('h1')).toContainText('Gaetano Reale');
  
  // Take a full page screenshot
  await page.screenshot({ path: 'screenshot-full.png', fullPage: true });
  
  // Check if 3D canvas exists
  const canvas = await page.locator('canvas');
  await expect(canvas).toBeVisible();
});
