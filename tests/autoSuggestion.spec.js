import { test, expect } from '@playwright/test';

//npx playwright codegen https://opensource-demo.orangehrmlive.com/web/index.php/auth/login -o ./tests/codegen.spec.js

test('Auto Suggestion', async ({ page }) => {
  await page.goto('https://rahulshettyacademy.com/AutomationPractice/#top');

  const countryInput = page.locator('#autocomplete');

  //await countryInput.fill('Ind');
  
  await countryInput.pressSequentially('Ind', { delay: 100 });

  await page.getByText('India', { exact: true }).click();

  await expect(countryInput).toHaveValue('India');

  
  
});