import {test, expect} from '@playwright/test';

test('Handle Alerts', async ({page}) =>{
    await page.goto("https://the-internet.herokuapp.com/javascript_alerts");

    page.on('dialog', async dialog => {
        console.log("Alert Text is: " + dialog.message());
        await dialog.accept();
    });

    await page.locator("//button[text()='Click for JS Alert']").click();
    await page.waitForTimeout(2000);
    await expect(page.locator("#result")).toHaveText("You successfully clicked an alert");
});

test('Handle Confirm Alert', async ({page}) =>{
    await page.goto("https://the-internet.herokuapp.com/javascript_alerts");

    page.on('dialog', async dialog => {
        console.log("Alert Text is: " + dialog.message());
        await dialog.dismiss();
    });

    await page.locator("//button[text()='Click for JS Confirm']").click();
    await page.waitForTimeout(2000);
    await expect(page.locator("#result")).toHaveText("You clicked: Cancel");
});

test('Handle Prompt Alert', async ({page}) =>{
    await page.goto("https://the-internet.herokuapp.com/javascript_alerts");

    page.on('dialog', async dialog => {
        
        console.log("Alert Text is: " + dialog.message());
        await dialog.accept("Aaditya");
    });

    await page.locator("//button[text()='Click for JS Prompt']").click();
    
    await page.waitForTimeout(2000);
    await expect(page.locator("#result")).toHaveText("You entered: Aaditya");
});