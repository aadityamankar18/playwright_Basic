import { test, expect } from '@playwright/test';

test('Mouse Hover', async ({ page }) => {
  await page.goto('https://rahulshettyacademy.com/AutomationPractice/');

  const hoverButton = page.getByRole('button', {name: 'Mouse Hover', exact: true });
  await hoverButton.hover();

  const reloadLink = page.locator("div.mouse-hover-content a", { hasText: 'Reload' });
  await expect(reloadLink).toBeVisible();

  const reloadPromise = page.waitForEvent('load');
  await reloadLink.click();

  await reloadPromise;
  await expect(page).toHaveTitle(/Practice Page/);
});