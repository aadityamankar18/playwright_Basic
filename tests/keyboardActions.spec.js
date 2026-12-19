import { test, expect } from '@playwright/test';

test('Keyboard Actions Flipkart', async ({page}) => {
    await page.goto("https://www.flipkart.com/");
    await page.waitForTimeout(2000);

    await page.locator("//span[@role='button']").click();
    await page.waitForTimeout(2000);

    const dashboardSearchBox = page.locator("(//input[@placeholder='Search for Products, Brands and More'])[1]");
    const homeSearchBox = page.locator("//input[@placeholder='Search for products, brands and more']");

    await dashboardSearchBox.fill("iphone 14 pro max"); 
    await page.keyboard.press("Enter");
    
    await page.waitForTimeout(2000);

    await homeSearchBox.click();
    await page.keyboard.down("Control");
    await page.keyboard.press("A");
    await page.keyboard.up("Control");
    await page.keyboard.press("Backspace");


    await page.waitForTimeout(1000);

    await homeSearchBox.fill("samsung washing machine"); 
    await page.keyboard.press("Enter");

    await page.waitForTimeout(2000);

});